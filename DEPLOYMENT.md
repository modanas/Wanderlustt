# Deployment Guide for Wanderlust

This guide walks you through deploying your Wanderlust application to **Render** (Express backend) using **MongoDB Atlas** (cloud database) and **Cloudinary** (persistent media uploads).

---

## 🛠️ Step 1: Set Up MongoDB Atlas (Production DB)

Since your local MongoDB database (`mongodb://127.0.0.1:27017/wanderlust`) isn't accessible on the web, you need a cloud-hosted MongoDB database.

1. **Sign Up**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up for a free account.
2. **Create a Database**: 
   - Build a new database cluster (select the **M0 Free** tier).
   - Choose a provider (e.g., AWS) and region near you.
3. **Database Access (User)**:
   - Go to **Database Access** under the Security tab.
   - Click **Add New Database User**. Choose a username and a strong password. Set their privileges to **Read and write to any database**.
4. **Network Access (IP Whitelist)**:
   - Go to **Network Access** under the Security tab.
   - Click **Add IP Address** and select **Allow Access From Anywhere** (`0.0.0.0/0`). This is necessary so the Render servers can connect to your database.
5. **Get Connection String**:
   - Go to the **Database** tab (Clusters).
   - Click **Connect** on your cluster.
   - Select **Drivers** (Node.js).
   - Copy the connection string. It will look like this:
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
     ```
   - Replace `<username>` and `<password>` with the database user details you created in Step 3. (You can change `?` to your database name like `/wanderlust?` to keep it clean).

---

## ☁️ Step 2: Set Up Cloudinary (Production Image Storage)

When you deploy on Render, the server's local file system is **ephemeral**. This means any images uploaded to `public/uploads` will disappear every time the server restarts (which happens at least once a day). For production, you **must** use Cloudinary for persistent storage.

1. **Sign Up**: Sign up for a free account at [Cloudinary](https://cloudinary.com/).
2. **Get Credentials**:
   - Once logged in, go to your Cloudinary **Dashboard**.
   - Copy your **Cloud Name**, **API Key**, and **API Secret**.

---

## 📂 Step 3: Push Your Code to GitHub

1. Ensure you have a `.gitignore` file containing:
   ```
   .env
   node_modules/
   public/uploads/
   ```
2. Initialize Git, commit your changes, and push them to a new repository on GitHub:
   ```bash
   git init
   git add .
   git commit -m "ready for deployment"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

---

## 🚀 Step 4: Deploy on Render

1. **Sign Up**: Go to [Render](https://render.com/) and sign up (using your GitHub account makes it easy).
2. **Create a Web Service**:
   - Click the **New +** button and select **Web Service**.
   - Connect your GitHub repository.
3. **Configure the Web Service**:
   - **Name**: `wanderlust` (or any name you prefer)
   - **Region**: Select a region close to your target audience.
   - **Branch**: `main`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node app.js` (or `npm start`)
   - **Instance Type**: Select the **Free** tier.
4. **Configure Environment Variables**:
   - Go to the **Environment** tab on Render.
   - Add the following environment variables (matches your `.env` structure):
     | Key | Value |
     | :--- | :--- |
     | `NODE_ENV` | `production` |
     | `ATLAS_URL` | *(Paste your MongoDB Atlas connection string from Step 1)* |
     | `SECRET` | *(Enter a secure random string for sessions)* |
     | `CLOUD_NAME` | *(Your Cloudinary Cloud Name)* |
     | `CLOUD_API_KEY` | *(Your Cloudinary API Key)* |
     | `CLOUD_API_SECRET` | *(Your Cloudinary API Secret)* |
5. **Deploy**:
   - Click **Deploy Web Service** at the bottom.
   - Render will build your app, start the database connection, and launch the server. Once the logs show `🚀 Server is listening on port ...`, your deployment is live!
   - You can find your public application URL at the top of the Render dashboard (e.g., `https://wanderlust-xxxx.onrender.com`).
