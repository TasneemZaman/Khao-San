# Firebase Setup Guide for Khao San Admin Panel

## 🚀 Quick Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `khao-san-restaurant`
4. Follow the setup wizard (you can disable Google Analytics if you want)

### Step 2: Register Your Web App

1. In your Firebase project, click the **Web icon** (</>)
2. Register your app with a nickname: `Khao San Admin`
3. Copy the Firebase configuration object

### Step 3: Update Firebase Configuration

Open `/lib/firebase.ts` and replace the placeholder config with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### Step 4: Enable Firebase Services

#### Authentication
1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Enable **Email/Password** sign-in method
4. Go to **Users** tab
5. Click "Add user"
6. Create your admin account:
   - Email: `admin@khaosan.com` (or your preferred email)
   - Password: Create a strong password

#### Firestore Database
1. Go to **Firestore Database**
2. Click "Create database"
3. Choose **Production mode** initially
4. Select a location closest to your users
5. After creation, go to **Rules** tab
6. Update rules to:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Only authenticated users can read/write
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

#### Storage
1. Go to **Storage**
2. Click "Get started"
3. Choose **Production mode**
4. After creation, go to **Rules** tab
5. Update rules to:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true; // Public read
      allow write: if request.auth != null; // Only authenticated users can upload
    }
  }
}
```

### Step 5: Test Your Setup

1. Start your development server:
   ```bash
   bun run dev
   ```

2. Navigate to: `http://localhost:3005/admin`

3. Login with your admin credentials

4. Try adding a menu item or location!

## 📋 Collections Structure

### menuItems Collection
```typescript
{
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  isVegetarian: boolean;
  isSpicy: boolean;
  isPopular: boolean;
  createdAt: Date;
}
```

### locations Collection
```typescript
{
  name: string;
  address: string[];
  phone: string;
  hours: string;
  mapUrl: string;
  imageUrl: string;
  createdAt: Date;
}
```

## 🔒 Security Best Practices

1. **Never commit your Firebase config** with real credentials to public repos
2. Use **environment variables** for production:
   - Create `.env.local` file
   - Add Firebase config as environment variables
   - Update `lib/firebase.ts` to read from `process.env`

3. **Restrict Firestore rules** in production to only allow specific admin users

4. **Enable App Check** for additional security

5. **Set up billing alerts** to monitor Firebase usage

## 🎨 Admin Panel Features

### Menu Items Manager
- ✅ Add new menu items
- ✅ Upload item images
- ✅ Set price and category
- ✅ Mark as vegetarian/spicy/popular
- ✅ Edit existing items
- ✅ Delete items

### Locations Manager
- ✅ Add restaurant locations
- ✅ Set address, phone, hours
- ✅ Embed Google Maps
- ✅ Upload location images
- ✅ Edit existing locations
- ✅ Delete locations

## 🌐 Access Admin Panel

**URL:** `http://localhost:3005/admin` (development)
**Production:** `https://yourdomain.com/admin`

## 📞 Support

If you encounter any issues:
1. Check Firebase Console for error logs
2. Check browser console for JavaScript errors
3. Verify your Firebase rules are set correctly
4. Ensure your admin user is created in Authentication

## 🔄 Next Steps

1. Add more admin users if needed
2. Customize categories for your menu
3. Set up automated backups for Firestore
4. Consider adding analytics tracking
5. Set up production environment variables
