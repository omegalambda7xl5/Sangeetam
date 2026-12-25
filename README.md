# Sangeetam

A music player for the songs in your Google Drive. It runs in Chrome on your Android phone and on your PC, installs with its own icon, and streams your library without filling the phone.

- Plays MP3, M4A, FLAC, OGG, OPUS, WebM and WAV straight from Drive. WMA files show up in the list but no browser can play them (Settings says how to convert them). The same goes for Apple Lossless in Chrome.
- Shows what kind of file is playing: type, bitrate, sample rate, bit depth, and whether it comes from Drive or from the phone.
- Carries on with the screen off, with controls on the lock screen, earphones and car.
- Keeps an album, singer, playlist or folder on the phone for offline, or fills a set amount of room with music by itself while you are on Wi-Fi.
- Finds Telugu songs typed in English letters (`brahmam` finds బ్రహ్మం) and tidies names like `03 - Song [Site.com] 128kbps`.
- Has no server. Your phone talks to Google directly, and the app can only *read* your Drive. It can't change or delete anything.

If you already have Pustakam running, setup takes about ten minutes, because most of the Google part is done.

---

## Step 1. Your songs in Google Drive

If your music is in Drive already, go to step 2.

1. On the PC install **Google Drive for desktop** from google.com/drive/download and sign in with the same account as Pustakam.
2. Click its icon near the clock, then the gear, then **Preferences**. Choose **Add folder** and pick the music folder on your hard disk.
3. Tick **Sync with Google Drive**, then **Done**, then **Save**.
4. Leave the PC on. A big library takes hours or days, depending on your internet. You can stop and start the PC; it carries on.

The folder shows up in Drive under **Computers**. It is a mirror: a song deleted from that folder on the PC is deleted from Drive too. So keep the songs on the hard disk; it is your second copy.

## Step 2. Put the app on GitHub

1. Sign in at **github.com** with the account that has Pustakam. Click **+**, then **New repository**. Name it `Sangeetam`, choose **Public**, and click **Create repository**. (Free GitHub Pages needs a public repository. Only the app's code is in it, none of your music.)
2. On the empty repository page, click **uploading an existing file**.
3. Unzip `sangeetam.zip` on the PC. Open the `sangeetam` folder, press Ctrl+A to select **everything inside it**, and drag it all onto the GitHub page. Wait until the files have finished, then click **Commit changes**.
4. Go to **Settings**, then **Pages**. Set **Source** to *Deploy from a branch*, choose **main** and **/ (root)**, and click **Save**.
5. After a minute or two the app is at `https://YOUR-GITHUB-USERNAME.github.io/Sangeetam/`. The address uses the same letters as the repository's name, capitals included. A small s gives a 404 page.

The app uses the same Google client ID as Pustakam (it is already in `config.js`). If you are setting this up from scratch, follow steps 2 and 3 of the Pustakam guide first and put your own client ID in `config.js`.

## Step 3. One setting in Google, so you stay signed in

Google gives web apps a pass for one hour. With this setting the app quietly gets the next one, so music never stops for a sign-in. Without it, songs on the phone keep playing but new ones need a tap on **Reconnect** every hour.

1. On the PC open **console.cloud.google.com**, the project you made for Pustakam, then **Google Auth Platform**, **Clients**, and your web client.
2. Under **Authorised redirect URIs** click **Add URI** and paste `https://YOUR-GITHUB-USERNAME.github.io/Sangeetam/auth.html` exactly, capital S included. Click **Save** and wait five minutes.

The app tries it by itself after you connect, and says **You stay signed in** when it works. You can also switch it in **Settings**, under Google.

## Step 4. On the phone

1. Open the address in Chrome. Pick one of the four looks if you like, then tap **Connect Google Drive** and choose your account. Google may say the app isn't verified, because you made it yourself: tap **Continue** and allow access.
2. The app looks for songs in your Drive and lists the folders they are in. Leave the ones you want ticked and tap **Use**. If a folder is missing, look for it under **My Drive** or **Computers**.
3. Tap **⋮** in Chrome, then **Add to Home screen**, then **Install**.

You don't have to wait for an upload to finish. New songs turn up in the app by themselves as Drive receives them, or tap **Settings**, **Look again**.

## When there is a new version

1. Unzip the new `sangeetam.zip`, open the `sangeetam` folder and press Ctrl+A.
2. On github.com open your `Sangeetam` repository, click **Add file**, then **Upload files**, and drag everything onto the page. Files with the same name are replaced. Click **Commit changes**.
3. Wait two or three minutes and open the app. It says that a new version is ready: tap **Update**. If it doesn't, close the app and open it again, or go to **Settings** and tap **Check for an update**.

Pins, playlists, favourites, kept songs and your sign-in stay as they are. Nothing in Google has to be changed.

---

## Everyday use

**Home** starts with what you pinned, then what you were playing, then a shelf of mixes. To pin a folder, album, singer or playlist, hold your finger on it and choose **Pin to the start**. More mixes appear as you listen: favourites, not in a while, never played, calm, lively.

**Library** can be a grid, a small grid, large pictures, a list, or folded, with the button beside the sorting. Each tab remembers its own layout. Songs can be sorted by quality.

**A song's menu (⋮)** has Play next, Add to queue, Favourite, Keep, playlists, songs like this, and details. Hold a finger on a song to choose several. What you take out of the queue, a playlist or the phone comes back with **Undo** for a few seconds.

**The band at the bottom** follows your finger: swipe it sideways for the next or the previous song, tap it or pull it up for the playing screen.

**On the playing screen** swipe sideways for the next song, down to close, and tap twice on the left or right half to jump 10 seconds. Drag along the wave to move through the song. Tap the singer or the album under the title to go there.

- Under the wave is the kind of file, for example `FLAC 24-bit 96 kHz 1,743 kbps`. The small cloud means it is coming from Drive, the small phone that it is already on the phone. Tap it for everything the app knows about the file, and to choose how much of it to show. It can also stand beside every song in the lists.
- The picture above moves with the song. *Lyrics* come from inside the song, from a `.lrc` file with the same name in the same Drive folder, or from what you paste. **Time the lines** lets you tap along once so the words follow the singer.
- *Queue* shows what comes next. Drag a song by the handle on its right, or tap the handle to send it to the top, one up, one down or to the end.
- *Sleep* stops the music after a while and fades it out. *Sound* has the speed, the equaliser, a setting for old recordings, night listening, repeating a part, the pitch, and lowering the singer's voice to sing along.

The windows that come up from below, such as the queue, go away when you pull them down.

**On this phone** shows what is kept and how much room it takes. **Always something here** lets the app keep 500 MB to 20 GB of music by itself: favourites, what you play most, what is new, and a changing pick of the rest. It only downloads on Wi-Fi. **Pack for a trip** asks for a number of hours and downloads that much music.

**Settings** has the four looks (Silk and sand, Muggu, Festival lights, Painted signs), each in light, dark and black. Under **On the go** you choose what may be streamed over mobile data and see how much was used this month. Further down are blending songs into each other, even loudness, a car screen with very large buttons, finding copies, and a list of every address the app has contacted.

On a PC: space plays and pauses, N and P go to the next and previous song, / searches, ? shows the rest.

If the music stops when the screen goes off, open the phone's settings for Chrome, then **Battery**, and choose **Unrestricted**.

## Changing the app

The source is in `source.zip`. Unzip it, run `npm install`, change something in `src`, and run `npm run build`. The new app is in `dist`.
