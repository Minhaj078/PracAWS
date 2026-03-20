# 🚀 How to Deploy Your Node.js Server on AWS EC2

Follow these steps exactly to get your server running live on an AWS EC2 instance!

## Step 1: Push Your Code to GitHub
The easiest way to move your code to AWS is through GitHub.
1. Open your terminal in this folder (`E:\Server`).
2. Run these commands:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Node Server"
   ```
3. Go to [GitHub.com](https://github.com/), create a **New Repository**.
4. Copy the second block of commands GitHub gives you (the ones starting with `git remote add...`) and run them in your terminal to push your code.

## Step 2: Launch an EC2 Instance on AWS
1. Log into the **AWS Management Console** and search for **EC2**.
2. Click **Launch Instance**.
3. **Name**: `MyNodeServer` (or anything you like).
4. **OS Images (AMI)**: Choose **Ubuntu Server 22.04 LTS** (Free tier eligible).
5. **Instance Type**: `t2.micro` (Free tier).
6. **Key Pair**: Click "Create new key pair", name it `node-key`, select **RSA** and **.pem**. It will download automatically. **Keep this file safe!**
7. **Network Settings**:
   - Check **Allow SSH traffic from Anywhere**.
   - Check **Allow HTTP traffic from the internet**.
8. Click **Launch Instance** in the bottom right corner.

## Step 3: Open Port 3000 in Security Group
Your Node server runs on Port 3000, so AWS needs to allow traffic to that port.
1. Go to your **EC2 Dashboard** and click on your running instance.
2. At the bottom, click the **Security** tab.
3. Click the link under **Security groups** (it looks like `sg-0abcd1234...`).
4. Click **Edit inbound rules**, then **Add rule**.
5. Set the rule to:
   - **Type**: Custom TCP
   - **Port range**: `3000`
   - **Source**: `Anywhere-IPv4` (`0.0.0.0/0`)
6. Click **Save rules**.

## Step 4: Connect to Your EC2 Instance (SSH)
1. Open a new terminal on your computer where your downloaded `.pem` key file is saved (usually your Downloads folder).
2. Go back to the AWS EC2 Console, select your instance, and click the **Connect** button at the top.
3. Go to the **SSH client** tab and copy the Example command at the bottom.
   *(It will look something like this: `ssh -i "node-key.pem" ubuntu@ec2-12-34-56-78.compute-1.amazonaws.com`)*
4. Paste it in your terminal and run it. Type `yes` when prompted.

## Step 5: Install Node.js on EC2
Once connected to your Ubuntu instance via the terminal, run these commands one-by-one to install Node.js:
```bash
sudo apt update
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

## Step 6: Clone Your Code and Run the Server
1. Clone your GitHub repository onto the AWS server:
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd <YOUR_REPO_FOLDER_NAME>
   ```
2. Install your project dependencies:
   ```bash
   npm install
   ```
3. Install **PM2** (a tool that keeps your server running forever even if you close the terminal):
   ```bash
   sudo npm install pm2 -g
   ```
4. Start your server with PM2:
   ```bash
   pm2 start index.js --name "node-server"
   ```

## 🎉 Final Step: Access Your Live Site!
1. Go to your EC2 instance in AWS and copy the **Public IPv4 address**.
2. Open your web browser and paste it, adding `:3000` at the end.
   - Example: `http://12.34.56.78:3000`
3. You should see "Welcome"! It is now officially deployed on AWS!
