const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const likeModel = require("../models/likes.model")
const saveModel = require("../models/save.model")
const { v4: uuid } = require("uuid")


async function createFood(req, res) {
    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid())

    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    })

    res.status(201).json({
        message: "food created successfully",
        food: foodItem
    })

}

async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems
    })
}


async function likeFood(req, res) {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadyLiked) {
        await likeModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({
            message: "Food unliked successfully"
        })
    }

    const like = await likeModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })

    res.status(201).json({
        message: "Food liked successfully",
        like
    })

}

async function saveFood(req, res) {

    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadySaved) {
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { savesCount: -1 }
        })

        return res.status(200).json({
            message: "Food unsaved successfully"
        })
    }

    const save = await saveModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { savesCount: 1 }
    })

    res.status(201).json({
        message: "Food saved successfully",
        save
    })

}

async function getSaveFood(req, res) {

    const user = req.user;

    const savedFoods = await saveModel.find({ user: user._id }).populate('food');

    if (!savedFoods || savedFoods.length === 0) {
        return res.status(404).json({ message: "No saved foods found" });
    }

    res.status(200).json({
        message: "Saved foods retrieved successfully",
        savedFoods
    });

}

async function deleteFood(req, res) {
    const { id } = req.params;
    const foodPartnerId = req.foodPartner._id;

    const food = await foodModel.findOne({ _id: id, foodPartner: foodPartnerId });

    if (!food) {
        return res.status(404).json({ message: "Food not found or unauthorized" });
    }

    await foodModel.findByIdAndDelete(id);

    res.status(200).json({ message: "Food deleted successfully" });
}

async function updateFood(req, res) {
    const { id } = req.params;
    const foodPartnerId = req.foodPartner._id;
    const { name, description } = req.body;

    const food = await foodModel.findOne({ _id: id, foodPartner: foodPartnerId });

    if (!food) {
        return res.status(404).json({ message: "Food not found or unauthorized" });
    }

    let updateData = { name, description };

    if (req.file) {
        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());
        updateData.video = fileUploadResult.url;
    }

    const updatedFood = await foodModel.findByIdAndUpdate(id, updateData, { new: true });

    res.status(200).json({
        message: "Food updated successfully",
        food: updatedFood
    });
}

async function getFoodById(req, res) {
    const { id } = req.params;
    const food = await foodModel.findById(id);

    if (!food) {
        return res.status(404).json({ message: "Food not found" });
    }

    res.status(200).json({
        message: "Food fetched successfully",
        food
    });
}


module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    getSaveFood,
    deleteFood,
    updateFood,
    getFoodById
}
