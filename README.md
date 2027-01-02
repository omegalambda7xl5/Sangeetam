# Sangeetam

A music player for the songs in your own Google Drive. It runs in Chrome on a phone or a PC, and there is an Android app.

![Five screens of Sangeetam in the look Phone 8.1](screenshot.jpg)

[Open the website](https://omegalambda7xl5.github.io/Sangeetam/) or [download the Android app](https://omegalambda7xl5.github.io/Sangeetam/Sangeetam.apk) (Android 8 or newer, 15 MB).

## What it does

- Streams MP3, M4A, FLAC, OGG, OPUS and WAV from Drive, and shows the file type, bitrate and sample rate while a song plays.
- Keeps albums, singers or folders on the phone for offline.
- On a slow connection it loads a song completely before it starts, or plays a small MP3 copy of a FLAC file.
- Finds Telugu songs typed in English letters: `brahmam` finds బ్రహ్మం. It forgives spelling mistakes, and shows Telugu lyrics in English letters.
- Has 23 looks. Phone 8.1 follows the music app of Windows Phone 8.1, Cheriyal the scroll paintings of Telangana.
- Has an equaliser with 105 presets, a sleep timer, lyrics, notes, playlists and a low power mode.
- Shuffles with fewer repeats, lets a song rest for 30 days, and sums up the month and the year.
- One line for everything: press Ctrl K, or the button in Search, and type what you want to do.
- A YouTube Music tab for songs you do not have: only music, your playlists, and YouTube's own player. Off until you switch it on.
- The Android app adds widgets with the playing song and a player over the lock screen.

## Privacy

There is no server, no analytics and no advertising. The app talks to Google sign-in and Google Drive, and to YouTube only if you switch on its tab. It can only read your Drive. The one exception is deleting copies of songs, and Google asks for that permission at that moment.

## Trying it

**Play a file from this device** works for everyone, without signing in.

**Connect Google Drive** works only for accounts that are on the test list of this Google project. To use it with your own Drive, make a copy with your own client ID. [SETUP.md](SETUP.md) has the steps.

## Building

It is plain JavaScript and CSS without a framework, bundled with esbuild. The Android part is plain Java.

Unzip `source.zip`, then:

    npm install
    npm run build

The website is then in `dist`. The Android app is in `droid`; the top of `droid/build.sh` lists what it needs, including a signing key of your own.

## Licences

The fonts, icons and the MP3 encoder come from other people. Their notices are in [LICENSES.txt](LICENSES.txt).

Sangeetam is not connected with Google, YouTube or Microsoft. By using the YouTube tab you agree to [YouTube's terms](https://www.youtube.com/t/terms); see also [Google's privacy policy](https://policies.google.com/privacy). You can take the permission back at [myaccount.google.com/connections](https://myaccount.google.com/connections).
