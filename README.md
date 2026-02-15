# Async Storage and Secure Store

This is a practice app for storage methods in React Native Expo. It uses AsyncStorage for storing normal data and SecureStore for storing sensitive data.

AsyncStorage → normal data (notes)
SecureStore → sensitive data (secret key/token)

<img src="https://github.com/NeelContractor/ReactNativeExpoAsyncStorageSecureStore/blob/main/assets/demo1.jpg" width="25%" height="25%">
<img src="https://github.com/NeelContractor/ReactNativeExpoAsyncStorageSecureStore/blob/main/assets/demo2.jpg" width="25%" height="25%">

## AsyncStorage
```bash
setItem()
getItem()
removeItem()
```
Used for:
- notes
- settings
- cache
Not secure.

## SecureStore
```bash
setItemAsync()
getItemAsync()
deleteItemAsync()
```
Used for:
- wallet private key
- auth token
- passwords
Encrypted by OS.

## Step to Start app
1. Clone
```bash
git clone <repo_url>
```

2. install dependencies
```bash
npm install
```

3. run app
```bash
npx expo start
```