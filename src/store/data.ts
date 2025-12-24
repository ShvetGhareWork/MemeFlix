// src/store/types.ts

export type ExpressionProfile = {
  facialExpression?: string; // 'neutral' | 'happy' | 'sad' | 'angry' | 'fearful' | 'disgusted' | 'surprised'
  minConfidence: number; // 0-1
  holdDuration: number; // in milliseconds
};

export type MemeEpisode = {
  id: string;
  seriesId: string;
  title: string; // The "Meme Name"
  description: string;
  thumbnail: string; // URL or path
  videoUrl: string; // URL or path (can be a GIF or MP4)
  locked: boolean;
  unlockInstruction: string;
  expressionProfile: ExpressionProfile;
  difficulty: 'Easy' | 'Medium' | 'Hard';
};

export type MemeSeries = {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  matchPercent: number; // Fake "match" for Netflix feel
  episodes: MemeEpisode[];
  tags: string[];
};

export const MOCK_SERIES: MemeSeries[] = [
  {
    id: 'series-1',
    title: 'The Office Reactions',
    description: 'When the camera looks at you, you know what to do.',
    coverImage: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&w=1000&q=80',
    matchPercent: 98,
    tags: ['Cringe', 'Workplace', 'Sarcastic'],
    episodes: [
      {
        id: 'ep-1-1',
        seriesId: 'series-1',
        title: 'The Jim Stare',
        description: 'You just witnessed something incredibly stupid.',
        thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
        videoUrl: 'https://media.giphy.com/media/YWb3YoY8TolYuMpRc8/giphy.gif', // Placeholder
        locked: true,
        unlockInstruction: 'Look directly at the camera with a neutral, slightly disappointed face.',
        expressionProfile: {
          facialExpression: 'neutral',
          minConfidence: 0.8,
          holdDuration: 2000,
        },
        difficulty: 'Easy',
      },
      {
        id: 'ep-1-2',
        seriesId: 'series-1',
        title: 'Visible Confusion',
        description: 'Calculating... still zero.',
        thumbnail: 'https://images.unsplash.com/photo-1595240277320-c2d9215038b3?auto=format&fit=crop&w=600&q=80',
        videoUrl: 'https://media.giphy.com/media/4JVTF9zR9BicshFAb7/giphy.gif',
        locked: true,
        unlockInstruction: 'Tilt your head and squint your eyes in confusion.',
        expressionProfile: {
          facialExpression: 'sad', // Approximation for confusion often reads as sad or angry in simple models
          minConfidence: 0.4,
          holdDuration: 3000,
        },
        difficulty: 'Medium',
      }
    ]
  },
  {
    id: 'series-2',
    title: 'Dramatic Chipmunk',
    description: 'Dun. Dun. DUN!',
    coverImage: 'https://images.unsplash.com/photo-1505672981841-de1e4663c9d6?auto=format&fit=crop&w=1000&q=80',
    matchPercent: 95,
    tags: ['Classic', 'Animals', 'Shock'],
    episodes: [
      {
        id: 'ep-2-1',
        seriesId: 'series-2',
        title: 'The Realization',
        description: 'That moment when it hits you.',
        thumbnail: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80',
        videoUrl: 'https://media.giphy.com/media/b8RfbQFaOs1rO10ren/giphy.gif',
        locked: true,
        unlockInstruction: 'Open your mouth and eyes wide in shock!',
        expressionProfile: {
          facialExpression: 'surprised',
          minConfidence: 0.9,
          holdDuration: 2000,
        },
        difficulty: 'Easy',
      }
    ]
  },
    {
    id: 'series-3',
    title: 'Existential Dread',
    description: 'It is what it is.',
    coverImage: 'https://images.unsplash.com/photo-1516575334481-f85287c2c81d?auto=format&fit=crop&w=1000&q=80',
    matchPercent: 88,
    tags: ['Dark', 'Relatable', 'Night'],
    episodes: [
      {
        id: 'ep-3-1',
        seriesId: 'series-3',
        title: 'Everything is Fine',
        description: 'Fire? What fire?',
        thumbnail: 'https://images.unsplash.com/photo-1542315367-q2311q23?auto=format&fit=crop&w=600&q=80',
        videoUrl: 'https://media.giphy.com/media/QMHoU66sBXqqLqYvGO/giphy.gif',
        locked: true,
        unlockInstruction: 'Smile through the pain.',
        expressionProfile: {
          facialExpression: 'happy',
          minConfidence: 0.9,
          holdDuration: 3000,
        },
        difficulty: 'Hard',
      }
    ]
  }
];
