const GOOGLE_API_KEY = "AIzaSyAmLu5epmcF7HuM3mF3MYDW7O5cUT9my2Q";

export const VIDEO_LIST_URL = "https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&key=" + GOOGLE_API_KEY;

export const SEARCH_LIST_URL = "http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=";

export const SEARCH_VIDEOS_URL = "https://www.googleapis.com/youtube/v3/search?part=snippet&key=" + GOOGLE_API_KEY + "&q=";

export const COMMENTS = [
  {
    id: 1,
    user: 'coder_ash',
    content: 'This new React feature is 🔥!',
    timestamp: '2025-08-03T10:00:00Z',
    replies: [
      {
        id: 2,
        user: 'dev_girl',
        content: 'Totally agree! Especially the new hooks API.',
        timestamp: '2025-08-03T10:05:00Z',
        replies: [
          {
            id: 3,
            user: 'frontend_wiz',
            content: 'I’m still wrapping my head around useTransition though.',
            timestamp: '2025-08-03T10:07:00Z',
            replies: [
              {
                id: 4,
                user: 'react_sage',
                content: 'It’s tricky but powerful once you get it!',
                timestamp: '2025-08-03T10:09:00Z',
                replies: [],
              },
            ],
          },
        ],
      },
      {
        id: 5,
        user: 'react_rookie',
        content: 'Can someone explain how useEffect cleanup works?',
        timestamp: '2025-08-03T10:06:00Z',
        replies: [
          {
            id: 6,
            user: 'coder_ash',
            content: 'Sure! Cleanup runs when the component unmounts or before the next effect.',
            timestamp: '2025-08-03T10:08:00Z',
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 7,
    user: 'tailwind_master',
    content: 'Tailwind typography plugin makes blog styling so easy.',
    timestamp: '2025-08-03T10:10:00Z',
    replies: [
      {
        id: 8,
        user: 'design_dreamer',
        content: 'Yup! And pairing it with custom shadows is 🔥.',
        timestamp: '2025-08-03T10:12:00Z',
        replies: [
          {
            id: 9,
            user: 'ui_nerd',
            content: 'I created a full theme with just Tailwind and it looks amazing.',
            timestamp: '2025-08-03T10:14:00Z',
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 10,
    user: 'api_hunter',
    content: 'Anyone tried integrating GraphQL with React Router?',
    timestamp: '2025-08-03T10:15:00Z',
    replies: [
      {
        id: 11,
        user: 'data_wrangler',
        content: 'Yes! Apollo Client works great with nested routes.',
        timestamp: '2025-08-03T10:17:00Z',
        replies: [],
      },
    ],
  },
  {
    id: 12,
    user: 'state_machine',
    content: 'XState is underrated for managing complex state.',
    timestamp: '2025-08-03T10:18:00Z',
    replies: [
      {
        id: 13,
        user: 'logic_builder',
        content: 'Agreed. It’s verbose but super predictable.',
        timestamp: '2025-08-03T10:20:00Z',
        replies: [],
      },
    ],
  },
  {
    id: 14,
    user: 'css_wizard',
    content: 'CSS Grid or Flexbox for layout?',
    timestamp: '2025-08-03T10:21:00Z',
    replies: [
      {
        id: 15,
        user: 'layout_lord',
        content: 'Grid for structure, Flexbox for components!',
        timestamp: '2025-08-03T10:22:00Z',
        replies: [],
      },
    ],
  },
  {
    id: 16,
    user: 'typescript_fan',
    content: 'Type safety saved me from a nasty bug today.',
    timestamp: '2025-08-03T10:23:00Z',
    replies: [
      {
        id: 17,
        user: 'bug_slayer',
        content: 'Same here. TS is a lifesaver for large apps.',
        timestamp: '2025-08-03T10:24:00Z',
        replies: [],
      },
    ],
  },
  {
    id: 18,
    user: 'testing_guru',
    content: 'Jest or Vitest for unit testing?',
    timestamp: '2025-08-03T10:25:00Z',
    replies: [
      {
        id: 19,
        user: 'vitest_convert',
        content: 'Vitest is faster and integrates well with Vite.',
        timestamp: '2025-08-03T10:26:00Z',
        replies: [],
      },
    ],
  },
  {
    id: 20,
    user: 'dark_mode_dev',
    content: 'Dark mode should be default. Change my mind.',
    timestamp: '2025-08-03T10:27:00Z',
    replies: [
      {
        id: 21,
        user: 'light_mode_lover',
        content: 'No way! Light mode is cleaner and easier to read.',
        timestamp: '2025-08-03T10:28:00Z',
        replies: [
          {
            id: 22,
            user: 'theme_switcher',
            content: 'Why not both? Use prefers-color-scheme!',
            timestamp: '2025-08-03T10:29:00Z',
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 23,
    user: 'perf_tweaker',
    content: 'Lazy loading routes boosted my app speed by 40%.',
    timestamp: '2025-08-03T10:30:00Z',
    replies: [
      {
        id: 24,
        user: 'bundle_buster',
        content: 'Code splitting is a game changer.',
        timestamp: '2025-08-03T10:31:00Z',
        replies: [],
      },
    ],
  },
];