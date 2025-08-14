# Smart Surplus Food Redistribution Backend

This is the backend for a Smart Surplus Food Redistribution application. It allows users to register, log in, list surplus food items, and claim available food.

## Prerequisites

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/) (either a local installation or a cloud-based service like MongoDB Atlas)

## Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd surplus-food-redistribution
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    Create a file named `.env` in the root of the project and add the following environment variables.

    ```env
    MONGO_URI=<your_mongodb_connection_string>
    JWT_SECRET=<your_jwt_secret>
    PORT=5000
    ```

    -   `MONGO_URI`: Your connection string for your MongoDB database.
    -   `JWT_SECRET`: A secret key for signing JWT tokens (e.g., `mysecrettoken`).
    -   `PORT`: The port on which the server will run.

## Running the Application

To start the server, run the following command:

```bash
npm start
```

For development with automatic reloading, you can use:

```bash
npm run dev
```

The server will be running on `http://localhost:5000`.

---

## API Endpoints

### Authentication

#### 1. Register a New User

-   **Endpoint:** `/api/users/register`
-   **Method:** `POST`
-   **Description:** Creates a new user account.
-   **Body (JSON):**
    ```json
    {
        "name": "Ronit Singh",
        "email": "ronit@example.com",
        "password": "password123",
        "role": "Donor",
        "phone": "1234567890"
    }
    ```
-   **Success Response (200 OK):**
    ```json
    {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
    ```

#### 2. Login a User

-   **Endpoint:** `/api/users/login`
-   **Method:** `POST`
-   **Description:** Authenticates a user and returns a JWT token.
-   **Body (JSON):**
    ```json
    {
        "email": "ronit@example.com",
        "password": "password123"
    }
    ```
-   **Success Response (200 OK):**
    ```json
    {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
    ```

---

### Food Management

**Note:** All food management routes (except `getfood`) are protected and require an authentication token.

#### Header for Protected Routes

For all protected routes, you must include the following header in your request:

-   **Key:** `x-auth-token`
-   **Value:** `your_jwt_token`

#### 1. Add a New Food Listing

-   **Endpoint:** `/api/food/addfood`
-   **Method:** `POST`
-   **Description:** Creates a new food listing. The `listedBy` field is automatically populated with the logged-in user's ID.
-   **Headers:**
    -   `x-auth-token`: `your_jwt_token`
-   **Body (JSON):**
    ```json
    {
        "title": "Fresh Apples",
        "type": "Fruit",
        "quantity": "10",
        "freshnessStatus": "Good",
        "location": "Green Grocer",
        "expiryTime": "2025-08-20T12:00:00.000Z"
    }
    ```
-   **Success Response (200 OK):**
    ```json
    {
        "claimedBy": [],
        "_id": "60d21b4667d0d8992e610c85",
        "title": "Fresh Apples",
        "type": "Fruit",
        "quantity": "10",
        "freshnessStatus": "Good",
        "location": "Green Grocer",
        "expiryTime": "2025-08-20T12:00:00.000Z",
        "listedBy": "60d21a9a67d0d8992e610c84",
        "__v": 0
    }
    ```

#### 2. Get Available Food

-   **Endpoint:** `/api/food/getfood`
-   **Method:** `GET`
-   **Description:** Retrieves a list of all available food items that have not yet expired.
-   **Headers:** None
-   **Body:** None
-   **Success Response (200 OK):**
    ```json
    [
        {
            "claimedBy": [],
            "_id": "60d21b4667d0d8992e610c85",
            "title": "Fresh Apples",
            "type": "Fruit",
            "quantity": "10",
            "freshnessStatus": "Good",
            "location": "Green Grocer",
            "expiryTime": "2025-08-20T12:00:00.000Z",
            "listedBy": "60d21a9a67d0d8992e610c84",
            "__v": 0
        }
    ]
    ```

#### 3. Claim a Food Item

-   **Endpoint:** `/api/food/:id/claim`
-   **Method:** `POST`
-   **Description:** Allows a logged-in user to claim an available food item.
-   **URL Parameter:**
    -   `:id`: The `_id` of the food item you want to claim.
-   **Headers:**
    -   `x-auth-token`: `your_jwt_token`
-   **Body:** None
-   **Success Response (200 OK):**
    The updated food item object, now including the claimant's ID in the `claimedBy` array.
    ```json
    {
        "claimedBy": ["60d21a9a67d0d8992e610c86"],
        "_id": "60d21b4667d0d8992e610c85",
        "title": "Fresh Apples",
        ...
    }
    ```
