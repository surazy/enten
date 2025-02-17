Entena Chat Application

This is a real-time chat application built with Next.js, MongoDB, and Firebase for the chatroom. The app allows users to send and receive messages in real time.
Technologies Used

    Next.js: For building the React-based frontend and backend.
    MongoDB: Used for storing user data and application-related information.
    Firebase: Used for real-time messaging in the chatroom.
    Socket.io: Provides real-time communication between the client and the server.

Features

    Real-Time Chat: Send and receive messages instantly.
    User Authentication: Uses NextAuth.js for authentication.
    MongoDB Integration: Stores and manages user data.
    Firebase Chatroom: Firebase is used to handle chat functionality for seamless messaging.

Installation

    Clone the repository:

git clone https://github.com/your-username/entena.git
cd entena

Install dependencies:

npm install

Set up MongoDB and Firebase:

    Create a MongoDB cluster (if not already done) and set up the database.
    Set up Firebase project and enable Firebase Realtime Database.
    Add Firebase SDK configuration to your environment variables.

Configure environment variables:

Create a .env.local file and add the following variables:

MONGODB_URI=<your-mongodb-uri>
NEXTAUTH_SECRET=<your-nextauth-secret>
FIREBASE_API_KEY=<your-firebase-api-key>
FIREBASE_AUTH_DOMAIN=<your-firebase-auth-domain>
FIREBASE_PROJECT_ID=<your-firebase-project-id>
FIREBASE_STORAGE_BUCKET=<your-firebase-storage-bucket>
FIREBASE_MESSAGING_SENDER_ID=<your-firebase-sender-id>
FIREBASE_APP_ID=<your-firebase-app-id>

Run the application:

    npm run dev

    Open your browser and go to http://localhost:3000 to view the app.

Usage

    Sign In: Users can sign in using their Google account via NextAuth.js.
    Chatroom: After signing in, users can access the chatroom and start sending messages in real-time.

Contributing

    Fork the repository.
    Create a new branch (git checkout -b feature-xyz).
    Commit your changes (git commit -am 'Add feature xyz').
    Push to the branch (git push origin feature-xyz).
    Create a new Pull Request.

License

This project is licensed under the MIT License.