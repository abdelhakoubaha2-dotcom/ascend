/* Icons: Lucide (ISC licence, lucide.dev) */
const ICONS={"star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />","mountain":"<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\" />","calendar-days":"<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" />","repeat":"<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />","notebook-pen":"<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\" /> <path d=\"M20 21a8 8 0 0 0-16 0\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","plus":"<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />","minus":"<path d=\"M5 12h14\" />","chevron-up":"<path d=\"m18 15-6-6-6 6\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />","bell":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" />","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"7 10 12 15 17 10\" /> <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />","upload":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"17 8 12 3 7 8\" /> <line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\" />","droplet":"<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\" />","bed":"<path d=\"M2 4v16\" /> <path d=\"M2 8h18a2 2 0 0 1 2 2v10\" /> <path d=\"M2 17h20\" /> <path d=\"M6 8v9\" />","book-open":"<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","dumbbell":"<path d=\"M14.4 14.4 9.6 9.6\" /> <path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\" /> <path d=\"m21.5 21.5-1.4-1.4\" /> <path d=\"M3.9 3.9 2.5 2.5\" /> <path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\" />","footprints":"<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\" /> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\" /> <path d=\"M16 17h4\" /> <path d=\"M4 13h4\" />","leaf":"<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\" /> <path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\" />","apple":"<path d=\"M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z\" /> <path d=\"M10 2c1 .5 2 2 2 5\" />","timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />","languages":"<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />","briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />","piggy-bank":"<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\" /> <path d=\"M2 9v1c0 1.1.9 2 2 2h1\" /> <path d=\"M16 11h.01\" />","brain":"<path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\" /> <path d=\"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z\" /> <path d=\"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4\" /> <path d=\"M17.599 6.5a3 3 0 0 0 .399-1.375\" /> <path d=\"M6.003 5.125A3 3 0 0 0 6.401 6.5\" /> <path d=\"M3.477 10.896a4 4 0 0 1 .585-.396\" /> <path d=\"M19.938 10.5a4 4 0 0 1 .585.396\" /> <path d=\"M6 18a4 4 0 0 1-1.967-.516\" /> <path d=\"M19.967 17.484A4 4 0 0 1 18 18\" />","heart":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />","smartphone":"<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />","phone":"<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />","hand-heart":"<path d=\"M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\" /> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 15 6 6\" /> <path d=\"M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z\" />","sunrise":"<path d=\"M12 2v8\" /> <path d=\"m4.93 10.93 1.41 1.41\" /> <path d=\"M2 18h2\" /> <path d=\"M20 18h2\" /> <path d=\"m19.07 10.93-1.41 1.41\" /> <path d=\"M22 22H2\" /> <path d=\"m8 6 4-4 4 4\" /> <path d=\"M16 18a4 4 0 0 0-8 0\" />","moon-star":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" />","moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />","graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />","bike":"<circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\" /> <circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\" /> <circle cx=\"15\" cy=\"5\" r=\"1\" /> <path d=\"M12 17.5V14l-3-3 4-3 2 3h2\" />","salad":"<path d=\"M7 21h10\" /> <path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\" /> <path d=\"M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1\" /> <path d=\"m13 12 4-4\" /> <path d=\"M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2\" />","coffee":"<path d=\"M10 2v2\" /> <path d=\"M14 2v2\" /> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" /> <path d=\"M6 2v2\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />","music":"<path d=\"M9 18V5l12-2v13\" /> <circle cx=\"6\" cy=\"18\" r=\"3\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" />","target":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"6\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" /> <path d=\"M4 17v2\" /> <path d=\"M5 18H3\" />","frown":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M16 16s-1.5-2-4-2-4 2-4 2\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />","annoyed":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M8 15h8\" /> <path d=\"M8 9h2\" /> <path d=\"M14 9h2\" />","meh":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <line x1=\"8\" x2=\"16\" y1=\"15\" y2=\"15\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />","smile":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M8 14s1.5 2 4 2 4-2 4-2\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />","laugh":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />","cloud-sun":"<path d=\"M12 2v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"M20 12h2\" /> <path d=\"m19.07 4.93-1.41 1.41\" /> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\" /> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z\" />","sunset":"<path d=\"M12 10V2\" /> <path d=\"m4.93 10.93 1.41 1.41\" /> <path d=\"M2 18h2\" /> <path d=\"M20 18h2\" /> <path d=\"m19.07 10.93-1.41 1.41\" /> <path d=\"M22 22H2\" /> <path d=\"m16 6-4 4-4-4\" /> <path d=\"M16 18a4 4 0 0 0-8 0\" />","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />","pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />","flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />","trending-up":"<path d=\"M16 7h6v6\" /> <path d=\"m22 7-8.5 8.5-5-5L2 17\" />","file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />","calendar-check":"<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"m9 15 2 2 4-4\" />","lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />","compass":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />","sliders-horizontal":"<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />","locate-fixed":"<line x1=\"2\" x2=\"5\" y1=\"12\" y2=\"12\" /> <line x1=\"19\" x2=\"22\" y1=\"12\" y2=\"12\" /> <line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"5\" /> <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" /> <circle cx=\"12\" cy=\"12\" r=\"7\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />","navigation-2":"<path d=\"M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z\" />","chevron-left":"<path d=\"m15 18-6-6 6-6\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","square-check-big":"<path d=\"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344\" /> <path d=\"m9 11 3 3L22 4\" />","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />"};
'use strict';
{
const VERSION='2.0.0';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||ICONS.star}</svg>`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const num=(v,d)=>{const n=parseFloat(v);return Number.isFinite(n)?n:d};
const fmt=n=>(Math.round(n*100)/100).toLocaleString('en');

/* ---------- storage: every record is one small document, kept on this device.
   Inside Claude the same records are also kept in the viewer's private store. */
const S=new Map(),PRE='ascend:';
let cloud=null,dirty=new Set(),resetAt=0,writing=new Set(),timers={},fullWarned=false;
/* sums over many days are kept until any record changes */
let ver=0;const memo=new Map();
const once=(k,fn)=>{const c=memo.get(k);if(c&&c.v===ver)return c.r;if(memo.size>900)memo.clear();const r=fn();memo.set(k,{v:ver,r});return r};
const ls={get(k){try{return localStorage.getItem(PRE+k)}catch{return null}},set(k,v){try{localStorage.setItem(PRE+k,v);return true}catch{return false}},del(k){try{localStorage.removeItem(PRE+k)}catch{}}};
function loadLocal(){
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k.startsWith(PRE)||k===PRE+'_dirty')continue;try{S.set(k.slice(PRE.length),JSON.parse(localStorage.getItem(k)))}catch{}}}catch{}
  try{dirty=new Set(JSON.parse(ls.get('_dirty')||'[]'))}catch{}
  resetAt=S.get('meta')?.reset||0;
}
const get=k=>{const v=S.get(k);return v&&!v.del&&(v.u||0)>=resetAt?v:undefined};
const all=p=>[...S.keys()].filter(k=>k.startsWith(p)&&get(k)).map(k=>[k,get(k)]);
const markDirty=()=>ls.set('_dirty',JSON.stringify([...dirty]));
function put(k,v){
  v={...v,u:Date.now()};S.set(k,v);ver++;
  if(!ls.set(k,JSON.stringify(v))&&!cloud&&!fullWarned){fullWarned=true;toast('This browser is not saving your data. Save a backup from the You tab.')}
  if(window.claude){dirty.add(k);markDirty();push(k)}
}
const del=k=>put(k,{del:true});
function putSoon(k,fn){clearTimeout(timers[k]?.t);timers[k]={fn,t:setTimeout(()=>{delete timers[k];fn()},500)}}
function flush(){for(const k in timers){clearTimeout(timers[k].t);const f=timers[k].fn;delete timers[k];f()}}
async function push(k){
  if(!cloud||writing.has(k))return;writing.add(k);
  let fails=0;
  while(dirty.has(k)&&cloud){
    const v=S.get(k);if(!v){dirty.delete(k);break}
    try{await cloud.doc(k).set(JSON.parse(JSON.stringify(v)));if(S.get(k)?.u===v.u)dirty.delete(k);markDirty()}
    catch(e){if(++fails>2||e?.code==='invalid_argument'||e?.code==='quota_exceeded')break;await new Promise(r=>setTimeout(r,900+Math.random()*900))}
  }
  writing.delete(k);
}
function merge(id,v){
  const cur=S.get(id);if(cur&&(cur.u||0)>=(v.u||0))return false;
  S.set(id,v);ver++;ls.set(id,JSON.stringify(v));if(id==='meta')resetAt=v.reset||0;return true;
}
async function connect(){
  const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
  const id=await user?.id?.();
  if(!db||!id)return boot();
  cloud=db.collection('data/users/'+id);
  const slow=setTimeout(()=>{if(!booted)splash("Can't reach your saved plan yet. Still trying.")},10000);
  cloud.onSnapshot(s=>{
    let ch=false;for(const d of s.docs)ch=merge(d.id,d.data())||ch;
    if(!s.metadata.fromCache){clearTimeout(slow);if(!booted){boot();for(const k of dirty)push(k);return}}
    if(booted&&ch){look();later()}
  },()=>{clearTimeout(slow);cloud=null;boot()});
}

/* ---------- dates ---------- */
const pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const date=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,(m||1)-1,d||1,12)};
const plus=(k,n)=>{const d=date(k);d.setDate(d.getDate()+n);return key(d)};
const today=()=>{const d=new Date();d.setHours(d.getHours()-(cfg().dayEnd||0));return key(d)};
const say=(k,o)=>date(k).toLocaleDateString('en-GB',o);
const hm=m=>{m=((Math.round(m)%1440)+1440)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
const dur=m=>{m=Math.round(m||0);return m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`};
const hours=m=>m<60?`${Math.round(m)} min`:`${fmt(Math.round(m/6)/10)} h`;
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()+d.getSeconds()/60};
const weekOf=k=>plus(k,-((date(k).getDay()-cfg().weekStart+7)%7));
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
/* a period is a scope plus the first day it covers */
const startOf=(sc,k)=>sc==='week'?weekOf(k):sc==='month'?k.slice(0,7)+'-01':sc==='year'?k.slice(0,4)+'-01-01':k;
const shift=(sc,k,n)=>{if(sc==='day')return plus(k,n);if(sc==='week')return plus(k,7*n);const d=date(k);sc==='month'?d.setMonth(d.getMonth()+n):d.setFullYear(d.getFullYear()+n);return key(d)};
function pname(sc,k){
  const t=startOf(sc,today());
  if(sc==='day')return k===t?'Today':k===plus(t,1)?'Tomorrow':say(k,{weekday:'long',day:'numeric',month:'long'});
  if(sc==='week')return k===t?'This week':k===plus(t,7)?'Next week':'Week of '+say(k,{day:'numeric',month:'short'});
  if(sc==='month')return say(k,{month:'long',...(k.slice(0,4)!==t.slice(0,4)&&{year:'numeric'})});
  return k.slice(0,4);
}

/* ---------- settings and templates ---------- */
const SECT={focus:'One thing that matters',prayers:'Prayers',habits:'Habits',tasks:'Tasks',goals:'Goals this week',reflect:'Reflection'};
const DEF={name:'',scene:'shore',look:'auto',weekStart:1,dayEnd:0,history:false,focusLen:25,focusHabit:'',wake:false,pray:null,order:Object.keys(SECT),hide:[],prompts:{day:['What went well today?','What did I learn?','What matters tomorrow?'],week:['What moved forward this week?','What got in the way?','What is the focus for next week?'],month:['What am I proud of this month?','What do I want to change?'],year:['What defined this year?','Who do I want to be next year?']}};
const cfg=()=>{const s=get('settings');return s?{...DEF,...s,prompts:{...DEF.prompts,...s.prompts}}:DEF};
const setCfg=o=>put('settings',{...cfg(),...o});
const T=(id,name,icon,o={})=>({id,name,icon,...o});
const PACKS=[
 {id:'basics',name:'Everyday basics',icon:'sun',about:'Water, sleep, reading',h:[T('water','Drink water','droplet',{target:8,unit:'glasses',pick:1}),T('sleep','In bed on time','bed',{time:'23:00',pick:1}),T('read','Read','book-open',{target:20,unit:'min',step:10}),T('tidy','Tidy for ten minutes','house')]},
 {id:'fitness',name:'Fitness',icon:'dumbbell',about:'Training, steps, food',h:[T('train','Workout','dumbbell',{perWeek:3,pick:1}),T('walk','Walk','footprints',{target:30,unit:'min',step:10,pick:1}),T('stretch','Stretch','leaf'),T('protein','Eat a proper breakfast','apple')]},
 {id:'study',name:'Study',icon:'graduation-cap',about:'Focus blocks, review, languages',h:[T('focus','Focus block','timer',{target:2,unit:'blocks',pick:1}),T('review','Review my notes','pencil',{pick:1}),T('lang','Practise a language','languages',{target:15,unit:'min',step:5})]},
 {id:'money',name:'Money',icon:'wallet',about:'Spending, saving, side income',h:[T('spend','Write down what I spent','wallet',{pick:1}),T('income','Work on my own income','briefcase',{pick:1}),T('nospend','No-spend day','piggy-bank',{perWeek:2})]},
 {id:'mind',name:'Calm mind',icon:'brain',about:'Stillness, gratitude, less phone',h:[T('still','Ten quiet minutes','brain',{pick:1}),T('thanks','Three good things','heart'),T('phone','One hour without my phone','smartphone',{pick:1}),T('call','Call someone I love','phone',{perWeek:1})]},
 {id:'muslim',name:'Muslim daily',icon:'moon-star',faith:1,about:'Five prayers, Qur’an, adhkar',h:[...[['fajr','Fajr','sunrise'],['dhuhr','Dhuhr','sun'],['asr','Asr','cloud-sun'],['maghrib','Maghrib','sunset'],['isha','Isha','moon']].map(([i,n,c])=>T(i,n,c,{group:'prayer',pick:1})),T('quran','Read Qur’an','book-open',{target:2,unit:'pages',pick:1}),T('adhkar','Morning and evening adhkar','hand-heart',{target:2,unit:'times'})]},
 {id:'ramadan',name:'Ramadan',icon:'moon',faith:1,about:'Fasting, taraweeh, one juz a day',h:[T('fast','Fast','sunrise',{pick:1}),T('taraweeh','Taraweeh','moon-star',{pick:1}),T('juz','Read one juz','book-open',{pick:1}),T('charity','Give charity','hand-heart')]}];
const HICONS=['star','droplet','bed','moon','sun','sunrise','book-open','pencil','graduation-cap','languages','timer','dumbbell','footprints','bike','leaf','apple','salad','coffee','brain','heart','hand-heart','moon-star','phone','smartphone','users','wallet','piggy-bank','briefcase','music','house','target','sparkles'];
const MOODS=[['Rough','frown'],['Low','annoyed'],['Okay','meh'],['Good','smile'],['Great','laugh']];
const PEAKS=[['Table Mountain',1085],['Mount Fuji',3776],['Toubkal',4167],['Mont Blanc',4806],['Kilimanjaro',5895],['Aconcagua',6961],['Everest',8849]];
const SCENES=[['shore','Shore'],['lagoon','Lagoon'],['pine','Pine'],['dune','Dune']];

/* ---------- reading the plan ---------- */
const dayDoc=k=>({checks:{},tasks:[],focus:'',...get('d_'+k)});
const setDay=(k,o)=>put('d_'+k,{...dayDoc(k),...o});
const habits=()=>once('habits',()=>all('h_').map(([k,h])=>({...h,id:k.slice(2)})).sort((a,b)=>(a.order||0)-(b.order||0)));
const live=()=>habits().filter(h=>!h.off);
const count=(h,k)=>dayDoc(k).checks[h.id]||0;
const isDone=(h,k)=>count(h,k)>=(h.target||1);
function weekCount(h,k){const w=weekOf(k);let n=0;for(let i=0;i<7;i++){const d=plus(w,i);if(d!==k&&isDone(h,d))n++}return n}
/* a habit counts from the day it was made, or for older ones the first day it was done,
   so a new habit never makes the past look like a string of misses */
const firstDone=()=>once('first',()=>{const f={};for(const [k,d] of all('d_')){const day=k.slice(2);for(const [id,c] of Object.entries(d.checks||{}))if(c>0&&!(f[id]<=day))f[id]=day}return f});
const sinceOf=h=>h.since||firstDone()[h.id]||today();
const paused=(h,k)=>!!h.pause&&k<=h.pause&&k>=(h.pauseFrom||today());
const onDay=(h,k)=>!h.days||h.days.includes(date(k).getDay());
function due(h,k){
  if(h.off||paused(h,k)||k<sinceOf(h))return false;
  if(h.perWeek)return isDone(h,k)||weekCount(h,k)<h.perWeek;
  return onDay(h,k);
}
/* how many planned days (or weeks, for "times a week" habits) in a row it has been kept.
   Today only adds to the run once it is done, and never breaks it. */
function streak(h){return once('run'+h.id+today(),()=>{
  const t=today(),s=sinceOf(h);let n=0;
  if(h.perWeek){
    const kept=w=>{let c=0;for(let i=0;i<7;i++)if(isDone(h,plus(w,i)))c++;return c>=h.perWeek};
    let w=weekOf(t);if(!kept(w))w=plus(w,-7);
    while(plus(w,6)>=s&&n<1000&&kept(w)){n++;w=plus(w,-7)}
    return {n,u:'week'};
  }
  let k=isDone(h,t)?t:plus(t,-1);
  for(let g=0;k>=s&&g<4000;g++,k=plus(k,-1)){if(paused(h,k)||!onDay(h,k))continue;if(!isDone(h,k))break;n++}
  return {n,u:'day'};
})}
const runText=r=>r.n>=2?`${r.n} ${r.u}s in a row`:'';
const goals=()=>all('g_').map(([k,g])=>({...g,id:k.slice(2)})).sort((a,b)=>(a.order||0)-(b.order||0));
const goalsIn=(sc,k)=>goals().filter(g=>g.scope===sc&&startOf(sc,g.start)===startOf(sc,k));
function part(g){if(g.done)return 1;if(g.target)return Math.min(1,(g.value||0)/g.target);const s=g.steps||[];return s.length?s.filter(x=>x.done).length/s.length:0}
const loose=()=>get('later')?.tasks||[];
/* unfinished things from earlier days surface only here, without dates or blame */
function laterTasks(){const t=today();return [...loose().map(x=>({...x,from:''})),...all('d_').filter(([k])=>k.slice(2)<t).flatMap(([k,d])=>(d.tasks||[]).filter(x=>!x.done).map(x=>({...x,from:k.slice(2)})))]}
const laterGoals=()=>goals().filter(g=>!g.done&&startOf(g.scope,g.start)<startOf(g.scope,today()));
function score(k){
  const hs=live().filter(h=>due(h,k)),d=dayDoc(k);
  const total=hs.length+d.tasks.length+(d.focus?1:0);
  return {total,done:hs.filter(h=>isDone(h,k)).length+d.tasks.filter(t=>t.done).length+(d.focus&&d.focusDone?1:0)};
}
const rkey=(sc,k)=>{const s=startOf(sc,k);if(sc==='week'){const f=all('r_week_').find(([x])=>weekOf(x.slice(7))===s);if(f)return f[0]}return `r_${sc}_${s}`};
const hasText=r=>!!(r&&(r.text?.trim()||r.qa?.some(x=>x.a?.trim())||r.mood!=null));
function climb(){
  const hs=Object.fromEntries(habits().map(h=>[h.id,h]));let m=0,ticks=0,days=0,mins=0;
  for(const [,d] of all('d_')){let n=0;
    for(const [id,c] of Object.entries(d.checks||{}))if(c>=(hs[id]?.target||1))n++;
    n+=(d.tasks||[]).filter(t=>t.done).length;ticks+=n;m+=n*10;if(d.focus&&d.focusDone){m+=20;n++}
    if(d.mins>0){mins+=d.mins;m+=Math.round(d.mins);n++}if(n)days++}
  const refl=all('r_').filter(([,r])=>hasText(r)).length;m+=refl*10;
  const gd=goals().filter(g=>g.done);for(const g of gd)m+={week:50,month:150,year:500}[g.scope]||50;
  return {m,ticks,days,refl,goals:gd.length,mins};
}
/* the share of planned days a habit was kept in the last 30 days (four weeks for "times a week") */
function rate(h){return once('rate'+h.id+today(),()=>{
  const t=today();let n=0,d=0;
  if(h.perWeek){
    const s=sinceOf(h),w0=weekOf(t);
    for(let i=4;i>=0;i--){const w=plus(w0,-7*i);if(plus(w,6)<s)continue;let c=0;for(let j=0;j<7;j++)if(isDone(h,plus(w,j)))c++;
      if(!i&&c<h.perWeek)continue;n+=h.perWeek;d+=Math.min(c,h.perWeek)}
    return {n,d,u:'times'};
  }
  for(let i=29;i>=0;i--){const k=plus(t,-i);if(!i&&!isDone(h,k))continue;if(due(h,k)){n++;if(isDone(h,k))d++}}
  return {n,d,u:'days'};
})}
/* totals for the days from a to b */
function span(a,b){return once('span'+a+b,()=>{
  let tot=0,dn=0,mins=0,sess=0,tasks=0;const ms=[];
  for(let k=a;k<=b;k=plus(k,1)){const s=score(k),d=dayDoc(k);tot+=s.total;dn+=s.done;mins+=d.mins||0;sess+=d.sess||0;tasks+=d.tasks.filter(x=>x.done).length;const r=get('r_day_'+k);if(r?.mood!=null)ms.push(r.mood)}
  return {tot,dn,mins,sess,tasks,mood:ms.length?ms.reduce((x,y)=>x+y,0)/ms.length:null,nm:ms.length};
})}
const moodName=x=>x==null?'':MOODS[Math.max(0,Math.min(4,Math.round(x)))][0];

/* ---------- prayer times, worked out on the phone from the position of the sun ---------- */
const PNAMES={fajr:'Fajr',sunrise:'Sunrise',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'};
const FIVE=['fajr','dhuhr','asr','maghrib','isha'],SIX=['fajr','sunrise','dhuhr','asr','maghrib','isha'];
/* How each authority works its times out.
   f: fajr angle; i: isha angle, or im: isha that many minutes after the maghrib it prints (ir more in Ramadan); m: maghrib angle;
   a: minutes it adds to fajr, sunrise, dhuhr, asr, maghrib and isha before rounding;
   h: how far below the horizon the sun's centre is at sunrise and sunset, 0.833° unless given, or limb: the sun's upper edge on it;
   dip: its allowance for the horizon, east and west, from the height of the place in metres;
   ar: asr from the sun as it is seen, refraction and all; r: how it rounds each time, n to the nearest minute, u up, d down */
const METHODS={
  MWL:{n:'Muslim World League',f:18,i:17,a:[0,0,1]},
  Morocco:{n:'Morocco, Ministry of Habous',f:19,i:17,a:[0,-1,5,0,1.8],limb:1,ar:1,r:'dnnnnn',dip:h=>[.32+.025*Math.sqrt(h),.37+.021*Math.sqrt(h)]},
  Algeria:{n:'Algeria, Ministry of Religious Affairs',f:18,i:17,a:[0,0,0,0,3],r:'uuuuuu'},
  Tunisia:{n:'Tunisia',f:18,i:18,a:[0,0,7,0,2],dip:h=>[.0293*Math.sqrt(h),.0293*Math.sqrt(h)]},
  Egypt:{n:'Egyptian General Authority of Survey',f:19.5,i:17.5,h:.845},
  Makkah:{n:'Umm al-Qura, Makkah',f:18.5,im:90,ir:30,r:'uduuuu'},
  Dubai:{n:'United Arab Emirates',f:18,i:18,a:[-1.8,-1.8,2],limb:1,ar:1,dip:()=>[.54,.555]},
  Qatar:{n:'Qatar',f:18,im:90,a:[-1.12,-.1,.95,.87,2.02]},
  Kuwait:{n:'Kuwait',f:18,i:17.5,a:[0,0,0,.15]},
  Jordan:{n:'Jordan and Palestine, Ministry of Awqaf',f:18,i:18,a:[-.8],limb:1,ar:1,dip:h=>[.15+.04*Math.sqrt(h),.15+.04*Math.sqrt(h)]},
  Turkey:{n:'Turkey (Diyanet)',f:18,i:17,a:[0,-7,5,4,7]},
  Karachi:{n:'Karachi, for South Asia',f:18,i:18,a:[0,0,1]},
  Indonesia:{n:'Indonesia, Ministry of Religious Affairs',f:20,i:18,h:1,a:[2,-3,3,2,2,2],r:'uuuuuu'},
  Singapore:{n:'Singapore and Malaysia',f:20,i:18,a:[0,0,1],r:'uuuuuu'},
  ISNA:{n:'North America (ISNA)',f:15,i:15,a:[0,0,1]},
  France:{n:'France, 12 degrees',f:12,i:12},
  Russia:{n:'Russia',f:16,i:15},
  Tehran:{n:'Tehran',f:17.7,i:14,m:4.5},
  Jafari:{n:'Shia Ithna Ashari, Qum',f:16,i:14,m:4}
};
const COUNTRIES={MA:['Morocco','Morocco'],DZ:['Algeria','Algeria'],TN:['Tunisia','Tunisia'],LY:['Libya','Egypt'],EG:['Egypt','Egypt'],SD:['Sudan','Egypt'],MR:['Mauritania','MWL'],SN:['Senegal','MWL'],ML:['Mali','MWL'],NG:['Nigeria','MWL'],SO:['Somalia','MWL'],KE:['Kenya','MWL'],ZA:['South Africa','MWL'],SA:['Saudi Arabia','Makkah'],AE:['United Arab Emirates','Dubai'],QA:['Qatar','Qatar'],KW:['Kuwait','Kuwait'],BH:['Bahrain','MWL'],OM:['Oman','MWL'],YE:['Yemen','MWL'],JO:['Jordan','Jordan'],PS:['Palestine','Jordan'],LB:['Lebanon','MWL'],SY:['Syria','MWL'],IQ:['Iraq','MWL'],TR:['Turkey','Turkey'],IR:['Iran','Tehran'],PK:['Pakistan','Karachi'],IN:['India','Karachi'],BD:['Bangladesh','Karachi'],AF:['Afghanistan','Karachi'],MY:['Malaysia','Singapore'],SG:['Singapore','Singapore'],ID:['Indonesia','Indonesia'],GB:['United Kingdom','MWL'],IE:['Ireland','MWL'],FR:['France','MWL'],BE:['Belgium','MWL'],NL:['Netherlands','MWL'],DE:['Germany','MWL'],AT:['Austria','MWL'],CH:['Switzerland','MWL'],ES:['Spain','MWL'],PT:['Portugal','MWL'],IT:['Italy','MWL'],SE:['Sweden','MWL'],NO:['Norway','MWL'],DK:['Denmark','MWL'],BA:['Bosnia and Herzegovina','MWL'],RU:['Russia','Russia'],US:['United States','ISNA'],CA:['Canada','ISNA'],AU:['Australia','MWL']};
const CITIES=`MA Casablanca 33.5731 -7.5898 30
MA Rabat 34.0209 -6.8416 50
MA Salé 34.0531 -6.7985 40
MA Temara 33.9267 -6.9122 60
MA Mohammedia 33.6866 -7.383 10
MA Kenitra 34.261 -6.5802 20
MA Fes 34.0331 -5.0003 410
MA Meknes 33.8935 -5.5473 530
MA Marrakesh 31.6295 -7.9811 466
MA Tangier 35.7595 -5.834 60
MA Tetouan 35.5889 -5.3626 90
MA Agadir 30.4278 -9.5981 50
MA Oujda 34.6814 -1.9086 520
MA Nador 35.1681 -2.9335 10
MA Berkane 34.92 -2.32 160
MA Al Hoceima 35.2517 -3.9372 80
MA Taza 34.2133 -4.0103 510
MA Larache 35.1932 -6.1557 40
MA Chefchaouen 35.1688 -5.2636 600
MA El Jadida 33.2316 -8.5007 10
MA Safi 32.2994 -9.2372 40
MA Essaouira 31.5085 -9.7595 10
MA Settat 33.001 -7.6166 370
MA Khouribga 32.8811 -6.9063 790
MA Beni Mellal 32.3373 -6.3498 625
MA Khemisset 33.824 -6.0663 450
MA Ifrane 33.5228 -5.1106 1665
MA Errachidia 31.9314 -4.4243 1040
MA Ouarzazate 30.9189 -6.8934 1150
MA Taroudant 30.4703 -8.877 240
MA Tiznit 29.6974 -9.7316 220
MA Guelmim 28.987 -10.0574 300
MA Laayoune 27.1536 -13.2033 60
MA Dakhla 23.6848 -15.958 10
MA Ksar El Kebir 35.0017 -5.9033 30
MA Ouazzane 34.7936 -5.5839 300
MA Sidi Kacem 34.2214 -5.7078 60
MA Sidi Slimane 34.2648 -5.9255 30
MA Berrechid 33.2655 -7.5876 230
MA Benslimane 33.6122 -7.1211 260
MA El Kelaa des Sraghna 32.0481 -7.4083 450
MA Fquih Ben Salah 32.5017 -6.6906 430
MA Azilal 31.9631 -6.5716 1350
MA Khenifra 32.9394 -5.6675 830
MA Azrou 33.4342 -5.2213 1250
MA Sefrou 33.8305 -4.8353 850
MA Midelt 32.6852 -4.7451 1490
MA Guercif 34.2257 -3.3536 360
MA Taourirt 34.4073 -2.8973 380
MA Figuig 32.1095 -1.229 900
MA Zagora 30.3306 -5.8381 725
MA Tinghir 31.5147 -5.5328 1340
MA Tata 29.7428 -7.9725 700
MA Inezgane 30.3553 -9.5381 30
MA Tan-Tan 28.438 -11.1032 50
DZ Algiers 36.7538 3.0588
DZ Oran 35.6971 -0.6308
DZ Constantine 36.365 6.6147
DZ Annaba 36.9 7.7667
TN Tunis 36.8065 10.1815 10
TN Sfax 34.7406 10.7603 25
TN Sousse 35.8256 10.6084 15
TN Kairouan 35.6781 10.0963 75
TN Bizerte 37.2744 9.8739 30
TN Gabes 33.8815 10.0982 10
TN Gafsa 34.425 8.7842 330
LY Tripoli 32.8872 13.1913
LY Benghazi 32.1167 20.0667
EG Cairo 30.0444 31.2357
EG Alexandria 31.2001 29.9187
SD Khartoum 15.5007 32.5599
MR Nouakchott 18.0735 -15.9582
SN Dakar 14.7167 -17.4677
ML Bamako 12.6392 -8.0029
NG Lagos 6.5244 3.3792
NG Abuja 9.0765 7.3986
NG Kano 12.0022 8.592
SO Mogadishu 2.0469 45.3182
KE Nairobi -1.2921 36.8219
ZA Johannesburg -26.2041 28.0473
ZA Cape Town -33.9249 18.4241
ZA Durban -29.8587 31.0218
SA Makkah 21.4225 39.8262
SA Madinah 24.4672 39.6111
SA Riyadh 24.7136 46.6753
SA Jeddah 21.4858 39.1925
SA Dammam 26.4207 50.0888
AE Dubai 25.2048 55.2708
AE Abu Dhabi 24.4539 54.3773
AE Sharjah 25.3463 55.4209
QA Doha 25.2854 51.531
KW Kuwait City 29.3759 47.9774
BH Manama 26.2285 50.586
OM Muscat 23.588 58.3829
YE Sanaa 15.3694 44.191
JO Amman 31.9454 35.9284 850
JO Irbid 32.5556 35.85 600
JO Zarqa 32.0728 36.088 700
PS Jerusalem 31.7683 35.2137 650
PS Gaza 31.5017 34.4668 15
LB Beirut 33.8938 35.5018
SY Damascus 33.5138 36.2765
IQ Baghdad 33.3152 44.3661
TR Istanbul 41.0082 28.9784
TR Ankara 39.9334 32.8597
TR Izmir 38.4237 27.1428
IR Tehran 35.6892 51.389
PK Karachi 24.8607 67.0011
PK Lahore 31.5204 74.3587
PK Islamabad 33.6844 73.0479
IN Delhi 28.6139 77.209
IN Mumbai 19.076 72.8777
IN Hyderabad 17.385 78.4867
BD Dhaka 23.8103 90.4125
AF Kabul 34.5553 69.2075
MY Kuala Lumpur 3.139 101.6869
SG Singapore 1.3521 103.8198
ID Jakarta -6.2088 106.8456
GB London 51.5074 -0.1278
GB Birmingham 52.4862 -1.8904
GB Manchester 53.4808 -2.2426
GB Glasgow 55.8642 -4.2518
IE Dublin 53.3498 -6.2603
FR Paris 48.8566 2.3522
FR Lyon 45.764 4.8357
FR Marseille 43.2965 5.3698
FR Lille 50.6292 3.0573
FR Toulouse 43.6047 1.4442
BE Brussels 50.8503 4.3517
BE Antwerp 51.2194 4.4025
NL Amsterdam 52.3676 4.9041
NL Rotterdam 51.9244 4.4777
NL The Hague 52.0705 4.3007
DE Berlin 52.52 13.405
DE Hamburg 53.5511 9.9937
DE Cologne 50.9375 6.9603
DE Frankfurt 50.1109 8.6821
DE Munich 48.1351 11.582
AT Vienna 48.2082 16.3738
CH Zurich 47.3769 8.5417
CH Geneva 46.2044 6.1432
ES Madrid 40.4168 -3.7038
ES Barcelona 41.3851 2.1734
ES Malaga 36.7213 -4.4214
PT Lisbon 38.7223 -9.1393
IT Rome 41.9028 12.4964
IT Milan 45.4642 9.19
SE Stockholm 59.3293 18.0686
NO Oslo 59.9139 10.7522
DK Copenhagen 55.6761 12.5683
BA Sarajevo 43.8563 18.4131
RU Moscow 55.7558 37.6173
RU Kazan 55.7887 49.1221
US New York 40.7128 -74.006
US Philadelphia 39.9526 -75.1652
US Washington 38.9072 -77.0369
US Atlanta 33.749 -84.388
US Detroit 42.3314 -83.0458
US Chicago 41.8781 -87.6298
US Minneapolis 44.9778 -93.265
US Houston 29.7604 -95.3698
US Dallas 32.7767 -96.797
US Los Angeles 34.0522 -118.2437
CA Toronto 43.6532 -79.3832
CA Montreal 45.5017 -73.5673
CA Ottawa 45.4215 -75.6972
CA Calgary 51.0447 -114.0719
CA Vancouver 49.2827 -123.1207
AU Sydney -33.8688 151.2093
AU Melbourne -37.8136 144.9631`.split('\n').map(l=>{const w=l.match(/^(\w\w) (.+?) (-?[\d.]+) (-?[\d.]+)(?: (\d+))?$/);return [w[1]+'|'+w[2],w[1],w[2],+w[3],+w[4],w[5]?+w[5]:null]});
const TZC={'Africa/Casablanca':'MA','Africa/El_Aaiun':'MA','Africa/Algiers':'DZ','Africa/Tunis':'TN','Africa/Tripoli':'LY','Africa/Cairo':'EG','Africa/Khartoum':'SD','Africa/Nouakchott':'MR','Africa/Dakar':'SN','Africa/Bamako':'ML','Africa/Lagos':'NG','Africa/Mogadishu':'SO','Africa/Nairobi':'KE','Africa/Johannesburg':'ZA','Asia/Riyadh':'SA','Asia/Dubai':'AE','Asia/Qatar':'QA','Asia/Kuwait':'KW','Asia/Bahrain':'BH','Asia/Muscat':'OM','Asia/Aden':'YE','Asia/Amman':'JO','Asia/Gaza':'PS','Asia/Hebron':'PS','Asia/Jerusalem':'PS','Asia/Beirut':'LB','Asia/Damascus':'SY','Asia/Baghdad':'IQ','Europe/Istanbul':'TR','Asia/Istanbul':'TR','Asia/Tehran':'IR','Asia/Karachi':'PK','Asia/Kolkata':'IN','Asia/Calcutta':'IN','Asia/Dhaka':'BD','Asia/Kabul':'AF','Asia/Kuala_Lumpur':'MY','Asia/Singapore':'SG','Asia/Jakarta':'ID','Europe/London':'GB','Europe/Dublin':'IE','Europe/Paris':'FR','Europe/Brussels':'BE','Europe/Amsterdam':'NL','Europe/Berlin':'DE','Europe/Vienna':'AT','Europe/Zurich':'CH','Europe/Madrid':'ES','Europe/Lisbon':'PT','Europe/Rome':'IT','Europe/Stockholm':'SE','Europe/Oslo':'NO','Europe/Copenhagen':'DK','Europe/Sarajevo':'BA','Europe/Moscow':'RU'};
function homeCountry(){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}return TZC[z]||(/^America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns)/.test(z)?'CA':z.startsWith('America/')?'US':z.startsWith('Australia/')?'AU':'')}
const guessMethod=()=>COUNTRIES[homeCountry()]?.[1]||'MWL';
const R=Math.PI/180,sn=d=>Math.sin(d*R),cs=d=>Math.cos(d*R),tn=d=>Math.tan(d*R),asn=x=>Math.asin(x)/R,acs=x=>Math.acos(x)/R,at2=(y,x)=>Math.atan2(y,x)/R,wrap=(a,b)=>a-b*Math.floor(a/b);
/* the sun as it is seen from the earth, from Meeus's Astronomical Algorithms (chapters 22, 25 and 28):
   its declination, the equation of time in hours, and its apparent radius in degrees */
function sunAt(jd){
  const T=(jd-2451545)/36525,L0=280.46646+T*(36000.76983+.0003032*T),M=357.52911+T*(35999.05029-.0001537*T),
    C=(1.914602-T*(.004817+.000014*T))*sn(M)+(.019993-.000101*T)*sn(2*M)+.000289*sn(3*M),
    O=125.04-1934.136*T,Ls=2*(280.4665+36000.7698*T),Lm=2*(218.3165+481267.8813*T),
    dp=(-17.2*sn(O)-1.32*sn(Ls)-.23*sn(Lm)+.21*sn(2*O))/3600,de=(9.2*cs(O)+.57*cs(Ls)+.1*cs(Lm)-.09*cs(2*O))/3600,
    e=23.4392911-T*(.0130042+T*(1.64e-7-T*5.04e-7))+de,l=L0+C-.00569+dp,ra=at2(cs(e)*sn(l),cs(l));
  return {dec:asn(sn(e)*sn(l)),eqt:(wrap(L0-.0057183-ra+dp*cs(e)+180,360)-180)/15,sd:.26667/(1.00014-.016708*cs(M)-.00014*cs(2*M))};
}
function jdOf(y,m,d){if(m<=2){y--;m+=12}const A=Math.floor(y/100);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+2-A+Math.floor(A/4)-1524.5}
const HIJRI=(()=>{try{return new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'})}catch{return null}})();
const HMONTH=(()=>{try{return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'})}catch{return null}})();
/* the Umm al-Qura calendar, moved a day where the new moon is seen a day later or earlier (pray.hd) */
const hday=(k,d)=>{const n=d??cfg().pray?.hd??0;return n?plus(k,n):k};
const hijri=(k,d)=>{try{return HIJRI?HIJRI.format(date(hday(k,d))):''}catch{return ''}};
const ramadan=(k,d)=>{try{return HMONTH?.format(date(hday(k,d)))==='9'}catch{return false}};
const cityOf=c=>CITIES.find(x=>x[0]===c);
/* the ministries that allow for each city's horizon print its times for a point of their own (horizons.js) */
const HZN=self.HORIZONS||{},ownHz=(c,m)=>HZN[c]&&COUNTRIES[c.slice(0,2)]?.[1]===m?HZN[c]:null;
/* the allowance for the horizon east and west, and any minutes off fajr and sunrise: the ministry's own for its city,
   else its nearest city's within 10 km, else from the height of the place, else its nearest city's within 40 km */
function horizonOf(p,M){
  const h=ownHz(p.c||'',p.method);if(h)return {at:h,e:h[2],w:h[3],f:h[4],s:h[5]};
  let best=null,bd=Infinity;for(const c in HZN){const x=ownHz(c,p.method);if(!x)continue;const d=Math.hypot(x[0]-p.lat,(x[1]-p.lng)*cs(p.lat))*111;if(d<bd){bd=d;best=x}}
  const near=best&&{e:best[2],w:best[3],f:best[4],s:best[5]};
  if(bd<10)return near;
  const ht=cityOf(p.c)?.[5]??(Number.isFinite(p.alt)?p.alt:null);
  if(ht==null&&bd<40)return near;
  const [e,w]=M.dip(Math.max(0,ht||0));return {e,w};
}
const refUp=h=>1.02/tn(h+10.3/(h+5.11))/60,refDown=h=>1/tn(h+7.31/(h+4.4))/60;
/* minutes after midnight for each prayer on day k, in this phone's time zone */
function prayTimes(k,p){
  if(!p||!Number.isFinite(p.lat)||!Number.isFinite(p.lng))return null;
  return once('pt'+k+JSON.stringify(p),()=>{
    const M=METHODS[p.method]||METHODS.MWL,H=M.dip?horizonOf(p,M):null,lat=H?.at?H.at[0]:p.lat,lng=H?.at?H.at[1]:p.lng,
      [y,mo,d]=k.split('-').map(Number),jd=jdOf(y,mo,d)-lng/360,S=t=>sunAt(jd+t/24),dip=H?[H.e,H.w]:[0,0],edge=t=>M.limb?34/60+S(t).sd:M.h||.8333;
    /* the hour, in local mean time, when the sun's centre is x degrees below the horizon, before noon or after it;
       worked out again at the sun of that moment until it settles */
    const when=(x,am,t)=>{for(let n=0;n<3;n++){const s=S(t),c=(-sn(typeof x==='function'?x(t):x)-sn(s.dec)*sn(lat))/(cs(s.dec)*cs(lat));if(!(c>=-1&&c<=1))return NaN;t=12-s.eqt+(am?-1:1)*acs(c)/15}return t};
    let noon=12;for(let n=0;n<3;n++)noon=12-S(noon).eqt;
    /* asr: when a stick's shadow is its noon shadow and one length more, or two for the Hanafi */
    const z0=Math.abs(lat-S(noon).dec),sf=p.asr===2?2:1;let ah;
    if(M.ar){const h0=90-z0+refUp(90-z0),seen=at2(1,sf+1/tn(h0));ah=seen-refDown(seen)}else ah=at2(1,sf+tn(z0));
    const rise=when(t=>edge(t)+dip[0],1,noon-6),set=when(t=>edge(t)+dip[1],0,noon+6),asr=when(-ah,0,noon+3);
    if(!Number.isFinite(rise)||!Number.isFinite(set)||!Number.isFinite(asr))return null;
    let fajr=when(M.f,1,noon-7),isha=M.im?NaN:when(M.i,0,noon+7),mg=M.m?when(M.m,0,noon+6.5):set;
    /* far from the equator the sky may never get dark enough, so fajr and isha are kept within a share of the night */
    const night=rise+24-set,P=Math.abs(lat)>48?1/7:.5;
    if(!Number.isFinite(fajr)||fajr<rise-P*night)fajr=rise-P*night;
    if(!M.im&&(!Number.isFinite(isha)||isha>set+P*night))isha=set+P*night;
    if(!(mg>=set&&(M.im||mg<isha)))mg=set;
    const z=-new Date(y,mo-1,d,12).getTimezoneOffset()/60-lng/15,A=[...M.a||[]],R=M.r||'nnnnnn',j=p.adj||{},raw=[fajr,rise,noon,asr,mg,isha],out={};
    if(H?.f!=null)A[0]=H.f;if(H?.s!=null)A[1]=H.s;
    SIX.forEach((id,n)=>{const v=(raw[n]+z)*60+(A[n]||0);out[id]=R[n]==='u'?Math.ceil(v-1e-9):R[n]==='d'?Math.floor(v+1e-9):Math.round(v)});
    if(M.im)out.isha=out.maghrib+M.im+(M.ir&&ramadan(k,p.hd||0)?M.ir:0);
    for(const id of FIVE)out[id]+=j[id]||0;
    return out;
  });
}
/* what is happening now: the prayer whose time is running, and the next one */
function prayNow(){
  const p=cfg().pray;if(!p)return null;
  const k=key(new Date()),m=nowMin(),a=prayTimes(k,p);if(!a)return null;
  let cur=null;for(const id of FIVE)if(m>=a[id])cur=id;if(cur==='fajr'&&m>=a.sunrise)cur=null;
  for(const id of FIVE)if(a[id]>m)return {k,a,cur,id,at:a[id],in:Math.ceil(a[id]-m)};
  const b=prayTimes(plus(k,1),p),f=b?b.fajr:a.fajr;
  return {k,a,cur,id:'fajr',at:f,in:Math.ceil(f+1440-m)};
}
const nextText=np=>`${PNAMES[np.id]} in ${dur(np.in)}`;
/* the Islamic day begins at sunset */
const hijriNow=np=>np?hijri(nowMin()>=np.a.maghrib?plus(np.k,1):np.k):'';
const qibla=(lat,lng)=>{const dl=39.8262-lng;return wrap(at2(sn(dl),cs(lat)*tn(21.4225)-sn(lat)*cs(dl)),360)};
const towards=q=>['north','north-east','east','south-east','south','south-west','west','north-west'][Math.round(q/45)%8];
const coordText=p=>`${Math.abs(p.lat).toFixed(2)}° ${p.lat>=0?'N':'S'}, ${Math.abs(p.lng).toFixed(2)}° ${p.lng>=0?'E':'W'}`;
function fastText(k){const p=cfg().pray,a=p&&prayTimes(k,p);return a?`Suhoor until ${hm(a.fajr)}, iftar at ${hm(a.maghrib)}`:''}

/* ---------- focus timer: it runs on clock times, so a locked screen or a closed app does not lose it ---------- */
const TK='ascend.timer',CIRC=2*Math.PI*54;
let timer=null,lastDone=null,tickT=0,lock=null,ac=null;
try{timer=JSON.parse(localStorage.getItem(TK)||'null');if(timer&&!(timer.mins>0))timer=null}catch{timer=null}
const saveTimer=()=>{try{timer?localStorage.setItem(TK,JSON.stringify(timer)):localStorage.removeItem(TK)}catch{}};
const remain=()=>!timer?0:timer.end?Math.max(0,timer.end-Date.now()):timer.left||0;
const clock=ms=>{const s=Math.ceil(ms/1000);return `${Math.floor(s/60)}:${pad(s%60)}`};
/* a habit counted in minutes or hours gets the time; any other habit gets one more */
const unitAmt=(h,m)=>{const u=(h.unit||'').trim();return /^(m|mins?|minutes?)$/i.test(u)?m:/^(h|hrs?|hours?)$/i.test(u)?Math.round(m/60*100)/100:1};
const dayAt=ms=>{const d=new Date(ms);d.setHours(d.getHours()-(cfg().dayEnd||0));return key(d)};
function logFocus(m,hid,k=today()){
  const d=dayDoc(k),h=hid&&live().find(x=>x.id===hid),a=h?unitAmt(h,m):0,r=x=>Math.round(x*1000)/1000;
  setDay(k,{mins:(d.mins||0)+m,sess:(d.sess||0)+1,...(h&&{checks:{...d.checks,[hid]:r((d.checks[hid]||0)+a)}})});
  return ()=>{const x=dayDoc(k);setDay(k,{mins:Math.max(0,(x.mins||0)-m),sess:Math.max(0,(x.sess||0)-1),...(h&&{checks:{...x.checks,[hid]:Math.max(0,r((x.checks[hid]||0)-a))}})})};
}
function startTimer(mins,hid='',kind='focus'){timer={kind,mins,hid,end:Date.now()+mins*60000,left:0};lastDone=null;saveTimer();wake();ticker()}
function pauseTimer(){if(!timer?.end)return;timer.left=remain();timer.end=0;saveTimer();release();ticker()}
function resumeTimer(){if(!timer||timer.end)return;timer.end=Date.now()+timer.left;timer.left=0;saveTimer();wake();ticker()}
function moreTime(){if(!timer)return;timer.mins+=5;if(timer.end)timer.end+=300000;else timer.left+=300000;saveTimer();tick1()}
function stopTimer(){
  if(!timer)return;const t=timer,m=Math.floor((t.mins*60000-remain())/60000);timer=null;saveTimer();release();ticker();
  if(t.kind==='focus'&&m>=1){const undo=logFocus(m,t.hid);toast(`${dur(m)} of focus added to today`,undo)}
}
function finish(late){
  const t=timer;if(!t)return;timer=null;saveTimer();release();clearInterval(tickT);
  lastDone=t.kind==='focus'?{mins:t.mins,hid:t.hid,undo:logFocus(t.mins,t.hid,dayAt(t.end||Date.now()))}:{rest:true};
  pill();
  if(late){lastDone=null;if(t.kind==='focus')toast(`Your ${dur(t.mins)} of focus ended while Ascend was closed. It is added to your day.`);later();return}
  chime();
  notify(t.kind==='focus'?'Focus session done':'Break is over',t.kind==='focus'?`${dur(t.mins)} added to your day.`:'Ready for the next one when you are.');
  if(!sheet.open||sheetKey==='timer')timerSheet();else{toast(t.kind==='focus'?`${dur(t.mins)} of focus added to today`:'Break is over');if(t.kind!=='focus')lastDone=null}
  later();
}
function ticker(){clearInterval(tickT);if(timer?.end)tickT=setInterval(tick1,1000);tick1()}
function tick1(){if(timer?.end&&Date.now()>=timer.end){finish();return}pill();paintRing()}
function paintRing(){
  if(!timer)return;const t=$('#tm_t');if(!t)return;const l=remain();t.textContent=clock(l);
  const g=$('#tm_pg');if(g)g.style.strokeDashoffset=(CIRC*(1-l/(timer.mins*60000))).toFixed(1);
}
function pill(){
  const p=$('#pill');if(!p)return;
  const on=!!timer&&booted&&!!get('settings')&&!(sheet.open&&sheetKey==='timer'),n=timer?.kind==='rest'?'Break':'Focus',c=timer?clock(remain()):'';
  p.hidden=!on;document.body.classList.toggle('timing',on);
  document.title=timer?`${c} · ${n}`:'Ascend';
  if(!on)return;
  const k=n+(timer.end?1:0);if(p.dataset.k!==k){p.dataset.k=k;p.className=timer.kind==='rest'?'rest':'';p.innerHTML=`${ic(timer.end?'timer':'pause')}<span></span>`}
  p.lastChild.textContent=`${n} ${c}`;p.setAttribute('aria-label',`${n}, ${c} ${timer.end?'left':'paused'}. Open the timer`);
}
/* sound needs a tap to start on phones, so the first Start also wakes the speaker */
function sound(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}}
function chime(){
  try{sound();if(ac){const t0=ac.currentTime+.05;[[523.25,0],[659.25,.18],[783.99,.36],[1046.5,.54]].forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+d);g.gain.exponentialRampToValueAtTime(.22,t0+d+.03);g.gain.exponentialRampToValueAtTime(.0001,t0+d+1.4);o.connect(g);g.connect(ac.destination);o.start(t0+d);o.stop(t0+d+1.5)})}}catch{}
  try{navigator.vibrate?.([200,100,200])}catch{}
}
async function notify(title,body){
  try{
    if(!document.hidden||window.Notification?.permission!=='granted')return;
    const r=await Promise.race([navigator.serviceWorker?.getRegistration?.(),new Promise(z=>setTimeout(z,800))]);
    if(r?.showNotification)await r.showNotification(title,{body,icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'ascend-timer'});
    else new Notification(title,{body,icon:'icons/icon-192.png'});
  }catch{}
}
async function wake(){try{if(cfg().wake&&timer?.end&&!lock&&navigator.wakeLock&&document.visibilityState==='visible'){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null})}}catch{lock=null}}
function release(){try{lock?.release()}catch{}lock=null}

/* ---------- "call Sam friday": a day written at the start or end of a task moves it there ---------- */
const WDAYS=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
const MONTHS=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
const NUMW={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12};
const MONRX='(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?';
/* words that show the date belongs to the sentence ("prepare for next week"), not to the task */
const DANGLING=/\b(for|about|of|until|till|before|after|from|to|the|a|an|this|that|on|by|in|at|with|since|during|than|and|or)$/i;
function when(text){
  const t=today(),s=text.trim();
  const wd=n=>{const i=WDAYS.findIndex(x=>x.startsWith(n.slice(0,3).toLowerCase()));return plus(t,(i-date(t).getDay()+7)%7||7)};
  const md=(d,mo)=>{const mi=MONTHS.indexOf(mo.slice(0,3).toLowerCase()),y=+t.slice(0,4);if(mi<0||d<1||d>31)return;const mk=yy=>`${yy}-${pad(mi+1)}-${pad(d)}`;if(date(mk(y)).getDate()!==d)return;return mk(y)<t?mk(y+1):mk(y)};
  const rules=[
    ['today|tonight|this (?:morning|afternoon|evening)',()=>t],
    ['(?:the )?day after tomorrow',()=>plus(t,2)],
    ['tomorrow|tmrw?|tomorow|tommorow',()=>plus(t,1)],
    ['(?:(?:on|next|this|by|coming) )?(sunday|monday|tuesday|wednesday|thursday|friday|saturday)',m=>wd(m[1])],
    ['(?:on|next|this|by) (sun|mon|tues?|weds?|thu(?:rs?)?|fri|sat)',m=>wd(m[1])],
    ['in (\\d{1,3}|an?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) (days?|weeks?)',m=>{const n=+m[1]||NUMW[m[1].toLowerCase()];return n?plus(t,n*(/^w/i.test(m[2])?7:1)):undefined}],
    ['next week',()=>plus(weekOf(t),7)],
    ['(?:this|on the|at the|over the) weekend',()=>{const g=date(t).getDay();return g===6||g===0?t:plus(t,6-g)}],
    ['next month',()=>shift('month',startOf('month',t),1)],
    [`(?:on |by )?(\\d{1,2})(?:st|nd|rd|th)?(?: of)? ${MONRX}`,m=>md(+m[1],m[2])],
    [`(?:on |by )?${MONRX} (\\d{1,2})(?:st|nd|rd|th)?`,m=>md(+m[2],m[1])],
    ['someday|some day|one day',()=>'']
  ];
  for(const [src,fn] of rules)for(const rx of [new RegExp(`(?:^|\\s+)(?:${src})[.!]?$`,'i'),new RegExp(`^(?:${src})(?:\\s*[:,–-]\\s*|\\s+)`,'i')]){
    const m=s.match(rx);if(!m)continue;
    const rest=(s.slice(0,m.index)+' '+s.slice(m.index+m[0].length)).trim().replace(/^[\s,:;–-]+|[\s,:;–-]+$/g,'');
    if(!rest||DANGLING.test(rest))continue;
    const day=fn(m);if(day===undefined)continue;
    return {t:rest,day};
  }
  return null;
}

/* ---------- screen ---------- */
const TABS=[['today','Today','mountain'],['plan','Plan','calendar-days'],['habits','Habits','repeat'],['journal','Journal','notebook-pen'],['you','You','user-round']];
let tab='today',booted=false,shownDay='',ui={scope:'day',at:{},jscope:'day',q:'',wel:null,you:'progress',cal:''};
const view=$('#view'),sheet=$('#sheet');
function look(){const c=cfg(),r=document.documentElement;r.dataset.scene=c.scene;r.style.colorScheme=c.look==='auto'?'':c.look;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle($('#scene')).backgroundColor}
function splash(t){$('#title').textContent='Ascend';$('#sub').textContent=t}
const trail=$('#trailDone'),LEN=trail.getTotalLength();trail.style.strokeDasharray=LEN;
function scene(f){f=Math.max(0,Math.min(1,f));const p=trail.getPointAtLength(LEN*f);trail.style.strokeDashoffset=LEN*(1-f);$('#climber').style.transform=`translate(${p.x}px,${p.y}px)`}
function head(){
  $('#scene').className=tab==='today'?'full':'';
  if(tab==='today'){
    const t=today(),s=score(t),h=new Date().getHours(),n=cfg().name;
    $('#title').textContent=say(t,{weekday:'long',day:'numeric',month:'short'});
    const hi=h<5?'Good night':h<12?'Good morning':h<18?'Good afternoon':'Good evening';
    $('#sub').textContent=!s.total?`${hi}${n?', '+n:''}`:s.done===s.total?`You reached the top today${n?', '+n:''}`:`${hi}${n?', '+n:''}. ${s.done} of ${s.total} done`;
    scene(s.total?s.done/s.total:0);
  }else{$('#title').textContent=TABS.find(x=>x[0]===tab)[1];$('#sub').textContent={plan:'Days, weeks, months and the year ahead',habits:'What you repeat',journal:'A few lines are enough',you:'Your climb and your settings'}[tab]}
}
const tick=(id,on,label,a,data='',cls='',icon='check')=>`<button class="tick ${cls} ${on?'on':''}" id="${id}" ${cls?'':`aria-pressed="${!!on}"`} aria-label="${esc(label)}" data-a="${a}" ${data}><i>${ic(on&&cls?'check':icon)}</i></button>`;
function habitRow(h,k,px=''){
  const c=count(h,k),t=h.target||1,on=c>=t,now=k===today();
  const bits=[h.time,t>1?`${fmt(c)} of ${fmt(t)} ${h.unit||''}`:'',h.perWeek?`${weekCount(h,k)+(on?1:0)} of ${h.perWeek} this week`:'',h.tpl==='fast'?fastText(k):'',now?runText(streak(h)):''].filter(Boolean);
  const dd=`data-id="${h.id}" data-day="${k}"`;
  return `<li><div class="row ${on?'done':''}"><span class="ic">${ic(h.icon)}</span><span class="tx" dir="auto"><b>${esc(h.name)}</b>${bits.length?`<small>${esc(bits.join(' · '))}</small>`:''}</span>${t>1?`${c?`<button class="mini" id="${px}m_${h.id}" data-a="less" ${dd} aria-label="One less: ${esc(h.name)}">${ic('minus')}</button>`:''}${tick(px+'p_'+h.id,on,'Add to '+h.name,'more',dd,'plus','plus')}`:tick(px+'c_'+h.id,on,h.name,'check',dd)}</div></li>`;
}
const taskRow=(t,k,px='')=>`<li><div class="row ${t.done?'done':''}"><button class="tx" data-a="editTask" data-id="${t.id}" data-day="${k}" dir="auto"><b>${esc(t.t)}</b></button>${tick(px+'t_'+t.id,t.done,t.t,'task',`data-id="${t.id}" data-day="${k}"`)}</div></li>`;
const addForm=(id,ph,f,data='')=>`<form class="add" data-f="${f}" ${data}><label class="sr" for="${id}">${ph}</label><input id="${id}" name="t" placeholder="${ph}" maxlength="200" autocomplete="off" enterkeyhint="done" dir="auto"><button class="btn" aria-label="Add">${ic('plus')}</button></form>`;
function focusBox(k){const d=dayDoc(k);return `<div class="focusbox"><label class="sr" for="focus_${k}">One thing that matters</label><input id="focus_${k}" data-i="focus" data-day="${k}" value="${esc(d.focus)}" placeholder="If only one thing gets done…" maxlength="160" autocomplete="off" dir="auto">${k===today()?`<button class="mini" id="ft_${k}" data-a="timer" aria-label="Focus timer">${ic('timer')}</button>`:''}${tick('fd_'+k,d.focusDone,'Done','focusDone',`data-day="${k}"`)}</div>`}
function tasksBlock(k,id){const d=dayDoc(k);return `${d.tasks.length?`<ul class="list">${d.tasks.map(t=>taskRow(t,k)).join('')}</ul>`:''}${addForm(id,'Add a task, like “call Sam friday”','addTask',`data-day="${k}"`)}`}
function goalCard(g){
  const p=part(g),st=g.steps||[],par=g.parent&&goals().find(x=>x.id===g.parent);
  const sub=[g.target?`${fmt(g.value||0)} of ${fmt(g.target)} ${g.unit||''}`:'',par?'Part of '+par.title:''].filter(Boolean).join(' · ');
  return `<div class="goal"><div class="row ${g.done?'done':''}"><button class="tx" data-a="editGoal" data-id="${g.id}" dir="auto"><b>${esc(g.title)}</b>${sub?`<small>${esc(sub)}</small>`:''}</button>${g.target&&!g.done?`<button class="btn alt sm" data-a="goalAdd" data-id="${g.id}" aria-label="Update ${esc(g.title)}">Update</button>`:''}${tick('g_'+g.id,g.done,g.title,'goalDone',`data-id="${g.id}"`)}</div>${(g.target||st.length)?`<div class="bar"><i style="width:${Math.round(p*100)}%"></i></div>`:''}${st.length&&!g.done?`<ul>${st.map((s,i)=>`<li>${tick(`s_${g.id}_${i}`,s.done,s.t,'step',`data-id="${g.id}" data-n="${i}"`)}<span dir="auto" class="${s.done?'note':''}">${esc(s.t)}</span></li>`).join('')}</ul>`:''}</div>`;
}
const sec=(title,right,body)=>`<section><div class="sh"><h2>${title}</h2>${right||''}</div>${body}</section>`;
const swRow=(id,on,name,sub,a,d='')=>`<li><div class="row"><label class="tx" for="${id}"><b>${name}</b>${sub?`<small>${sub}</small>`:''}</label><span class="switch"><input type="checkbox" id="${id}" data-c="${a}" ${d} ${on?'checked':''}><i></i></span></div></li>`;
function prayBlock(pr,k){
  const p=cfg().pray,a=p&&prayTimes(k,p),now=p&&k===today()?prayNow():null;
  const btn=h=>{const id=h.tpl||h.id,tm=a&&a[id]!=null?hm(a[id]):'',on=isDone(h,k),cur=!!now&&now.cur===id&&!on;
    return `<button id="c_${h.id}" class="${cur?'now':''}" aria-pressed="${on}" aria-label="${esc(h.name)}${tm?', '+tm:''}${cur?', its time has started':''}" data-a="check" data-id="${h.id}" data-day="${k}"><i>${ic(on?'check':h.icon)}</i><span>${esc(h.name)}</span>${tm?`<small>${tm}</small>`:''}</button>`};
  const info=!p?`<button class="link" data-a="pray">${ic('clock')}Show prayer times</button>`
    :!a?`<p class="note pinfo">Prayer times cannot be worked out for this place today. <button class="link" data-a="pray">Settings</button></p>`
    :`<div class="pinfo"><p>${now?`<b data-live="next">${esc(nextText(now))}</b>`:''}<span>${esc([`Sunrise ${hm(a.sunrise)}`,now?hijriNow(now):hijri(k)].filter(Boolean).join(' · '))}</span></p><button class="mini" data-a="qibla" aria-label="Qibla direction">${ic('compass')}</button><button class="mini" data-a="pray" aria-label="Prayer time settings">${ic('sliders-horizontal')}</button></div>`;
  return `<div class="pray">${pr.map(btn).join('')}</div>${info}`;
}
function yesterdayLink(k){
  if(new Date().getHours()>=12)return '';
  const y=plus(k,-1),hs=live().filter(h=>due(h,y));
  return hs.length&&!hs.every(h=>isDone(h,y))?`<button class="link" data-a="day" data-day="${y}">${ic('calendar-check')}Missed a tick yesterday?</button>`:'';
}
const recent=k=>laterTasks().filter(x=>x.from&&x.from>=plus(k,-7));

/* the plan lives only in this browser: once there is something to lose, ask for a backup every month or so */
function backupNudge(){
  const c=cfg(),last=Math.max(c.lastBackup||0,c.nudged||0);
  if(cloud||Date.now()-last<30*864e5||all('d_').length<14)return '';
  return `<div class="empty nudge"><p>${c.lastBackup?`Your last backup is ${Math.floor((Date.now()-c.lastBackup)/(7*864e5))} weeks old.`:'Your plan is kept only in this browser.'} Save a backup in case its data is ever cleared.</p><div class="chips"><button class="btn" data-a="backup">${ic('download')}Save a backup</button><button class="link" data-a="nudgeLater" style="padding:0 14px">Later</button></div></div>`;
}
const V={
today(){
  const k=today(),c=cfg(),d=dayDoc(k),hs=live().filter(h=>due(h,k)),pr=hs.filter(h=>h.group==='prayer'),hb=hs.filter(h=>h.group!=='prayer').sort((a,b)=>(a.time||'99').localeCompare(b.time||'99')||a.order-b.order),gs=goalsIn('week',k),r=get(rkey('day',k));
  const n=a=>`<span>${a.filter(h=>isDone(h,k)).length} of ${a.length}</span>`;
  const B={
    focus:()=>sec('One thing that matters',d.mins?`<span>${dur(d.mins)} focused</span>`:'',focusBox(k)),
    prayers:()=>pr.length?sec('Prayers',n(pr),prayBlock(pr,k)):'',
    habits:()=>sec('Habits',hb.length?n(hb):'',`${hb.length?`<ul class="list">${hb.map(h=>habitRow(h,k)).join('')}</ul>`:`<div class="empty">${live().length?'No habits planned for today.':'No habits yet. Start with one or two.'}<br><button class="link" data-a="packs">Choose habits</button></div>`}${yesterdayLink(k)}`),
    tasks:()=>{const t=d.tasks,old=recent(k);return sec('Tasks',t.length?`<span>${t.filter(x=>x.done).length} of ${t.length}</span>`:'',tasksBlock(k,'addToday')+(old.length?`<button class="link" data-a="bringAll">${ic('history')}Bring over ${old.length} open ${old.length===1?'task':'tasks'} from past days</button>`:''))},
    goals:()=>sec('Goals this week','',`${gs.map(goalCard).join('')}<button class="link" data-a="newGoal" data-scope="week">${ic('plus')}Add a goal</button>`),
    reflect:()=>sec('Reflection','',`${moodRow(r?.mood,k)}<button class="link" data-a="go" data-to="journal">${ic('notebook-pen')}${r&&(r.text||r.qa?.some(x=>x.a))?'Continue writing':'Write a few lines'}</button>`)
  };
  return `<div class="cols">${[...c.order,...Object.keys(SECT).filter(x=>!c.order.includes(x))].filter(x=>!c.hide.includes(x)&&B[x]).map(x=>B[x]()).join('')}</div>${backupNudge()}`;
},
plan(){
  const sc=ui.scope,t=today(),base=startOf(sc,t);let at=ui.at[sc];if(!at||at<base)at=base;
  const seg=`<div class="seg" role="tablist">${[['day','Day'],['week','Week'],['month','Month'],['year','Year'],['later','Later']].map(([x,n])=>`<button role="tab" id="sc_${x}" aria-selected="${sc===x}" data-a="scope" data-v="${x}">${n}</button>`).join('')}</div>`;
  if(sc==='later'){
    const ts=laterTasks(),gs=laterGoals();
    return `${seg}<p class="note" style="margin-bottom:14px">Ideas without a day, and anything left open before. Pick it up when you want it, or let it go.</p>
    ${ts.length?`<ul class="list">${ts.map(x=>`<li><div class="row"><button class="tx" dir="auto" data-a="editTask" data-id="${x.id}" data-day="${x.from}"><b>${esc(x.t)}</b></button><button class="btn alt sm" data-a="toToday" data-id="${x.id}" data-day="${x.from}">Today</button><button class="mini" data-a="dropTask" data-id="${x.id}" data-day="${x.from}" aria-label="Let go: ${esc(x.t)}">${ic('x')}</button></div></li>`).join('')}</ul>`:`<div class="empty">Nothing waiting here.</div>`}
    ${addForm('addLater','Add something for later','addTask','data-day=""')}
    ${gs.length?`<h2 style="margin:28px 0 10px">Open goals</h2><ul class="list">${gs.map(g=>`<li><div class="row"><button class="tx" dir="auto" data-a="editGoal" data-id="${g.id}"><b>${esc(g.title)}</b></button><button class="btn alt sm" data-a="renewGoal" data-id="${g.id}">This ${g.scope}</button><button class="mini" data-a="dropGoal" data-id="${g.id}" aria-label="Let go: ${esc(g.title)}">${ic('x')}</button></div></li>`).join('')}</ul>`:''}`;
  }
  if(sc==='day'){
    const strip=[...Array(21)].map((_,i)=>{const k=plus(t,i),d=dayDoc(k);return `<button class="chip day" id="dy_${k}" aria-pressed="${k===at}" data-a="at" data-v="${k}" aria-label="${say(k,{weekday:'long',day:'numeric',month:'long'})}"><small>${DOW[date(k).getDay()]}</small><b>${date(k).getDate()}</b><i class="${d.tasks.length||d.focus?'has':''}"></i></button>`}).join('');
    const hs=live().filter(h=>due(h,at));
    return `${seg}<div class="scroll" id="strip" style="margin-bottom:22px">${strip}</div><div class="cols">${sec(pname('day',at),'',focusBox(at))}${sec('Tasks','',tasksBlock(at,'addPlan'))}${at!==t&&hs.length?sec('Habits that day','',`<p class="note" dir="auto">${esc(hs.map(h=>h.name).join(', '))}</p>`):''}</div>`;
  }
  const chips=[...Array({week:5,month:12,year:3}[sc])].map((_,i)=>{const k=shift(sc,base,i);return `<button class="chip" id="pr_${k}" aria-pressed="${k===at}" data-a="at" data-v="${k}">${pname(sc,k)}</button>`}).join('');
  const gs=goalsIn(sc,at);
  return `${seg}<div class="scroll" id="strip" style="margin-bottom:22px">${chips}</div>${sec(sc==='week'?pname(sc,at):pname(sc,at)+' goals',gs.length?`<span>${gs.filter(g=>g.done).length} of ${gs.length}</span>`:'',`${gs.map(goalCard).join('')||`<div class="empty">No goals set here yet. One to three is plenty.</div>`}<button class="btn" style="margin-top:12px" data-a="newGoal" data-scope="${sc}" data-at="${at}">${ic('plus')}New goal</button>`)}`;
},
habits(){
  const hs=live(),off=habits().filter(h=>h.off),t=today(),mo=t.slice(0,7),ds=all('d_').map(([k])=>k.slice(2)),c=cfg();
  const when=h=>paused(h,t)?(h.pause>='9'?'Paused':`Paused until ${say(plus(h.pause,1),{weekday:'short',day:'numeric',month:'short'})}`):h.perWeek?`${h.perWeek} times a week`:h.days?h.days.slice().sort((a,b)=>(a-c.weekStart+7)%7-(b-c.weekStart+7)%7).map(d=>DOW[d]).join(', '):'Every day';
  const row=(h,i)=>{const n=ds.filter(k=>isDone(h,k)),m=n.filter(k=>k.startsWith(mo)).length,r=runText(streak(h));
    return `<li><div class="row"><span class="ic">${ic(h.icon)}</span><button class="tx" data-a="editHabit" data-id="${h.id}" dir="auto"><b>${esc(h.name)}</b><small>${esc([when(h),h.time].filter(Boolean).join(' · '))}${n.length?`<br>Done ${m} ${m===1?'time':'times'} this month, ${n.length} in all${r?`. ${r}`:''}`:''}</small></button><button class="mini" data-a="up" data-n="${i}" ${i?'':'disabled'} aria-label="Move ${esc(h.name)} up">${ic('chevron-up')}</button></div>${c.history?`<div class="grid28" style="margin-left:14px" aria-hidden="true">${[...Array(28)].map((_,j)=>`<i class="${isDone(h,plus(t,j-27))?'y':''}"></i>`).join('')}</div>`:''}</li>`};
  const rem=[hs.some(h=>h.time)&&`<button class="btn alt" data-a="ics">${ic('bell')}Habit times</button>`,c.pray&&`<button class="btn alt" data-a="prayIcs">${ic('moon-star')}Prayer times, next 30 days</button>`].filter(Boolean);
  return `<div class="chips" style="margin-bottom:18px"><button class="btn" data-a="newHabit">${ic('plus')}New habit</button><button class="btn alt" data-a="packs">Habit packs</button></div>
  ${hs.length?`<ul class="list">${hs.map(row).join('')}</ul>`:`<div class="empty">No habits yet. A pack gives you a quick start, or make your own.</div>`}
  ${rem.length?`<section style="margin-top:26px"><h2>Reminders on your phone</h2><p class="note" style="margin:6px 0 12px">Save a calendar file, then open it. Your phone calendar will alert you, even with Ascend closed.</p><div class="chips">${rem.join('')}</div></section>`:hs.length?`<p class="note" style="margin-top:16px">Give a habit a time and you can send it to your phone calendar as a reminder.</p>`:''}
  ${off.length?`<section style="margin-top:26px"><h2 style="margin-bottom:10px">Removed habits</h2><ul class="list">${off.map(h=>`<li><div class="row"><span class="tx" dir="auto"><b>${esc(h.name)}</b></span><button class="btn alt sm" data-a="restore" data-id="${h.id}">Bring back</button></div></li>`).join('')}</ul></section>`:''}`;
},
journal(){
  const sc=ui.jscope,t=today(),k=rkey(sc,t),r=get(k)||{},ps=cfg().prompts[sc];
  const ans=q=>r.qa?.find(x=>x.q===q)?.a||'';
  return `<div class="seg" role="tablist">${[['day','Today'],['week','Week'],['month','Month'],['year','Year']].map(([x,n])=>`<button role="tab" id="js_${x}" aria-selected="${sc===x}" data-a="jscope" data-v="${x}">${n}</button>`).join('')}</div>
  <div class="cols"><section>${sc==='day'?`<h2 style="margin-bottom:10px">How was today?</h2>${moodRow(r.mood,t)}<div style="height:20px"></div>`:recap(sc)}
  ${ps.map((q,i)=>`<label class="f"><span dir="auto">${esc(q)}</span><textarea id="qa_${sc}_${i}" data-i="qa" data-k="${k}" data-q="${esc(q)}" dir="auto">${esc(ans(q))}</textarea></label>`).join('')}
  <label class="f"><span>Anything else</span><textarea id="jt_${sc}" data-i="jtext" data-k="${k}" style="min-height:150px" dir="auto">${esc(r.text||'')}</textarea></label>
  <button class="link" data-a="prompts">Change these questions</button></section>
  <section><h2 style="margin-bottom:10px">Earlier entries</h2>${lookBack()}<label class="sr" for="jq">Search entries</label><input id="jq" type="search" data-i="jq" placeholder="Search your journal" value="${esc(ui.q)}" autocomplete="off"><div id="jlist" style="margin-top:12px">${jlist()}</div></section></div>`;
},
you(){
  return `<div class="seg" role="tablist">${[['progress','Progress'],['settings','Settings']].map(([x,n])=>`<button role="tab" id="ys_${x}" aria-selected="${ui.you===x}" data-a="youSeg" data-v="${x}">${n}</button>`).join('')}</div>${ui.you==='settings'?settingsView():progressView()}`;
}};

/* ---------- progress: the climb, and what the days so far say ---------- */
function progressView(){
  const m=climb(),lap=Math.floor(m.m/8849),rest=m.m-lap*8849,next=PEAKS.find(p=>p[1]>rest)||PEAKS.at(-1),past=lap?`Everest climbed ${lap===1?'once':lap+' times'}. `:PEAKS.filter(p=>p[1]<=m.m).at(-1)?`You have passed ${PEAKS.filter(p=>p[1]<=m.m).at(-1)[0]}. `:'';
  return `<div class="cols"><section class="peak"><p class="big">${fmt(m.m)} m</p><p class="note">climbed so far. ${past}Next is ${next[0]}, ${fmt(next[1])} m.</p><div class="bar"><i style="width:${Math.max(2,rest/next[1]*100)}%"></i></div><p class="note">Every habit and task is worth 10 m, every minute of focus 1 m. A day off never takes any away.</p>
  <div class="stats${m.mins?' four':''}"><div><b>${fmt(m.ticks)}</b><span>habits and tasks</span></div><div><b>${fmt(m.days)}</b><span>${m.days===1?'day':'days'} on the trail</span></div><div><b>${fmt(m.goals)}</b><span>${m.goals===1?'goal':'goals'} reached</span></div>${m.mins?`<div><b>${hours(m.mins)}</b><span>of focus</span></div>`:''}</div></section>
  ${weekTiles()}${calSec()}${habitSec()}${rhythmSec()}${moodSec()}</div>`;
}
function weekTiles(){
  const t=today(),a=span(plus(t,-6),t),b=span(plus(t,-13),plus(t,-7));
  if(!a.tot&&!a.mins&&a.mood==null)return '';
  const pa=a.tot?Math.round(a.dn/a.tot*100):null,pb=b.tot?Math.round(b.dn/b.tot*100):null;
  const vs=pa==null||pb==null?'':pa>pb?`Up from ${pb}%`:pa<pb?`Down from ${pb}%`:'Same as the week before';
  return sec('Last 7 days','',`<div class="tiles"><div><b>${pa==null?'–':pa+'%'}</b><span>done</span>${vs?`<small>${vs}</small>`:''}</div><div><b>${hours(a.mins)}</b><span>focus</span>${a.sess?`<small>${a.sess} ${a.sess===1?'session':'sessions'}</small>`:''}</div><div><b>${a.mood==null?'–':moodName(a.mood)}</b><span>mood</span><small>${a.nm?`${a.nm} ${a.nm===1?'day':'days'} logged`:'Log it on Today'}</small></div></div>`);
}
const LEVEL=r=>r==null?'':r>=1?'l4':r>2/3?'l3':r>1/3?'l2':r>0?'l1':'l0';
function calSec(){
  const t=today(),tm=t.slice(0,7),mo=ui.cal&&ui.cal<tm?ui.cal:tm,first=mo+'-01',ws=cfg().weekStart,lead=(date(first).getDay()-ws+7)%7,n=new Date(+mo.slice(0,4),+mo.slice(5,7),0).getDate();
  const cells=[...Array(7)].map((_,i)=>`<span class="dw" aria-hidden="true">${DOW[(i+ws)%7].slice(0,2)}</span>`);
  for(let i=0;i<lead;i++)cells.push('<span aria-hidden="true"></span>');
  for(let d=1;d<=n;d++){const k=`${mo}-${pad(d)}`;
    if(k>t){cells.push(`<span class="fut" aria-hidden="true">${d}</span>`);continue}
    const s=score(k),l=`${say(k,{weekday:'long',day:'numeric',month:'long'})}: ${s.total?`${s.done} of ${s.total} done`:'nothing planned'}`;
    cells.push(`<button class="${LEVEL(s.total?s.done/s.total:null)}${k===t?' now':''}" data-a="day" data-day="${k}" aria-label="${l}" title="${l}">${d}</button>`)}
  const prev=shift('month',first,-1).slice(0,7),next=shift('month',first,1).slice(0,7);
  const nav=`<div class="calnav"><button class="mini" data-a="cal" data-v="${prev}" aria-label="Previous month">${ic('chevron-left')}</button><button class="mini" data-a="cal" data-v="${next}" ${next<=tm?'':'disabled'} aria-label="Next month">${ic('chevron-right')}</button></div>`;
  return sec(say(first,{month:'long',...(mo.slice(0,4)!==t.slice(0,4)&&{year:'numeric'})}),nav,`<div class="cal">${cells.join('')}</div><div class="legend" aria-hidden="true">Less<i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>More</div><p class="note">How much of each day's plan got done. Tap a day to look back or to tick what you forgot.</p>`);
}
function habitSec(){
  const rows=live().map(h=>({h,r:rate(h),s:streak(h)})).filter(x=>x.r.n>0);
  if(!rows.length)return '';
  return sec('Habits, last 30 days','',`<ul class="list">${rows.map(({h,r,s})=>{const p=Math.round(r.d/r.n*100);return `<li><div class="row meter"><span class="ic">${ic(h.icon)}</span><span class="tx" dir="auto"><b>${esc(h.name)}</b><small>${r.d} of ${r.n} ${r.u}${s.n>=2?' · '+runText(s):''}</small><span class="bar" aria-hidden="true"><i style="width:${p}%"></i></span></span><b class="pc">${p}%</b></div></li>`}).join('')}</ul>`);
}
function rhythmSec(){
  const t=today(),sum=Array(7).fill(0),n=Array(7).fill(0);let days=0;
  for(let i=84;i>=1;i--){const k=plus(t,-i),s=score(k);if(!s.total)continue;const g=date(k).getDay();sum[g]+=s.done/s.total;n[g]++;days++}
  if(days<10)return '';
  const ws=cfg().weekStart,order=[...Array(7)].map((_,i)=>(i+ws)%7),avg=g=>n[g]?sum[g]/n[g]:null,FULL=['Sundays','Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays'];
  let best=null;for(const g of order)if(n[g]>=2&&(best==null||avg(g)>avg(best)))best=g;
  const def=best==null?'':`You get the most done on ${FULL[best]}, ${Math.round(avg(best)*100)}% on average.`;
  return sec('Your week','',`<div class="chart" data-tips><div class="wk">${order.map(g=>{const v=avg(g),p=v==null?0:Math.round(v*100),l=`${FULL[g]}: ${v==null?'no days yet':p+'% done on average'}`;return `<button data-tip="${l}" aria-label="${l}"><i class="${g===best?'hi':''}" style="height:${Math.max(p,2)}%"></i></button>`}).join('')}</div><div class="axis" aria-hidden="true">${order.map(g=>`<span>${DOW[g]}</span>`).join('')}</div><p class="note tipline" data-def="${esc(def)}">${esc(def)}</p></div>`);
}
function moodSec(){
  const t=today(),ds=[...Array(30)].map((_,i)=>plus(t,i-29)),ms=ds.map(k=>get('r_day_'+k)?.mood??null),got=ms.filter(x=>x!=null);
  if(got.length<3)return sec('Mood','',`<div class="empty">Tap how your day was on Today. After a few days your mood shows up here, with the habits that go with your better days.</div>`);
  const avg=got.reduce((a,b)=>a+b,0)/got.length,def=`Mostly ${moodName(avg).toLowerCase()} over the last 30 days, with ${got.length} days logged.`;
  return sec('Mood, last 30 days','',`<div class="chart" data-tips><div class="mood"><div class="scale" aria-hidden="true"><span>Great</span><span>Rough</span></div><div class="mc">${ds.map((k,i)=>{const v=ms[i],l=`${say(k,{weekday:'short',day:'numeric',month:'short'})}: ${v==null?'no mood logged':MOODS[v][0]}`;return `<button data-tip="${l}" aria-label="${l}"><i style="height:${v==null?0:(v+1)*20}%"></i></button>`}).join('')}</div></div><div class="axis2" aria-hidden="true"><span>${say(ds[0],{day:'numeric',month:'short'})}</span><span>Today</span></div><p class="note tipline" data-def="${esc(def)}">${esc(def)}</p></div>${moodLifts()}`);
}
/* compares the mood on days a habit was done with days it was planned but not done */
function moodLifts(){
  const days=all('r_day_').map(([k,r])=>[k.slice(6),r.mood]).filter(([,m])=>m!=null);
  if(days.length<8)return '';
  const out=[];
  const test=(name,icon,on,from)=>{let a=0,na=0,b=0,nb=0;for(const [k,m] of days){if(k<from)continue;const x=on(k);if(x==null)continue;if(x){a+=m;na++}else{b+=m;nb++}}
    if(na>=4&&nb>=4&&a/na-b/nb>=.4)out.push({name,icon,x:a/na,y:b/nb,n:na+nb,d:a/na-b/nb})};
  for(const h of live())test(h.name,h.icon,k=>due(h,k)||isDone(h,k)?isDone(h,k):null,sinceOf(h));
  const fs=all('d_').filter(([,d])=>d.mins>0).map(([k])=>k.slice(2)).sort()[0];
  if(fs)test('Focus for 20 minutes or more','timer',k=>(dayDoc(k).mins||0)>=20,fs);
  if(!out.length)return `<p class="note" style="margin-top:14px">No habit stands out for your better days yet. Keep logging your mood and this fills in.</p>`;
  out.sort((p,q)=>q.d-p.d);
  return `<h3 style="margin:24px 0 10px">What goes with your better days</h3><ul class="list">${out.slice(0,3).map(o=>{const x=moodName(o.x).toLowerCase(),y=moodName(o.y).toLowerCase();return `<li><div class="row"><span class="ic">${ic(o.icon)}</span><span class="tx" dir="auto"><b>${esc(o.name)}</b><small>${x===y?`A little better on days you do it, around ${x}.`:`Mostly ${x} on days you do it, ${y} on other days.`} ${o.n} days compared.</small></span></div></li>`}).join('')}</ul><p class="note" style="margin-top:8px">This shows what goes together, not what causes what.</p>`;
}
function settingsView(){
  const c=cfg(),order=[...c.order,...Object.keys(SECT).filter(x=>!c.order.includes(x))];
  const pr=c.pray||habits().some(h=>h.group==='prayer');
  const ago=ts=>{const d=Math.floor((Date.now()-ts)/864e5);return d<1?'today':d===1?'yesterday':`${d} days ago`};
  return `<div class="cols">${sec('Look','',`<div class="looks">${SCENES.map(([x,n])=>`<button id="sn_${x}" aria-pressed="${c.scene===x}" data-a="scene" data-v="${x}"><i data-swatch="${x}"></i>${n}</button>`).join('')}</div><div class="seg" style="margin:16px 0 0">${[['auto','Automatic'],['light','Light'],['dark','Dark']].map(([x,n])=>`<button id="lk_${x}" aria-selected="${c.look===x}" role="tab" data-a="look" data-v="${x}">${n}</button>`).join('')}</div>`)}
  ${sec('Today screen','',`<ul class="list">${order.map((x,i)=>`<li><div class="row"><label class="tx" for="sh_${x}"><b>${SECT[x]}</b></label><button class="mini" id="mv_${x}" data-a="secUp" data-n="${i}" ${i?'':'disabled'} aria-label="Move ${SECT[x]} up">${ic('chevron-up')}</button><span class="switch"><input type="checkbox" id="sh_${x}" data-c="sect" data-v="${x}" ${c.hide.includes(x)?'':'checked'}><i></i></span></div></li>`).join('')}</ul>`)}
  ${sec('Preferences','',`<label class="f"><span>Your name</span><input id="nm" data-i="name" value="${esc(c.name)}" maxlength="40" autocomplete="off" dir="auto"></label>
  <div class="two"><label class="f"><span>Week starts</span><select id="ws" data-c="weekStart">${[[1,'Monday'],[0,'Sunday'],[6,'Saturday']].map(([v,n])=>`<option value="${v}" ${c.weekStart===v?'selected':''}>${n}</option>`).join('')}</select></label><label class="f"><span>Day ends at</span><select id="de" data-c="dayEnd">${[0,1,2,3,4].map(v=>`<option value="${v}" ${c.dayEnd===v?'selected':''}>${v?v+':00 am':'Midnight'}</option>`).join('')}</select></label></div>
  <ul class="list">${swRow('hist',c.history,'Show habit history','The last four weeks, blank days included','history')}${'wakeLock' in navigator?swRow('wk',c.wake,'Keep the screen on while focusing','So the timer chime plays on time','wake'):''}</ul>
  <p class="note kbd" style="margin-top:12px">On a keyboard: 1 to 5 switch tabs, N adds a task, F opens the focus timer.</p>`)}
  ${pr?sec('Prayer times','',c.pray?`<ul class="list"><li><div class="row"><span class="ic">${ic('map-pin')}</span><span class="tx"><b dir="auto">${esc(c.pray.place||coordText(c.pray))}</b><small>${esc(METHODS[c.pray.method]?.n||'')}${c.pray.asr===2?' · Hanafi Asr':''}</small></span><button class="btn alt sm" data-a="pray">Change</button></div></li></ul>`:`<p class="note" style="margin-bottom:12px">See the time of each prayer on Today, worked out on your phone without internet.</p><button class="btn alt" data-a="pray">${ic('clock')}Set up prayer times</button>`):''}
  ${sec('Your data','',`<p class="note" style="margin-bottom:8px">${cloud?'Your plan is saved to your private space in this page. Other people who open it see only their own.':'Your plan stays in this browser on this device. It is never sent anywhere, so save a backup now and then.'}</p><p class="note" style="margin-bottom:12px">${c.lastBackup?`Last backup saved ${ago(c.lastBackup)}.`:'No backup saved yet.'}</p><div class="chips"><button class="btn alt" data-a="backup">${ic('download')}Save a backup</button><button class="btn alt" data-a="pickFile">${ic('upload')}Restore a backup</button><button class="btn alt" data-a="journalMd">${ic('file-text')}Journal as text</button><input type="file" id="file" accept=".json,application/json" hidden></div><button class="btn bad" style="padding-inline:0" data-a="wipe">Delete everything</button>`)}</div>
  <p class="note">Ascend ${VERSION}</p>`;
}
function moodRow(m,k){return `<div class="moods" role="group" aria-label="Mood">${MOODS.map(([n,i],x)=>`<button id="md_${x}" aria-pressed="${m===x}" data-a="mood" data-n="${x}">${ic(i)}${n}</button>`).join('')}</div>`}
/* the week, month or year so far, above its journal questions */
function recap(sc){
  const t=today(),a=startOf(sc,t),s=span(a,t);
  const top=live().map(h=>{let n=0;for(let k=a;k<=t;k=plus(k,1))if(isDone(h,k))n++;return {h,n}}).filter(x=>x.n).sort((x,y)=>y.n-x.n)[0];
  const line=[s.tasks?`${s.tasks} ${s.tasks===1?'task':'tasks'} done`:'',top?`${top.h.name} kept most, ${top.n} ${top.n===1?'time':'times'}`:''].filter(Boolean).join('. ');
  return `<h2 style="margin-bottom:10px">${{week:'This week so far',month:'This month so far',year:'This year so far'}[sc]}</h2><div class="tiles"><div><b>${s.tot?Math.round(s.dn/s.tot*100)+'%':'–'}</b><span>done</span></div><div><b>${hours(s.mins)}</b><span>focus</span></div><div><b>${s.mood==null?'–':moodName(s.mood)}</b><span>mood</span></div></div><p class="note" dir="auto" style="margin:10px 0 24px">${esc(line?line+'.':'Nothing ticked off yet. There is still time.')}</p>`;
}
const entryTitle=e=>e.sc==='day'?say(e.s,{weekday:'short',day:'numeric',month:'long',year:'numeric'}):e.sc==='week'?'Week of '+say(e.s,{day:'numeric',month:'long',year:'numeric'}):e.sc==='month'?say(e.s,{month:'long',year:'numeric'}):e.s.slice(0,4);
const entryHtml=(e,label)=>`<article class="entry${label?' back':''}"><h3>${label?`${label}<span>${say(e.s,{weekday:'short',day:'numeric',month:'short'})}</span>`:`${entryTitle(e)}${e.r.mood!=null?`<span>${MOODS[e.r.mood]?.[0]||''}</span>`:''}`}</h3>${(e.r.qa||[]).filter(x=>x.a?.trim()).map(x=>`<p dir="auto"><b>${esc(x.q)}</b>${esc(x.a)}</p>`).join('')}${e.r.text?`<p dir="auto">${esc(e.r.text)}</p>`:''}</article>`;
/* what you wrote a month and a year ago today */
function lookBack(){
  const t=today();
  return [['A month ago',shift('month',t,-1)],['A year ago',shift('year',t,-1)]].map(([n,k])=>{const r=get('r_day_'+k);return r&&(r.text?.trim()||r.qa?.some(x=>x.a?.trim()))?entryHtml({sc:'day',s:k,r},n):''}).join('');
}
function jlist(){
  const t=today(),q=ui.q.trim().toLowerCase();
  const es=all('r_').map(([k,r])=>{const [,sc,s]=k.split('_');return {k,sc,s,r}}).filter(e=>hasText(e.r)&&startOf(e.sc,e.s)!==startOf(e.sc,t)&&(!q||[e.r.text,...(e.r.qa||[]).map(x=>x.a)].join(' ').toLowerCase().includes(q))).sort((a,b)=>b.s.localeCompare(a.s));
  if(!es.length)return `<p class="note">${q?'No entry matches that.':'What you write today will be here tomorrow.'}</p>`;
  return es.slice(0,60).map(e=>entryHtml(e)).join('')+(es.length>60?'<p class="note">Showing the latest 60. Search to find older ones.</p>':'');
}

let queued=0;
const busy=()=>sheet.open||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');
function later(){clearTimeout(queued);queued=setTimeout(()=>busy()?later():render(),250)}
function render(){
  if(!booted)return;
  if(!get('settings'))return welcome();
  shownDay=today();
  const f=document.activeElement?.id,sx=$('#strip')?.scrollLeft;
  $('#tabs').hidden=false;
  $('#tabs').innerHTML=TABS.map(([x,n,i])=>`<button id="tab_${x}" data-a="go" data-to="${x}" ${x===tab?'aria-current="page"':''}>${ic(i)}${n}</button>`).join('');
  head();view.innerHTML=V[tab]();
  if(tab==='you'&&ui.you==='settings')paintSwatches();
  if(sx&&$('#strip'))$('#strip').scrollLeft=sx;
  if(f&&!sheet.open)document.getElementById(f)?.focus({preventScroll:true});
  pill();
}
/* each swatch shows its own scene's colours */
function paintSwatches(){const r=document.documentElement,now=r.dataset.scene,cs=getComputedStyle(r);for(const el of document.querySelectorAll('[data-swatch]')){r.dataset.scene=el.dataset.swatch;for(const v of ['--sky1','--sky2','--lit'])el.style.setProperty(v,cs.getPropertyValue(v))}r.dataset.scene=now}
function go(x){flush();if(!TABS.some(t=>t[0]===x))x='today';tab=x;try{if(location.hash.slice(1)!==x)history.pushState(null,'','#'+x)}catch{}render();scrollTo(0,0)}
let toastT;
function toast(msg,undo){const t=$('#toast');t.innerHTML=`<span></span>${undo?'<button>Undo</button>':''}`;t.firstChild.textContent=msg;t.hidden=false;if(undo)t.lastChild.onclick=()=>{undo();t.hidden=true;render()};clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,undo?6000:3500)}
/* the chart readout follows the finger, the mouse or the keyboard */
function tipShow(b){const w=b.closest('[data-tips]'),l=w?.querySelector('.tipline');if(!l)return;l.textContent=b.dataset.tip;for(const x of w.querySelectorAll('[data-tip]'))x.classList.toggle('on',x===b)}
function tipReset(w){const l=w.querySelector('.tipline');if(l)l.textContent=l.dataset.def||'';for(const x of w.querySelectorAll('.on'))x.classList.remove('on')}
document.addEventListener('pointerover',e=>{const b=e.target.closest?.('[data-tip]');if(b)tipShow(b)});
document.addEventListener('focusin',e=>{const b=e.target.closest?.('[data-tip]');if(b)tipShow(b)});
for(const ev of ['pointerout','focusout'])document.addEventListener(ev,e=>{const w=e.target.closest?.('[data-tips]');if(w&&!w.contains(e.relatedTarget))tipReset(w)});

/* ---------- first run ---------- */
function welcome(){
  const w=ui.wel||={step:0,name:'',packs:new Set(['basics']),h:null};
  $('#tabs').hidden=true;$('#scene').className='full';$('#title').textContent='Ascend';$('#sub').textContent='One step at a time';scene([.06,.4,.75][w.step]);
  const H=[()=>`<h2>Plan your days. Keep your habits. See how far you have come.</h2><p class="note">It takes about a minute to set up, and you can change everything later.</p><form data-f="welName"><label class="f"><span>What should we call you?</span><input id="wn" name="t" value="${esc(w.name)}" maxlength="40" autocomplete="off" placeholder="Optional" dir="auto"></label><button class="btn" style="width:100%">Start</button></form><p style="text-align:center;margin-top:8px"><button class="link" data-a="pickFile">Restore a backup</button><input type="file" id="file" accept=".json,application/json" hidden></p>`,
  ()=>`<h2>What do you want to work on?</h2><p class="note">Choose any packs that fit you. Each one suggests a few habits.</p>${[0,1].map(f=>`${f?'<h3 style="margin-bottom:10px">Faith, only if you want it</h3>':''}<div class="packs">${PACKS.filter(p=>!!p.faith===!!f).map(p=>`<label class="pack">${ic(p.icon)}<span class="tx"><b>${p.name}</b><small>${p.about}</small></span><span class="switch"><input type="checkbox" id="wp_${p.id}" data-c="welPack" data-v="${p.id}" ${w.packs.has(p.id)?'checked':''}><i></i></span></label>`).join('')}</div>`).join('')}<div class="acts"><button class="btn alt" data-a="wel" data-n="0">Back</button><button class="btn" data-a="wel" data-n="2">Next</button></div>`,
  ()=>{const ps=PACKS.filter(p=>w.packs.has(p.id));return `<h2>Pick your first habits</h2><p class="note">Fewer is easier to keep. You can add more any day.</p>${ps.map(p=>`<section style="margin-bottom:20px"><h3 style="margin-bottom:8px">${p.name}</h3><ul class="list">${p.h.map(h=>`<li><div class="row"><span class="ic">${ic(h.icon)}</span><label class="tx" for="wh_${h.id}"><b>${h.name}</b>${h.target||h.perWeek?`<small>${h.perWeek?h.perWeek+' a week':h.target+' '+h.unit}</small>`:''}</label><span class="switch"><input type="checkbox" id="wh_${h.id}" data-c="welHabit" data-v="${h.id}" ${w.h.has(h.id)?'checked':''}><i></i></span></div></li>`).join('')}</ul></section>`).join('')||'<div class="empty">No packs chosen. You can make your own habits once you are in.</div><br>'}<div class="acts"><button class="btn alt" data-a="wel" data-n="1">Back</button><button class="btn" data-a="welDone">Open my plan</button></div>`}];
  view.innerHTML=`<div class="wel">${H[w.step]()}</div>`;
}
const fromTpl=(t,p,order)=>({name:t.name,icon:t.icon,tpl:t.id,pack:p.id,order,since:today(),...(t.target&&{target:t.target,unit:t.unit,step:t.step||1}),...(t.perWeek&&{perWeek:t.perWeek}),...(t.time&&{time:t.time}),...(t.group&&{group:t.group})});
const nextOrder=()=>Math.max(0,...habits().map(h=>h.order||0))+1;

/* ---------- sheets ---------- */
/* a sheet can give a way to draw itself again, so ticks made inside it show at once */
let draft=null,sheetKey='',redraw=null;
function open(title,body,fn=null,k=''){
  const same=sheet.open&&!!k&&k===sheetKey,st=sheet.scrollTop,f=same?document.activeElement?.id:'';
  sheet.innerHTML=`<div class="in"><header><h2 id="sheetTitle">${title}</h2><button class="mini" data-a="close" aria-label="Close">${ic('x')}</button></header>${body}</div>`;
  sheetKey=k;redraw=fn;
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=same?st:0;
  if(f)document.getElementById(f)?.focus({preventScroll:true});
  pill();
}
const close=()=>{if(sheet.open)sheet.close()};
sheet.addEventListener('close',()=>{if(sheetKey==='timer'&&!timer)lastDone=null;if(sheetKey==='qibla')stopOri();draft=null;sheetKey='';redraw=null;render()});
sheet.addEventListener('click',e=>{if(e.target===sheet)close()});
function habitSheet(id){
  const h=id?{...habits().find(x=>x.id===id)}:{name:'',icon:'star',target:1,unit:'',step:1};
  draft={id,icon:h.icon,mode:h.perWeek?'week':h.days?'days':'all',days:new Set(h.days||[1,2,3,4,5])};
  const t=today(),isPaused=paused(h,t);
  open(id?'Edit habit':'New habit',`<form data-f="habit" style="padding:0"><label class="f"><span>Name</span><input id="hn" name="name" required maxlength="60" value="${esc(h.name)}" autocomplete="off" dir="auto"></label>
  <fieldset class="f"><legend>How often</legend><div class="chips">${[['all','Every day'],['days','Certain days'],['week','Times a week']].map(([x,n])=>`<button type="button" class="chip" data-a="mode" data-v="${x}" aria-pressed="${draft.mode===x}">${n}</button>`).join('')}</div>
  <div class="dow" id="dow" style="margin-top:10px" ${draft.mode==='days'?'':'hidden'}>${[...Array(7)].map((_,i)=>(i+cfg().weekStart)%7).map(d=>`<button type="button" data-a="dow" data-n="${d}" aria-pressed="${draft.days.has(d)}">${DOW[d]}</button>`).join('')}</div>
  <label id="pw" style="display:block;margin-top:10px" ${draft.mode==='week'?'':'hidden'}><span class="sr">Times a week</span><select name="perWeek">${[1,2,3,4,5,6].map(n=>`<option ${n===(h.perWeek||3)?'selected':''}>${n}</option>`).join('')}</select></label></fieldset>
  <div class="two"><label class="f"><span>Daily amount</span><input id="ht" name="target" type="number" inputmode="decimal" min="1" step="any" value="${h.target||1}"></label><label class="f"><span>Counted in</span><input name="unit" maxlength="16" value="${esc(h.unit||'')}" placeholder="pages, min…" autocomplete="off" dir="auto"></label></div>
  <div class="two"><label class="f"><span>Each tap adds</span><input name="step" type="number" inputmode="decimal" min="0" step="any" value="${h.step||1}"></label><label class="f"><span>Time of day</span><input name="time" type="time" value="${esc(h.time||'')}"></label></div>
  <fieldset class="f"><legend>Icon</legend><div class="icons">${HICONS.map(i=>`<button type="button" data-a="icon" data-v="${i}" aria-label="${i.replace(/-/g,' ')}" aria-pressed="${i===draft.icon}">${ic(i)}</button>`).join('')}</div></fieldset>
  ${id?`<label class="f"><span>Take a break</span><select name="pause"><option value="">No break</option>${isPaused?`<option value="keep" selected>${h.pause>='9'?'Paused until I return':'Paused for now'}</option>`:''}<option value="0">Today only</option><option value="2">3 days</option><option value="6">A week</option><option value="x">Until I return</option></select></label>`:''}
  <div class="acts">${id?`<button type="button" class="btn bad" data-a="offHabit" data-id="${id}">Remove</button>`:''}<button class="btn">Save habit</button></div></form>`);
}
function packSheet(){
  const on=new Set(live().map(h=>h.tpl));
  open('Habit packs',PACKS.map(p=>`<section style="margin-bottom:20px"><h3 style="margin-bottom:8px">${p.name}</h3><ul class="list">${p.h.map(h=>`<li><div class="row"><span class="ic">${ic(h.icon)}</span><label class="tx" for="pk_${h.id}"><b>${h.name}</b></label><span class="switch"><input type="checkbox" id="pk_${h.id}" data-c="tpl" data-v="${h.id}" data-p="${p.id}" ${on.has(h.id)?'checked':''}><i></i></span></div></li>`).join('')}</ul></section>`).join('')+`<button class="btn" style="width:100%" data-a="close">Done</button>`);
}
function taskSheet(id,from){
  const x=(from?dayDoc(from).tasks:loose()).find(t=>t.id===id);if(!x)return;
  const t=today();
  open('Edit task',`<form data-f="task" data-id="${id}" data-day="${from}" style="padding:0"><label class="f"><span>Task</span><input id="tn" name="t" required maxlength="200" value="${esc(x.t)}" autocomplete="off" dir="auto"></label><label class="f"><span>Day (empty keeps it in Later)</span><input id="td" name="day" type="date" min="${t}" value="${from>=t?from:''}"></label><div class="acts"><button type="button" class="btn bad" data-a="dropTask" data-id="${id}" data-day="${from}">Delete</button><button class="btn">Save task</button></div></form>`);
}
function goalSheet(id,scope,at){
  const g=id?goals().find(x=>x.id===id):{title:'',scope,start:at||startOf(scope,today()),steps:[]};if(!g)return;
  const big={week:['month','year'],month:['year'],year:[]}[g.scope],t=today(),ps=goals().filter(x=>big.includes(x.scope)&&(!x.done||x.id===g.parent)&&startOf(x.scope,x.start)>=startOf(x.scope,t)||x.id===g.parent);
  draft={id,scope:g.scope,start:g.start,steps:(g.steps||[]).map(s=>({...s}))};
  open(id?'Edit goal':`New goal for ${g.scope==='week'?pname('week',startOf('week',g.start)).toLowerCase():pname(g.scope,startOf(g.scope,g.start))}`,`<form data-f="goal" style="padding:0"><label class="f"><span>Goal</span><input id="gn" name="title" required maxlength="120" value="${esc(g.title)}" autocomplete="off" dir="auto"></label>
  <fieldset class="f"><legend>Steps</legend><ul class="steps" id="steps"></ul><button type="button" class="link" data-a="addStep">${ic('plus')}Add a step</button></fieldset>
  <fieldset class="f"><legend>Or count towards a number</legend><div class="two"><input name="target" type="number" inputmode="decimal" min="0" step="any" aria-label="Number to reach" placeholder="e.g. 12" value="${g.target||''}"><input name="unit" maxlength="16" aria-label="Counted in" placeholder="books, km…" value="${esc(g.unit||'')}" dir="auto"></div></fieldset>
  ${ps.length?`<label class="f"><span>Part of a bigger goal</span><select name="parent"><option value="">No</option>${ps.map(p=>`<option value="${p.id}" ${p.id===g.parent?'selected':''}>${esc(p.title)}</option>`).join('')}</select></label>`:''}
  <div class="acts">${id?`<button type="button" class="btn bad" data-a="dropGoal" data-id="${id}">Delete</button>`:''}<button class="btn">Save goal</button></div></form>`);drawSteps();
}
function drawSteps(){$('#steps').innerHTML=draft.steps.map((s,i)=>`<li><input id="st_${i}" data-i="stepText" data-n="${i}" value="${esc(s.t)}" maxlength="120" aria-label="Step ${i+1}" autocomplete="off" dir="auto"><button type="button" class="mini" data-a="cutStep" data-n="${i}" aria-label="Remove step ${i+1}">${ic('x')}</button></li>`).join('')}
function confirmSheet(title,text,label,fn){open(title,`<p class="note" style="margin-bottom:16px">${text}</p><div class="acts"><button class="btn alt" data-a="close">Keep it</button><button class="btn" data-a="yes">${label}</button></div>`);draft={yes:fn}}
/* the focus timer: choose, run, then rest */
function timerSheet(){
  const c=cfg(),hs=live().filter(h=>h.group!=='prayer');
  if(timer){
    const r=timer.kind==='rest',h=hs.find(x=>x.id===timer.hid),what=r?'Rest your eyes, stretch, have some water':h?h.name:dayDoc(today()).focus||'Focus';
    open(r?'Break':'Focus',`<div class="ring" role="timer" aria-label="Time left"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="tr" cx="60" cy="60" r="54"/><circle class="pg${r?' rest':''}" id="tm_pg" cx="60" cy="60" r="54" stroke-dasharray="${CIRC.toFixed(1)}" stroke-dashoffset="0"/></svg><div><b id="tm_t">${clock(remain())}</b><span dir="auto">${timer.end?esc(what):'Paused'}</span></div></div>
    <div class="acts">${timer.end?`<button class="btn alt" data-a="tPause">${ic('pause')}Pause</button>`:`<button class="btn" data-a="tResume">${ic('play')}Resume</button>`}<button class="btn alt" data-a="tAdd">${ic('plus')}5 min</button></div>
    <p style="text-align:center;margin-top:6px"><button class="link" data-a="tStop" style="color:var(--danger)">${r?'End the break':'Stop now and keep the time so far'}</button></p>`,timerSheet,'timer');
    paintRing();return;
  }
  if(lastDone?.rest){
    open('Break is over',`<div class="donebox">${ic('coffee')}<p class="note">Ready for another ${c.focusLen||25} minutes?</p></div><div class="acts"><button class="btn alt" data-a="close">Not now</button><button class="btn" data-a="tAgain">${ic('play')}Focus again</button></div>`,timerSheet,'timer');return;
  }
  if(lastDone){
    const d=dayDoc(today()),h=live().find(x=>x.id===lastDone.hid),brk=(d.sess||0)%4===0?15:5;
    open('Well focused',`<div class="donebox">${ic('check')}<p class="big">${dur(lastDone.mins)}</p><p class="note" dir="auto">added to today${h?` and to ${esc(h.name)}`:''}.${(d.mins||0)>lastDone.mins?` That makes ${dur(d.mins)} today.`:''}</p></div>
    <div class="acts"><button class="btn alt" data-a="tBreak" data-v="${brk}">${ic('coffee')}${brk} min break</button><button class="btn" data-a="tAgain">${ic('play')}Focus again</button></div>
    <p style="text-align:center;margin-top:6px"><button class="link" data-a="tUndo">Don't count this one</button></p>`,timerSheet,'timer');return;
  }
  draft={mins:c.focusLen||25};
  const hid=hs.some(x=>x.id===c.focusHabit)?c.focusHabit:(hs.find(x=>x.tpl==='focus')?.id||''),one=dayDoc(today()).focus;
  open('Focus',`<p class="note" style="margin-bottom:16px">Pick a length and give one thing your full attention. When the time is up it is added to your day.</p>
  <fieldset class="f"><legend>How long</legend><div class="chips">${[15,25,45,60,90].map(n=>`<button type="button" class="chip" data-a="tLen" data-v="${n}" aria-pressed="${n===draft.mins}">${n} min</button>`).join('')}</div></fieldset>
  <label class="f"><span>Count it towards</span><select id="tm_h"><option value="">${esc(one?'Today’s one thing: '+one:'Nothing in particular')}</option>${hs.map(h=>`<option value="${h.id}" ${h.id===hid?'selected':''}>${esc(h.name)}</option>`).join('')}</select></label>
  ${'wakeLock' in navigator?`<ul class="list" style="margin-bottom:16px">${swRow('tm_w',c.wake,'Keep the screen on','So the chime plays on time','wake')}</ul>`:''}
  <button class="btn" style="width:100%" data-a="tStart">${ic('play')}Start</button>`,timerSheet,'timer');
}
/* a day from the past: what got done, and a place to tick what was forgotten */
function daySheet(k){
  if(!k||k>today())return;
  const d=dayDoc(k),s=score(k),hs=live().filter(h=>due(h,k)||isDone(h,k)),r=get('r_day_'+k),wrote=r&&(r.text?.trim()||r.qa?.some(x=>x.a?.trim()));
  const sum=[s.total?`${s.done} of ${s.total} done`:'',d.mins?`${dur(d.mins)} of focus`:'',r?.mood!=null?`Mood: ${MOODS[r.mood][0]}`:''].filter(Boolean).join(' · ');
  open(esc(pname('day',k)),`<div class="ds">${sum?`<p class="note">${sum}</p>`:''}
  ${d.focus?`<h3>One thing that mattered</h3><ul class="list"><li><div class="row ${d.focusDone?'done':''}"><span class="tx" dir="auto"><b>${esc(d.focus)}</b></span>${tick('ds_fd_'+k,d.focusDone,'Done','focusDone',`data-day="${k}"`)}</div></li></ul>`:''}
  ${hs.length?`<h3>Habits</h3><ul class="list">${hs.map(h=>habitRow(h,k,'ds_')).join('')}</ul>`:''}
  ${d.tasks.length?`<h3>Tasks</h3><ul class="list">${d.tasks.map(x=>taskRow(x,k,'ds_')).join('')}</ul>`:''}
  ${wrote?`<h3>Journal</h3>${entryHtml({sc:'day',s:k,r})}`:''}
  ${!hs.length&&!d.tasks.length&&!d.focus&&!wrote?'<div class="empty">Nothing was planned for this day.</div>':''}
  <button class="btn" style="width:100%;margin-top:18px" data-a="close">Done</button></div>`,()=>daySheet(k),'day'+k);
}
function cityOptions(sel){
  const home=homeCountry(),ccs=Object.keys(COUNTRIES).sort((a,b)=>(b===home)-(a===home)||COUNTRIES[a][0].localeCompare(COUNTRIES[b][0]));
  return ccs.map(cc=>`<optgroup label="${esc(COUNTRIES[cc][0])}">${CITIES.filter(c=>c[1]===cc).sort((a,b)=>a[2].localeCompare(b[2])).map(c=>`<option value="${esc(c[0])}" ${c[0]===sel?'selected':''}>${esc(c[2])}</option>`).join('')}</optgroup>`).join('');
}
function prayPreview(p){
  if(!Number.isFinite(p.lat))return '';
  const a=prayTimes(today(),p);
  return a?`<div class="ptable" aria-label="Today’s times">${SIX.map(id=>`<div><span>${PNAMES[id]}</span><b>${hm(a[id])}</b></div>`).join('')}</div>`:'<p class="note" style="margin-bottom:16px">Prayer times cannot be worked out for this place today.</p>';
}
const prayPrev=()=>{const x=$('#pprev');if(x&&draft?.pray)x.innerHTML=prayPreview(draft.pray)};
function praySheet(fresh){
  if(fresh||!draft?.pray){const c=cfg().pray;draft={pray:c?{...c,adj:{...c.adj}}:{method:guessMethod(),asr:1,adj:{}}}}
  const p=draft.pray,ok=Number.isFinite(p.lat),adj=id=>`<label><span>${PNAMES[id]}</span><select id="pj_${id}" data-c="prayAdj" data-v="${id}">${[...Array(61)].map((_,i)=>i-30).map(v=>`<option value="${v}" ${v===(p.adj?.[id]||0)?'selected':''}>${v>0?'+'+v:v<0?'−'+(-v):'0'}</option>`).join('')}</select></label>`;
  open('Prayer times',`<form data-f="pray" style="padding:0">
  <label class="f"><span>Place</span><select id="pc" data-c="prayCity">${ok?'':'<option value="" selected>Choose a city</option>'}${p.c==='here'?`<option value="here" selected>My location</option>`:''}${cityOptions(p.c)}</select></label>
  <button type="button" class="link" id="ploc" data-a="locate" style="margin:-10px 0 6px">${ic('locate-fixed')}Use my location</button>
  ${ok?`<p class="note" style="margin-bottom:16px">${coordText(p)}. The Qibla is ${Math.round(qibla(p.lat,p.lng))}° from north.</p>`:''}
  <div id="pprev">${prayPreview(p)}</div>
  <label class="f"><span>Calculation</span><select id="pm" data-c="prayMethod">${Object.entries(METHODS).map(([k,m])=>`<option value="${k}" ${k===p.method?'selected':''}>${esc(m.n)}</option>`).join('')}</select></label>
  <label class="f"><span>Asr</span><select id="pa" data-c="prayAsr"><option value="1" ${p.asr!==2?'selected':''}>Standard: Shafi’i, Maliki, Hanbali</option><option value="2" ${p.asr===2?'selected':''}>Hanafi</option></select></label>
  <label class="f"><span>Today’s Hijri date</span><select id="ph" data-c="prayHijri">${[-1,0,1].map(v=>`<option value="${v}" ${v===(p.hd||0)?'selected':''}>${esc(hijri(today(),v))}${v?'':', Umm al-Qura'}</option>`).join('')}</select></label>
  <fieldset class="f"><legend>Fine-tune, in minutes</legend><div class="adj">${FIVE.map(adj).join('')}</div></fieldset>
  <p class="note" style="margin-bottom:12px">The times are worked out on this phone from the position of the sun, in its time zone. Check them once against your local mosque, and fine-tune any that differ.</p>
  <div class="acts">${cfg().pray?'<button type="button" class="btn bad" data-a="prayOff">Turn off</button>':''}<button class="btn" ${ok?'':'disabled'}>Save</button></div></form>`,()=>praySheet(),'pray');
}
function locate(b){
  if(!navigator.geolocation)return toast('This browser cannot share your location. Choose a city instead.');
  b.disabled=true;b.innerHTML=`${ic('locate-fixed')}Finding you…`;
  navigator.geolocation.getCurrentPosition(pos=>{
    if(sheetKey!=='pray'||!draft?.pray)return;
    const al=pos.coords.altitude;Object.assign(draft.pray,{c:'here',place:'My location',lat:Math.round(pos.coords.latitude*1e4)/1e4,lng:Math.round(pos.coords.longitude*1e4)/1e4,alt:Number.isFinite(al)?Math.round(al):null});praySheet();
  },()=>{const x=$('#ploc');if(x){x.disabled=false;x.innerHTML=`${ic('locate-fixed')}Use my location`}toast('Your location is not available. Choose a city instead.')},{enableHighAccuracy:true,timeout:20000,maximumAge:600000});
}
/* the Qibla: a fixed bearing, and a live compass on phones that have one */
let oriOn=false,oriSeen=false,oriAsked=false;
const needsAsk=()=>typeof window.DeviceOrientationEvent?.requestPermission==='function';
function qiblaSheet(){
  const p=cfg().pray;if(!p)return praySheet(true);
  const q=qibla(p.lat,p.lng),phone='ondeviceorientationabsolute' in window||needsAsk();
  open('Qibla',`<div class="compass"><div class="dial" id="qdial" aria-hidden="true"><span class="n">N</span><span class="e">E</span><span class="s">S</span><span class="w">W</span><i class="needle" style="transform:rotate(${q.toFixed(1)}deg)"></i></div></div>
  <p class="big" style="text-align:center">${Math.round(q)}°</p><p class="note" style="text-align:center;margin:4px auto 10px" dir="auto">from north, towards the ${towards(q)}, from ${esc(p.place||coordText(p))}.</p>
  <p class="note" id="qhint" style="text-align:center;margin:0 auto 16px">${phone?'Hold your phone flat, away from metal.':'Face this direction, measured clockwise from north.'}</p>
  ${needsAsk()&&!oriSeen?`<button class="btn" id="qask" style="width:100%" data-a="compass">${ic('compass')}Use the compass</button>`:''}`,qiblaSheet,'qibla');
  startOri();
}
function onOri(e){
  const d=$('#qdial'),p=cfg().pray;if(!d||!p){stopOri();return}
  const h=typeof e.webkitCompassHeading==='number'?e.webkitCompassHeading:e.absolute&&e.alpha!=null?360-e.alpha:null;if(h==null)return;if(!oriSeen){oriSeen=true;$('#qask')?.remove()}
  const q=qibla(p.lat,p.lng),diff=((q-h)%360+540)%360-180,ok=Math.abs(diff)<6;
  d.style.transform=`rotate(${(-h).toFixed(1)}deg)`;
  if(ok&&!d.classList.contains('aligned'))try{navigator.vibrate?.(40)}catch{}
  d.classList.toggle('aligned',ok);
  const t=$('#qhint');if(t)t.textContent=ok?'You are facing the Qibla.':`Turn ${diff>0?'right':'left'} ${Math.round(Math.abs(diff))}°.`;
}
function startOri(){
  if(oriOn)return;oriOn=true;oriSeen=false;oriAsked=false;addEventListener('deviceorientationabsolute',onOri);addEventListener('deviceorientation',onOri);
  setTimeout(noCompass,3000);
}
/* a computer, or a phone without a compass, never says which way it faces; an iPhone stays quiet until it is asked */
function noCompass(){
  const t=$('#qhint');if(!oriOn||oriSeen||!t||needsAsk()&&!oriAsked)return;
  t.textContent='This device has no compass. Face this direction, measured clockwise from north.';$('#qask')?.remove();
}
function stopOri(){oriOn=false;removeEventListener('deviceorientationabsolute',onOri);removeEventListener('deviceorientation',onOri)}
async function askCompass(){
  oriAsked=true;let r='';try{r=await DeviceOrientationEvent.requestPermission()}catch{}
  if(r==='denied')return toast('The compass needs permission to show the way. You can allow it in your browser’s settings.');
  startOri();setTimeout(noCompass,3000);
}

/* ---------- files ---------- */
async function save(filename,data,type){
  if(window.claude){const d=await claude.use('downloads');if(!d){toast('Saving files is not available here.');return false}
    try{await d.save({filename,data});return true}catch(e){if(e?.code!=='declined')toast('That file could not be saved here. Try again in a browser.');return false}}
  const file=new File([data],filename,{type});
  if(matchMedia('(display-mode: standalone)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return true}catch(e){if(e.name==='AbortError')return false}}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);return true;
}
function calFile(evs){
  const e=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\r?\n/g,' ');
  const fold=l=>{let o='',n=0;for(const ch of l){const b=new TextEncoder().encode(ch).length;if(n+b>74){o+='\r\n ';n=1}o+=ch;n+=b}return o};
  const now=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ascend//Planner//EN','CALSCALE:GREGORIAN'];
  for(const v of evs)L.push('BEGIN:VEVENT',`UID:${v.uid}@ascend`,`DTSTAMP:${now}`,`DTSTART:${v.start}`,'DURATION:PT10M',...(v.rule?[`RRULE:${v.rule}`]:[]),`SUMMARY:${e(v.name)}`,'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${e(v.name)}`,'TRIGGER:PT0M','END:VALARM','END:VEVENT');
  L.push('END:VCALENDAR');return L.map(fold).join('\r\n')+'\r\n';
}
function ics(){
  const t=today(),D=['SU','MO','TU','WE','TH','FR','SA'];
  return calFile(live().filter(h=>h.time).map(h=>{let k=t;if(h.days?.length)while(!h.days.includes(date(k).getDay()))k=plus(k,1);return {uid:h.id,start:`${k.replace(/-/g,'')}T${h.time.replace(':','')}00`,rule:h.days?.length?'FREQ=WEEKLY;BYDAY='+h.days.map(d=>D[d]).join(','):'FREQ=DAILY',name:h.name}}));
}
/* prayer times move a little every day, so each one is its own event */
function prayIcs(){
  const p=cfg().pray,t=today(),ev=[];
  for(let i=0;i<30;i++){const k=plus(t,i),a=prayTimes(k,p);if(!a)continue;for(const id of FIVE){const m=a[id];ev.push({uid:`${id}-${k}`,start:`${plus(k,Math.floor(m/1440)).replace(/-/g,'')}T${hm(m).replace(':','')}00`,name:PNAMES[id]})}}
  return calFile(ev);
}
function journalMd(){
  const es=all('r_').map(([k,r])=>{const [,sc,s]=k.split('_');return {sc,s,r}}).filter(e=>hasText(e.r)).sort((a,b)=>a.s.localeCompare(b.s)||'dwmy'.indexOf(a.sc[0])-'dwmy'.indexOf(b.sc[0]));
  const n=cfg().name,L=[`# ${n?n+'’s journal':'My journal'}`,'',`Saved from Ascend on ${say(today(),{day:'numeric',month:'long',year:'numeric'})}.`,''];
  for(const e of es){L.push(`## ${entryTitle(e)}`,'');if(e.r.mood!=null)L.push(`Mood: ${MOODS[e.r.mood]?.[0]||''}`,'');for(const x of e.r.qa||[])if(x.a?.trim())L.push(`**${x.q}**`,'',x.a.trim(),'');if(e.r.text?.trim())L.push(e.r.text.trim(),'')}
  return L.join('\n');
}
const backup=()=>JSON.stringify({app:'ascend',version:VERSION,saved:new Date().toISOString(),data:Object.fromEntries([...S.keys()].filter(k=>k!=='meta'&&get(k)).map(k=>[k,get(k)]))});
/* a backup can come from anywhere, so ids and numbers are forced into shape before use */
const NUMS=/^(target|value|step|perWeek|order|weekStart|dayEnd|mood|u|mins|sess|lat|lng|alt|hd|asr|focusLen|lastBackup|nudged|fajr|dhuhr|maghrib|isha)$/;
function clean(v,k){if(Array.isArray(v))return v.map(x=>clean(x));if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).filter(([n])=>/^[\w-]{1,60}$/.test(n)).map(([n,x])=>[n,clean(x,n)]));if(k==='id')return String(v).replace(/[^\w-]/g,'');if(k==='scope')return ['week','month','year'].includes(v)?v:'week';if(k==='start')return /^\d{4}-\d\d-\d\d$/.test(v)?v:today();if(k==='since'||k==='pauseFrom')return /^\d{4}-\d\d-\d\d$/.test(v)?v:undefined;if(NUMS.test(k))return v==null?null:num(v,0);return v}
async function restoreFile(f){
  let j;try{j=JSON.parse(await f.text())}catch{}
  const ok=j?.app==='ascend'&&j.data&&typeof j.data==='object';
  const rec=ok?Object.entries(j.data).filter(([k,v])=>/^(settings|later|[dhgr]_[\w-]+)$/.test(k)&&v&&typeof v==='object'&&!Array.isArray(v)):[];
  if(!rec.length)return toast('That is not an Ascend backup file.');
  const run=()=>{clearAll();for(const [k,v] of rec)put(k,clean(v));ui.wel=null;close();look();render();toast('Backup restored')};
  get('settings')?confirmSheet('Restore this backup?','It replaces everything in Ascend now.','Restore',run):run();
}
function clearAll(){for(const k in timers){clearTimeout(timers[k].t);delete timers[k]}ver++;for(const k of [...S.keys()])if(k!=='meta'){S.delete(k);ls.del(k);dirty.delete(k);if(cloud)cloud.doc(k).delete().catch(()=>{})}resetAt=Date.now();put('meta',{reset:resetAt})}

/* ---------- actions ---------- */
const setHabit=(id,o)=>{const {id:_,...h}=habits().find(x=>x.id===id);put('h_'+id,{...h,...o})};
const setGoal=(id,o)=>{const {id:_,...g}=goals().find(x=>x.id===id);put('g_'+id,{...g,...o})};
function takeTask(id,from){const list=from?dayDoc(from).tasks:loose(),x=list.find(t=>t.id===id),rest=list.filter(t=>t.id!==id);from?setDay(from,{tasks:rest}):put('later',{tasks:rest});return x}
function giveTask(x,to){to?setDay(to,{tasks:[...dayDoc(to).tasks,x]}):put('later',{tasks:[...loose(),x]})}
function bump(id,dir,k){k=k||today();const h=habits().find(x=>x.id===id),c=count(h,k),s=h.step||1;let n=Math.max(0,c+dir*s);n=Math.round(n*1000)/1000;setDay(k,{checks:{...dayDoc(k).checks,[id]:n}})}
const A={
  go:d=>go(d.to),
  check:d=>{const h=habits().find(x=>x.id===d.id),k=d.day||today();setDay(k,{checks:{...dayDoc(k).checks,[d.id]:isDone(h,k)?0:(h.target||1)}})},
  more:d=>{bump(d.id,1,d.day)},less:d=>{bump(d.id,-1,d.day)},
  task:d=>setDay(d.day,{tasks:dayDoc(d.day).tasks.map(t=>t.id===d.id?{...t,done:!t.done}:t)}),
  focusDone:d=>{const x=dayDoc(d.day);if(x.focus)setDay(d.day,{focusDone:!x.focusDone});else $('#focus_'+CSS.escape(d.day))?.focus()},
  editTask:d=>{taskSheet(d.id,d.day);return 1},
  toToday:d=>{const x=takeTask(d.id,d.day);giveTask({...x,done:false},today());toast('Added to today')},
  dropTask:d=>{const x=takeTask(d.id,d.day);close();toast('Task removed',()=>giveTask(x,d.day))},
  bringAll:()=>{const t=today(),moved=recent(t).map(x=>{takeTask(x.id,x.from);const {from,...y}=x;giveTask({...y,done:false},t);return [y,from]});
    toast(`${moved.length===1?'One task':moved.length+' tasks'} moved to today`,()=>{for(const [y,from] of moved){takeTask(y.id,t);giveTask(y,from)}})},
  scope:d=>{ui.scope=d.v},at:d=>{ui.at[ui.scope]=d.v},jscope:d=>{ui.jscope=d.v},youSeg:d=>{ui.you=d.v},cal:d=>{ui.cal=d.v},
  day:d=>{daySheet(d.day);return 1},
  newGoal:d=>{goalSheet(null,d.scope,d.at);return 1},editGoal:d=>{goalSheet(d.id);return 1},
  goalDone:d=>{const g=goals().find(x=>x.id===d.id);setGoal(d.id,{done:!g.done});if(!g.done)toast('Goal reached. Well climbed.')},
  step:d=>{const g=goals().find(x=>x.id===d.id);setGoal(d.id,{steps:g.steps.map((s,i)=>i==d.n?{...s,done:!s.done}:s)})},
  goalAdd:d=>{const g=goals().find(x=>x.id===d.id);open(esc(g.title),`<form data-f="goalVal" data-id="${d.id}" style="padding:0"><label class="f"><span>Where are you now?${g.unit?` (${esc(g.unit)})`:''}</span><input id="gv" name="v" type="number" inputmode="decimal" step="any" value="${g.value||0}"></label><p class="note" style="margin-bottom:12px">The goal is ${fmt(g.target)} ${esc(g.unit||'')}.</p><button class="btn" style="width:100%">Save</button></form>`);$('#gv').select();return 1},
  renewGoal:d=>{const g=goals().find(x=>x.id===d.id);setGoal(d.id,{start:startOf(g.scope,today())});toast(`Moved to this ${g.scope}`)},
  dropGoal:d=>{const g=get('g_'+d.id);del('g_'+d.id);close();toast('Goal removed',()=>put('g_'+d.id,g))},
  addStep:()=>{draft.steps.push({t:'',done:false});drawSteps();$('#st_'+(draft.steps.length-1)).focus();return 1},
  cutStep:d=>{draft.steps.splice(+d.n,1);drawSteps();return 1},
  newHabit:()=>{habitSheet();return 1},editHabit:d=>{habitSheet(d.id);return 1},packs:()=>{packSheet();return 1},
  up:d=>{const hs=live(),i=+d.n;[hs[i-1],hs[i]]=[hs[i],hs[i-1]];hs.forEach((h,n)=>{if(h.order!==n+1)setHabit(h.id,{order:n+1})})},
  offHabit:d=>{setHabit(d.id,{off:true});close();toast('Habit removed. Your past days still count.',()=>setHabit(d.id,{off:false}))},
  restore:d=>setHabit(d.id,{off:false}),
  mode:(d,b)=>{draft.mode=d.v;press(b);$('#dow').hidden=d.v!=='days';$('#pw').hidden=d.v!=='week';return 1},
  dow:(d,b)=>{const n=+d.n;draft.days.has(n)?draft.days.delete(n):draft.days.add(n);b.setAttribute('aria-pressed',draft.days.has(n));return 1},
  icon:(d,b)=>{draft.icon=d.v;press(b);return 1},
  mood:d=>{const k=rkey('day',today()),r=get(k)||{},n=+d.n;put(k,{...r,mood:r.mood===n?null:n})},
  prompts:()=>{const sc=ui.jscope;open('Your questions',`<form data-f="prompts" style="padding:0"><label class="f"><span>One question per line</span><textarea id="pq" name="t" style="min-height:170px" dir="auto">${esc(cfg().prompts[sc].join('\n'))}</textarea></label><div class="acts"><button type="button" class="btn alt" data-a="promptReset">Use the originals</button><button class="btn">Save questions</button></div></form>`);return 1},
  promptReset:()=>{setCfg({prompts:{...cfg().prompts,[ui.jscope]:DEF.prompts[ui.jscope]}});close()},
  scene:d=>{setCfg({scene:d.v});look()},look:d=>{setCfg({look:d.v});look()},
  secUp:d=>{const c=cfg(),o=[...c.order,...Object.keys(SECT).filter(x=>!c.order.includes(x))],i=+d.n;[o[i-1],o[i]]=[o[i],o[i-1]];setCfg({order:o})},
  ics:()=>{save('ascend-reminders.ics',ics(),'text/calendar');return 1},
  prayIcs:()=>{save('ascend-prayer-times.ics',prayIcs(),'text/calendar');return 1},
  nudgeLater:()=>{setCfg({nudged:Date.now()});toast('Ascend will ask again in a month.')},
  backup:()=>{save(`ascend-backup-${today()}.json`,backup(),'application/json').then(ok=>{if(ok){setCfg({lastBackup:Date.now()});later()}});return 1},
  journalMd:()=>{save(`ascend-journal-${today()}.md`,journalMd(),'text/markdown');return 1},
  pickFile:()=>{$('#file').click();return 1},
  wipe:()=>{confirmSheet('Delete everything?','Habits, goals, tasks and journal will be gone for good. Save a backup first if you might want them.','Delete everything',()=>{clearAll();ui.wel=null;tab='today';close();look();render()});return 1},
  yes:()=>{draft.yes();return 1},close:()=>{close();return 1},
  wel:d=>{const w=ui.wel;w.step=+d.n;if(w.step===2&&!w.h||w.step===2&&w.dirty){w.h=new Set(PACKS.filter(p=>w.packs.has(p.id)).flatMap(p=>p.h.filter(h=>h.pick).map(h=>h.id)));w.dirty=false}scrollTo(0,0)},
  welDone:()=>{const w=ui.wel;let n=1;for(const p of PACKS)if(w.packs.has(p.id))for(const h of p.h)if(w.h.has(h.id))put('h_'+h.id,fromTpl(h,p,n++));setCfg({name:w.name});ui.wel=null;navigator.storage?.persist?.().catch(()=>{});scrollTo(0,0)},
  /* focus timer */
  timer:()=>{timerSheet();return 1},
  tLen:(d,b)=>{draft={...draft,mins:+d.v};press(b);return 1},
  tStart:()=>{
    const m=draft?.mins||cfg().focusLen||25,hid=$('#tm_h')?.value||'';sound();
    try{if(!window.claude&&window.Notification&&Notification.permission==='default')Notification.requestPermission()?.catch?.(()=>{})}catch{}
    setCfg({focusLen:m,focusHabit:hid});startTimer(m,hid);timerSheet();return 1},
  tPause:()=>{pauseTimer();timerSheet();return 1},
  tResume:()=>{sound();resumeTimer();timerSheet();return 1},
  tAdd:()=>{moreTime();return 1},
  tStop:()=>{stopTimer();close();return 1},
  tBreak:d=>{sound();startTimer(+d.v||5,'','rest');timerSheet();return 1},
  tAgain:()=>{const l=lastDone?.mins?lastDone:null;sound();startTimer(l?.mins||cfg().focusLen||25,l?l.hid:cfg().focusHabit||'');timerSheet();return 1},
  tUndo:()=>{lastDone?.undo?.();lastDone=null;close();toast('That session is not counted');return 1},
  /* prayer times */
  pray:()=>{praySheet(true);return 1},
  prayOff:()=>{setCfg({pray:null});close();toast('Prayer times are off')},
  locate:(d,b)=>{locate(b);return 1},
  qibla:()=>{qiblaSheet();return 1},
  compass:()=>{askCompass();return 1}
};
const press=b=>{for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.dataset.a!=='addStep'&&b.dataset.a!=='cutStep')flush();if(!A[b.dataset.a](b.dataset,b)){render();if(sheet.open&&redraw)redraw()}});

const F={
  addTask(f,v){
    let t=v.t.trim(),day=f.dataset.day;if(!t)return;
    const w=when(t);if(w){t=w.t;day=w.day}
    /* "!" in front makes it the one thing that matters for that day */
    if(t.startsWith('!')&&day){const x=t.replace(/^!+\s*/,'').slice(0,160);if(x&&!dayDoc(day).focus){setDay(day,{focus:x,focusDone:false});toast(`Set as the one thing for ${day===today()?'today':pname('day',day)}`);render();return}t=x||t}
    const x={id:uid(),t,done:false};giveTask(x,day);
    if(day!==f.dataset.day)toast(day?`Added to ${day===today()?'today':day===plus(today(),1)?'tomorrow':pname('day',day)}`:'Added to Later',()=>takeTask(x.id,day));
    render()},
  welName(f,v){ui.wel.name=v.t.trim();ui.wel.step=1;render();scrollTo(0,0)},
  habit(f,v){
    if(draft.mode==='days'&&!draft.days.size)return toast('Choose at least one day.');
    const t=today(),old=draft.id?get('h_'+draft.id):{order:nextOrder(),since:t},target=Math.max(num(v.target,1),0)||1;
    const o={...old,name:v.name.trim(),icon:draft.icon,target,unit:v.unit.trim(),step:Math.max(num(v.step,1),0)||1,time:v.time};
    delete o.days;delete o.perWeek;if(draft.mode==='days'&&draft.days.size<7)o.days=[...draft.days].sort();if(draft.mode==='week')o.perWeek=+v.perWeek;
    if(v.pause!=='keep'){delete o.pause;delete o.pauseFrom;if(v.pause==='x'){o.pause='9999-12-31';o.pauseFrom=t}else if(v.pause){o.pause=plus(t,+v.pause);o.pauseFrom=t}}
    if(!o.name)return;put('h_'+(draft.id||uid()),o);close()},
  task(f,v){const x=takeTask(f.dataset.id,f.dataset.day),from=f.dataset.day,y={...x,t:v.t.trim()||x.t};
    if(v.day===from){const d=dayDoc(from).tasks;setDay(from,{tasks:[...d,y]})}else giveTask(y,v.day);close()},
  goal(f,v){const old=draft.id?get('g_'+draft.id):{value:0,done:false,order:Date.now()};
    const o={...old,title:v.title.trim(),scope:draft.scope,start:draft.start,steps:draft.steps.filter(s=>s.t.trim()).map(s=>({t:s.t.trim(),done:!!s.done})),target:Math.max(0,num(v.target,0))||null,unit:(v.unit||'').trim(),parent:v.parent||null};
    if(!o.title)return;put('g_'+(draft.id||uid()),o);close()},
  goalVal(f,v){const g=goals().find(x=>x.id===f.dataset.id),n=Math.max(0,num(v.v,0)),hit=n>=g.target;setGoal(g.id,{value:n,done:hit});close();if(hit)toast('Goal reached. Well climbed.')},
  prompts(f,v){const q=[...new Set(v.t.split('\n').map(s=>s.trim().slice(0,140)).filter(Boolean))].slice(0,10);setCfg({prompts:{...cfg().prompts,[ui.jscope]:q}});close()},
  pray(){
    const p=draft?.pray;if(!p||!Number.isFinite(p.lat))return toast('Choose a place first.');
    const adj=Object.fromEntries(FIVE.map(id=>[id,Math.max(-60,Math.min(60,Math.round(num(p.adj?.[id],0))))]).filter(([,v])=>v));
    setCfg({pray:{lat:p.lat,lng:p.lng,c:p.c||'',place:p.place||'',method:METHODS[p.method]?p.method:'MWL',asr:p.asr===2?2:1,adj,...(Number.isFinite(p.alt)&&{alt:p.alt}),...([-1,1].includes(p.hd)&&{hd:p.hd})}});close();toast('Prayer times are on')}
};
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;flush();F[f.dataset.f]?.(f,Object.fromEntries(new FormData(f)))});

const I={
  focus(el){const k=el.dataset.day,v=el.value;putSoon('focus'+k,()=>{setDay(k,{focus:v.trim(),...(!v.trim()&&{focusDone:false})});if(tab==='today')head()})},
  qa(el){const {k,q}=el.dataset,a=el.value;putSoon('qa'+k+q,()=>{const r=get(k)||{};put(k,{...r,qa:[...(r.qa||[]).filter(x=>x.q!==q),{q,a}]})})},
  jtext(el){const {k}=el.dataset,text=el.value;putSoon('jt'+k,()=>put(k,{...get(k),text}))},
  jq(el){ui.q=el.value;$('#jlist').innerHTML=jlist()},
  name(el){const name=el.value;putSoon('name',()=>setCfg({name:name.trim()}))},
  stepText(el){draft.steps[+el.dataset.n].t=el.value}
};
document.addEventListener('input',e=>I[e.target.dataset?.i]?.(e.target));
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset?.i==='stepText'){e.preventDefault();A.addStep()}else if(e.key==='Enter'&&['focus','name'].includes(e.target.dataset?.i))e.target.blur()});
/* keyboard: 1 to 5 switch tabs, N adds a task, F opens the focus timer */
document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||sheet.open||!booted||!get('settings')||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||'')||e.target.isContentEditable)return;
  const i='12345'.indexOf(e.key);
  if(i>=0){go(TABS[i][0]);e.preventDefault()}
  else if(e.key==='f'||e.key==='F'){timerSheet();e.preventDefault()}
  else if(e.key==='n'||e.key==='N'){if(tab!=='today')go('today');const x=$('#addToday');if(x){x.focus();e.preventDefault()}}
});
const C={
  weekStart:el=>setCfg({weekStart:+el.value}),dayEnd:el=>setCfg({dayEnd:+el.value}),history:el=>setCfg({history:el.checked}),
  wake:el=>{setCfg({wake:el.checked});el.checked?wake():release();return 1},
  sect:el=>{const h=new Set(cfg().hide);el.checked?h.delete(el.dataset.v):h.add(el.dataset.v);setCfg({hide:[...h]})},
  tpl:el=>{const {v,p}=el.dataset,old=habits().find(h=>h.tpl===v);if(old)setHabit(old.id,{off:!el.checked});else if(el.checked){const P=PACKS.find(x=>x.id===p);put('h_'+v,fromTpl(P.h.find(h=>h.id===v),P,nextOrder()))}return 1},
  welPack:el=>{const w=ui.wel;el.checked?w.packs.add(el.dataset.v):w.packs.delete(el.dataset.v);w.dirty=true;return 1},
  welHabit:el=>{const w=ui.wel;el.checked?w.h.add(el.dataset.v):w.h.delete(el.dataset.v);return 1},
  prayCity:el=>{const p=draft?.pray,c=CITIES.find(x=>x[0]===el.value);if(p&&c){Object.assign(p,{c:c[0],place:c[2],lat:c[3],lng:c[4],method:COUNTRIES[c[1]]?.[1]||p.method});delete p.alt}praySheet();return 1},
  prayMethod:el=>{if(draft?.pray)draft.pray.method=el.value;prayPrev();return 1},
  prayAsr:el=>{if(draft?.pray)draft.pray.asr=+el.value;prayPrev();return 1},
  prayHijri:el=>{if(draft?.pray)draft.pray.hd=Math.max(-1,Math.min(1,+el.value||0));return 1},
  prayAdj:el=>{if(draft?.pray)draft.pray.adj={...draft.pray.adj,[el.dataset.v]:+el.value};prayPrev();return 1}
};
document.addEventListener('change',e=>{if(e.target.id==='file'){const f=e.target.files[0];e.target.value='';if(f)restoreFile(f);return}const c=C[e.target.dataset?.c];if(c&&!c(e.target))render()});

/* ---------- start ---------- */
function boot(){if(booted)return;booted=true;look();const h=location.hash.slice(1);if(TABS.some(t=>t[0]===h))tab=h;render();ready()}
/* a timer left running, or a home screen shortcut, picks up where it should */
function ready(){
  if(!get('settings'))return;
  if(timer){if(timer.end&&Date.now()>=timer.end)finish(true);else ticker()}
  if(new URLSearchParams(location.search).get('do')==='focus'){try{history.replaceState(null,'',location.pathname+location.hash)}catch{}timerSheet()}
}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(booted&&get('settings')&&TABS.some(t=>t[0]===h)&&h!==tab){flush();tab=h;render()}});
addEventListener('popstate',()=>{const h=location.hash.slice(1)||'today';if(booted&&get('settings')&&TABS.some(t=>t[0]===h)&&h!==tab){flush();close();tab=h;render()}});
addEventListener('pagehide',flush);
let lastNext='';
/* keeps "Asr in 40 min" current, and moves the day on at midnight */
function tickDay(){
  if(!booted||!get('settings'))return;
  if(today()!==shownDay)return later();
  if(tab==='today'&&cfg().pray){const np=prayNow();if(np){for(const el of document.querySelectorAll('[data-live=next]'))el.textContent=nextText(np);const sig=np.id+np.cur;if(lastNext&&sig!==lastNext)later();lastNext=sig}}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else{tickDay();if(timer?.end){if(Date.now()>=timer.end)finish();else{wake();ticker()}}}});
setInterval(tickDay,30000);
addEventListener('storage',e=>{if(e.key?.startsWith(PRE)&&e.newValue&&e.key!==PRE+'_dirty'){try{S.set(e.key.slice(PRE.length),JSON.parse(e.newValue));ver++;resetAt=S.get('meta')?.reset||0;later()}catch{}}});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>booted&&look());
loadLocal();look();scene(0);splash('Opening your plan');
if(window.claude?.use)connect().catch(()=>{cloud=null;boot()});else boot();
}

if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
