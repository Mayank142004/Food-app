# Zomato Clone

A full-stack food delivery application clone with features for Users and Food Partners.

## Features

*   **User & Food Partner Roles**: Distinct login and registration flows for Customers and Restaurant Partners.
*   **Video Feed**: Instagram/TikTok-style video feed for browsing food items.
*   **CRUD Operations**: Food Partners can Create, Read, Update, and Delete their food listings.
*   **Video Upload**: Partners can upload videos of their dishes.
*   **Like & Save**: Users can like and save their favorite food videos.
*   **Profile Management**: Partners have a profile page showcasing their stats and uploaded videos.
*   **Responsive Design**: Mobile-friendly interface.

## Tech Stack

*   **Frontend**: React, Vite, React Router DOM, Axios
*   **Backend**: Node.js, Express, Mongoose (MongoDB)
*   **Storage**: ImageKit (for video/image storage)
*   **Authentication**: JWT (JSON Web Tokens)

## Prerequisites

*   Node.js installed
*   MongoDB installed and running locally (or a MongoDB Atlas connection string)
*   ImageKit account (for media storage)

## Installation

### 1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd zomato_clone
\`\`\`

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
\`\`\`bash
cd Backend
npm install
\`\`\`

Create a \`.env\` file in the \`Backend\` directory with the following variables:
\`\`\`env
PORT=3000
MONGO_URI=mongodb://localhost:27017/zomato_clone
JWT_SECRET=your_jwt_secret_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
\`\`\`

### 3. Frontend Setup
Navigate to the frontend directory and install dependencies:
\`\`\`bash
cd ../Frontend
npm install
\`\`\`

## Running the Project

### Start the Backend Server
In the \`Backend\` directory:
\`\`\`bash
node index.js
# OR if you have nodemon installed
nodemon index.js
\`\`\`
The server will start on \`http://localhost:3000\`.

### Start the Frontend Development Server
In the \`Frontend\` directory:
\`\`\`bash
npm run dev
\`\`\`
The application will be accessible at the URL provided by Vite (usually \`http://localhost:5173\`).

## API Endpoints (Brief)

### Auth
*   \`POST /api/user/register\` - Register a new user
*   \`POST /api/user/login\` - Login user
*   \`POST /api/food-partner/register\` - Register a food partner
*   \`POST /api/food-partner/login\` - Login food partner

### Food Items
*   \`GET /api/food\` - Get all food videos
*   \`POST /api/food\` - Create a new food item (Partner only)
*   \`GET /api/food/:id\` - Get a specific food item
*   \`PUT /api/food/:id\` - Update a food item (Partner only)
*   \`DELETE /api/food/:id\` - Delete a food item (Partner only)
*   \`POST /api/food/like\` - Like a food item
*   \`POST /api/food/save\` - Save a food item

### Profile
*   \`GET /api/food-partner/:id\` - Get partner profile and their videos

## Contributing

1.  Fork the repository
2.  Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3.  Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4.  Push to the branch (\`git push origin feature/AmazingFeature\`)
5.  Open a Pull Request