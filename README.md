# Async Storage and Secure Store

This is a practice app for storage methods in react native expo. Async Storage for storing normal data and Secure Store for storing sensitive data. 

AsyncStorage → normal data (notes)
SecureStore → sensitive data (secret key/token)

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