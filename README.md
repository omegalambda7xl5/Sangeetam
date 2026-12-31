# Sangeetam

![Sangeetam 4.6 in the look Phone 8.1](screenshot.jpg)

A music player for the songs in your Google Drive. It runs in Chrome on your Android phone and on your PC, installs with its own icon, and streams your library without filling the phone.

- Plays MP3, M4A, FLAC, OGG, OPUS, WebM and WAV straight from Drive. WMA files show up in the list but no browser can play them (Settings says how to convert them). The same goes for Apple Lossless in Chrome.
- Shows what kind of file is playing: type, bitrate, sample rate, bit depth, and whether it comes from Drive or from the phone.
- Carries on with the screen off, with controls on the lock screen, earphones and car.
- Plays every song in a small world that turns, from sunrise to night. There are six: the old city, Vizag beach, a temple tank, the cable bridge, a village and a little station.
- Copes with a weak connection: a song that would stop and start is loaded completely first, and FLAC files can have small MP3 copies that take over.
- Comes as a website and as an Android app of its own, `Sangeetam.apk`, with widgets, a player on the lock screen and no browser around it. There is a floating player for the PC and the phone.
- Keeps an album, singer, playlist or folder on the phone for offline, or fills a set amount of room with music by itself while you are on Wi-Fi.
- Finds Telugu songs typed in English letters (`brahmam` finds బ్రహ్మం) and tidies names like `03 - Song [Site.com] 128kbps`.
- Finds songs that are in your Drive more than once and moves the copies you choose to Drive's bin.
- Has twenty-three looks: the seventeen of Pustakam and six made only for music. Among those are Liquid glass and Phone 8.1, which follows the music app of Windows Phone 8.1. Each has its own covers, its own moving picture, its own letters and its own Home.
- Has no server. Your phone talks to Google directly, and the app can only *read* your Drive. The one exception is deleting copies: Google asks you for that permission at that moment, and the app forgets it when it is done.

**New in 4.6:** Phone 8.1, in glass or plain black, with a choice of accent colours. Before that, since 3.0: the Android app, the looks Flow and Liquid glass, a pause between songs, 105 equaliser presets, a sleep timer, low power mode, and a new icon with sitar, violin and tabla.

**New in 3.0:** six small worlds that turn, on Home and on the playing screen. The Fluid glass look is made anew, with clear panes that bend what lies behind them. A slow connection no longer cuts songs up. There are widgets for the home screen of an Android phone, and a small player that floats above other windows.

**New in 2.1:** the looks are now the ones you know from Pustakam, down to the station board with its signal, the water gauge, the palm-leaf plank and the garland under the lintel. And the app moves: the playing screen grows out of the song at the bottom and follows your finger, the menu folds away while you scroll, the Library can be pushed sideways, and pictures and colours flow from one song into the next. **Calm** in Settings keeps everything still. **Another look every day** changes the look by itself each morning.

**New in 2.0:** everything Pustakam has that makes sense for music. Sixteen more looks, the Kakatiya gate, deleting copies, notes and stars, listening history with a daily goal, a PIN or fingerprint lock, a filter, lyric display, files from the phone, and Guess the song.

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

1. Open the address in Chrome. Pick a look if you like, then tap **Connect Google Drive** and choose your account. Google may say the app isn't verified, because you made it yourself: tap **Continue** and allow access.
2. The app looks for songs in your Drive and lists the folders they are in. Leave the ones you want ticked and tap **Use**. If a folder is missing, look for it under **My Drive** or **Computers**.
3. Tap **⋮** in Chrome, then **Add to Home screen**, then **Install**.

You don't have to wait for an upload to finish. New songs turn up in the app by themselves as Drive receives them, or tap **Settings**, **Look again**.

## Step 5. The Android app, if you want it

`Sangeetam.apk` lies next to the other files. It is the same Sangeetam without Chrome, and it can do what a website can't: widgets that show the song, and a large player over the lock screen.

1. On the phone open `https://YOUR-GITHUB-USERNAME.github.io/Sangeetam/Sangeetam.apk`, or in Sangeetam go to **Settings**, **The Android app**, **Download the app**.
2. Open the downloaded file. The first time, Android asks whether Chrome may install apps: allow it. Android also warns about every app that isn't from the Play Store.
3. A newer version goes over the old one. Your settings and the songs on the phone stay.

## When there is a new version

1. On the PC unzip the new file, open the folder in it and press Ctrl+A.
2. On github.com open your `Sangeetam` repository, click **Add file**, then **Upload files**, and drag everything onto the page. Files with the same name are replaced. Click **Commit changes**.
3. Wait two or three minutes and open the app. It says that a new version is ready: tap **Update**. If it doesn't, close the app and open it again, or go to **Settings** and tap **Check for an update**.

The Android app doesn't update itself from here. Download the new `Sangeetam.apk` for that.

Pins, playlists, favourites, kept songs and your sign-in stay as they are. Nothing in Google has to be changed.

---

## Everyday use

**Home** starts with the minutes you listened today, then what you pinned, then what you were playing, then a shelf of mixes. Long recordings that you have not finished wait under **Carry on listening**. **Pick one for me** finds a song when you can't decide. To pin a folder, album, singer or playlist, hold your finger on it and choose **Pin to the start**. More mixes appear as you listen: favourites, not in a while, never played, calm, lively.

**Library** has its pages side by side: push the page to the left or right, or tap a name at the top. It can be a grid, a small grid, large pictures, a list, folded, or records on a shelf, with the button beside the sorting. Each tab remembers its own layout. Songs can be sorted by quality, by your stars or by when you last heard them. The **filter** button narrows them down: never played, in Telugu letters, FLAC only, on this phone, and so on.

**Search** also looks inside the lyrics that are on the phone: type a few words and tap the button under the results.

**A song's menu (⋮)** has Play next, Add to queue, Favourite, Keep, playlists, songs like this, stars and a note, details, and **Open in Google Drive**. Hold a finger on a song to choose several. What you take out of the queue, a playlist or the phone comes back with **Undo** for a few seconds.

**The song at the bottom** follows your finger: swipe it sideways for the next or the previous song. Tap it or pull it up, and it grows into the playing screen. You can stop halfway and let go; it goes where you were pushing it. Its line swings like a string while the music plays.

**The menu** under it folds into one round button when you scroll down, so that you see more. Scroll up a little, or tap the button, and it opens again. You can also hold the coloured mark and slide it along.

**On the playing screen** swipe sideways for the next song, down to close, and tap twice on the left or right half to jump 10 seconds. Drag along the wave to move through the song. Tap the singer or the album under the title to go there.

- Under the wave is the kind of file, for example `FLAC 24-bit 96 kHz 1,743 kbps`. The small cloud means it is coming from Drive, the small phone that it is already on the phone. Tap it for everything the app knows about the file, and to choose how much of it to show. It can also stand beside every song in the lists.
- The world above turns with the song. The sun rises at the start and sets at the end, and the lamps come on for the last part. Push the world with a finger to spin it. Tap its name to choose another place for this album, or to keep one light: day, sunset, night, or like outside. *Sand* (it has another name in other looks) brings back the picture of the look.
- *Lyrics* come from inside the song, from a `.lrc` file with the same name in the same Drive folder, or from what you paste. **Time the lines** lets you tap along once so the words follow the singer.
- The Kakatiya gate stands round the picture. A tap on the Nandi on the right brings the next song, the one on the left the song before. It can be switched off in Settings.
- *Mark* remembers the moment you are at. Hold a line of the lyrics to colour it or to write beside it. Marks show on the wave.
- **⋮**, then **Display** has the size and kind of the letters, one line at a time, lyrics that move by themselves, brightness, warm light, keeping the screen on, and full screen.
- *Queue* shows what comes next. Drag a song by the handle on its right, or tap the handle to send it to the top, one up, one down or to the end.
- *Sleep* stops the music after a while and fades it out. *Sound* has the speed, the equaliser, a setting for old recordings, night listening, repeating a part, the pitch, and lowering the singer's voice to sing along.

The windows that come up from below, such as the queue, go away when you pull them down.

**On a weak connection** the app measures how fast songs arrive. When a song would run dry, it is loaded completely before it starts, and the button shows how far that is and how long it takes. **Play now** starts it anyway. Under **Settings**, **On the go** you can choose otherwise: start as soon as it can run through, or always at once.

FLAC and WAV files are five to ten times as large as an MP3. After you have played one, the app makes a small MP3 copy of it on your phone. When the line is too slow for the file, or gets weak in the middle of it, the copy plays instead, and the playing screen says so. **Small copies for weak connections** in the same place makes them for your favourites and what you play most, or for all of these files, and keeps them in a hidden folder of your own Drive, so that every device can use them. That takes room in Drive: about 7.5 MB for a song of four minutes. Making them needs the whole file once, so do it on Wi-Fi.

**The floating player** is in the menu (⋮) of the playing screen. On a PC it is a small window that stays above the others, with buttons. On a phone it is a small moving picture that stays when you go to another app.

**On this phone** shows what is kept and how much room it takes. **Always something here** lets the app keep 500 MB to 20 GB of music by itself: favourites, what you play most, what is new, and a changing pick of the rest. It only downloads on Wi-Fi. **Pack for a trip** asks for a number of hours and downloads that much music.

**Notes**, a tab in the Library, has every moment and line you marked, your stars and your own words. A short review brings a few of your lines back each day, so that you learn them by heart. The button at the end saves everything as a Word file.

**Listening history** opens when you tap the minutes at the top of Home: today against your goal, this week, the last 18 weeks, and the singers and songs you play most. The goal is 30 minutes until you choose another one, or none.

**Files from the phone.** Settings and the tab On this phone have **Play a file from this phone**. On Android you can also share a song from another app to Sangeetam, on the PC you can drop files on the window. They play from where they are and are not put into your library.

**Settings** has the looks, all in one row to swipe through, each in light and dark, most of them in black too. **See all** shows the twenty of them and says what each one does. **Another look every day** lets them take turns. Below that you choose how much moves: **Lively** or **Calm**. Under **On the go** you choose what may be streamed over mobile data and see how much was used this month. Further down are blending songs into each other, even loudness, a voice that says the name of each song, a car screen with very large buttons, a lock with a PIN or your fingerprint, and a list of every address the app has contacted.

The voice is the one that is on your phone. For names in Telugu letters the phone needs a Telugu voice; you find it in the phone's settings under text to speech. Voices that work through a server are never used.

On a PC: space plays and pauses, N and P go to the next and previous song, / searches, ? shows the rest.

If the music stops when the screen goes off, open the phone's settings for Chrome, then **Battery**, and choose **Unrestricted**.

## Deleting copies of songs

1. Open **Settings** and tap **Delete copies of songs**. The app compares the sum that Drive keeps of every file, so a copy is found even when it has another name.
2. **Same file** lists files that are exactly the same. **Same song** lists the same title in different files, for example a 128 kbps and a 320 kbps one. Choose which one should stay: the best sound, the smallest, or the one you had first. If your music is in Drive twice, once from the PC and once uploaded by hand, tap the folder whose copies you want to keep. Tap a single file to change the choice for that song. One of each song always stays.
3. If two songs only look alike, tap **These are different songs**. The app won't ask again.
4. Tap **Delete**. Google opens a window and asks whether Sangeetam may change files in your Drive. Google may say again that the app isn't verified, as on the first day: tap **Continue**. The app keeps this permission only until the job is done.
   With hundreds of copies this takes a few minutes, because Google allows only so many changes a minute. If the app is closed halfway, nothing is lost: open the page again and delete the rest.
5. The files go to Drive's bin and stay there for 30 days. **Undo** works at once; later, the list **In Drive's bin** on the same page brings them back.

Favourites, playlists, counts, notes and songs kept offline go over to the file that stays, on all your devices.

If the folder is mirrored from your PC by Google Drive for desktop, the copies are deleted on the PC too. Files that somebody else shared with you can only be deleted by them; the app leaves them out.

## If something goes wrong

| What you see | What to do |
|---|---|
| GitHub's 404 page | The address needs the same capitals as the repository: `.../Sangeetam/`. After an upload, give it two or three minutes. |
| `Error 400: origin_mismatch` | In the Google console, **Authorised JavaScript origins** must have `https://YOUR-GITHUB-USERNAME.github.io` with nothing after it. Pustakam uses the same line. |
| **Stay signed in** goes off by itself | The redirect address in step 3 has a typing mistake, or it was saved less than five minutes ago. |
| `Access blocked` | Add your Gmail address under **Audience**, **Test users**. |
| Google's window doesn't open | Allow pop-ups for the site in Chrome's site settings. |
| The app is still the old version | Close it and open it again. If GitHub was still busy with the upload, the app waits until every file is there. |
| Sangeetam isn't in Android's Share list | Chrome adds it a day or two after the update. To do it sooner, type `chrome://webapks` in Chrome's address bar, find Sangeetam, tap **Update**, and close the app. |
| Nothing moves, or an older phone feels slow | Settings, under Look, has **Lively** and **Calm**. If your phone is set to remove animations, the app starts calm until you choose Lively. |
| The world is a plain record | The phone or the browser has 3D switched off, or the world has not been fetched yet and there is no internet. |
| Android refuses to install the app | Settings, Apps, Special app access, **Install unknown apps**, Chrome. If **Play Protect** asks, choose to install it anyway, or leave it and use the website. |
| The play button of a widget starts another app | Android gives the button to the app that played last. Start a song in Sangeetam once. |
| You forgot the PIN | On the lock screen tap **Forgot the PIN?** and sign in with the same Google account. |

## Before you share it

The site is public, so anyone with the address can open the app. Nobody can sign in with it unless you add them to the test users of your Google project, and your songs, notes and counts are never on the site.

- Keep songs, covers and shared Drive links out of the repository.
- Leave `LICENSES.txt` where it is. The fonts, the icons and the MP3 maker are free, and ask for their notices to travel with them.
- The Client ID in `config.js` is meant to be public. The client *secret* is not: never put it in a file here.

## Changing the app

The source is in `source.zip`. Unzip it, run `npm install`, change something in `src`, and run `npm run build`. The new app is in `dist`. The small worlds are described in `build/worlds` and made with `node build/worlds/make.mjs`; the Android app is in `droid`.
