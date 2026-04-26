# AD340: Mobile Application Development

## Table of Contents

1. [Objective](#objective)
2. [Instruction](#instruction)
3. [Get Started](#get-started)
4. [Get a Fresh Project](#get-a-fresh-project)
5. [Learn More](#learn-more)

## Objective
reate a React Native app using Expo Router to understand different navigation techniques including link creation, dynamic routing, push and replace navigation, and programmatic navigation.

## Instruction

1. Setup the Project

- Initialize a new Expo project
- Install Expo Router by following this guide https://docs.expo.dev/router/installation/

2. Create Basic Pages

- Create the following files in your project directory for different pages:
 - HomePage.js
 - AboutPage.js
 - UserProfilePage.js (this will use dynamic routing)
- Implement a basic layout for each page using View and Text from react-native.

3. Implement Navigation Links

- In HomePage.js, add <Link> components that navigate to AboutPage and UserProfilePage.

4. Dynamic Routing in UserProfilePage.js

- Handle dynamic ID from the URL.
- Display the user ID on the page.

5. Implement Push and Replace Navigation

- In AboutPage.js, add options to navigate back to the HomePage using both push and replace methods.

## Get started

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

