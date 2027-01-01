# Google Login Web App (Firebase Auth + HTML/CSS/JS)

Firebase project **`netfilix-clone-4ea3a`** ke saath Google Sign-In ready hai.

## Step 1: Firebase Console mein Google Login enable karein
1. [Firebase Console](https://console.firebase.google.com/project/netfilix-clone-4ea3a/authentication/providers) kholein.
2. **Authentication** → **Sign-in method** → **Google** select karein.
3. **Enable** switch ON karein, apna Support Email chunein aur **Save** dabayein.
4. **Settings → Authorized domains** mein check karein ki `localhost` listed hai (default se hota hai).

## Step 2: App run karein
Terminal mein ye command chalayein:
```bash
cd /home/vikash/.gemini/antigravity/scratch/google-login-app
python3 -m http.server 8000
```
Browser mein kholein: `http://localhost:8000` aur **Continue with Google** par click karein!
