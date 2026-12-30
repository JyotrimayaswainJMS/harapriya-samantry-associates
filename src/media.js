// Static imports let Vite fingerprint each file and fail the build if one is missing.
import portrait from './assets/media/advocate-court-dress-portrait.webp';
import ashabari from './assets/media/ashabari-cultural-programme.webp';
import forum from './assets/media/womens-day-advocates-forum.webp';
import campaign from './assets/media/advocate-protection-campaign.webp';
import courthouse from './assets/media/advocates-courthouse-steps.webp';
import presentation from './assets/media/stage-plaque-presentation.webp';
import association from './assets/media/womens-day-lawyers-association-2010.webp';
import speechPoster from './assets/media/programme-11.jpg';
import speech from './assets/media/programme-11.mp4';
import songPoster from './assets/media/programme-16.jpg';
import song from './assets/media/programme-16.mp4';

export const media = {
  7: {src:portrait, width:304, height:449},
  10: {src:ashabari, width:1600, height:900},
  14: {src:forum, width:1504, height:1004, position:'55% 42%'},
  17: {src:campaign, width:1536, height:1024, position:'57% 5%'},
  26: {src:courthouse, width:575, height:1280},
  33: {src:presentation, width:1600, height:900, position:'50% 24%'},
  38: {src:association, width:1204, height:1600},
  videos: [
    {id:11, src:speech, poster:speechPoster},
    {id:16, src:song, poster:songPoster},
  ],
};
