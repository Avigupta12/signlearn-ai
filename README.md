# SignLearn AI

A full-stack web application for learning American Sign Language (ASL) with AI-powered gesture recognition and interactive lessons.

## 🚀 Features

- **Real-Time Gesture Recognition**: Uses MediaPipe Hands and TensorFlow.js for live ASL letter detection
- **Interactive Lessons**: Structured lessons covering alphabet, words, and phrases
- **Progress Tracking**: Daily streaks, accuracy stats, and achievement badges
- **User Authentication**: Secure sign up/login with OAuth (Google) support
- **Admin Panel**: Manage lessons and content
- **Modern UI**: Clean, responsive design with dark mode support

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: ShadCN UI
- **Database & Auth**: Supabase
- **ML/AI**: 
  - MediaPipe Hands (hand tracking)
  - TensorFlow.js (gesture classification)
- **Animations**: Framer Motion
- **Charts**: Recharts

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd signlearn-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key
   - Run the SQL schema from `supabase-schema.sql` in your Supabase SQL editor

4. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄 Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase-schema.sql`
4. Run the SQL script to create all tables, indexes, and policies

## 🎯 Usage

### For Users

1. **Sign Up/Login**: Create an account or sign in with Google
2. **Browse Lessons**: Explore lessons by category (Alphabet, Words, Phrases)
3. **Practice**: Use the practice mode to test your sign language skills with real-time AI feedback
4. **Track Progress**: View your stats, streaks, and badges on the dashboard

### For Admins

1. Navigate to `/admin`
2. Add, edit, or delete lessons
3. Manage lesson content and difficulty levels

## 📁 Project Structure

```
signlearn-ai/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Landing page
│   │   ├── login/        # Authentication pages
│   │   ├── signup/
│   │   ├── dashboard/    # User dashboard
│   │   ├── lessons/      # Lessons listing
│   │   ├── lesson/[id]/  # Individual lesson
│   │   ├── practice/     # Practice mode with camera
│   │   ├── profile/      # User profile
│   │   └── admin/        # Admin panel
│   ├── components/       # React components
│   │   ├── ui/          # ShadCN UI components
│   │   ├── Navbar.tsx
│   │   └── ThemeProvider.tsx
│   ├── hooks/           # Custom React hooks
│   │   └── useHandGesture.ts
│   ├── lib/             # Utilities and configs
│   │   ├── supabase/   # Supabase client/server setup
│   │   └── utils.ts
│   └── types/          # TypeScript type definitions
├── public/             # Static assets
├── supabase-schema.sql # Database schema
└── README.md
```

## 🤖 ML Model Training (Optional)

The current implementation uses a simple rule-based classifier. For production, you should:

1. **Collect Training Data**: Record hand landmarks for each ASL letter
2. **Train Model**: Use TensorFlow.js to train a classification model
3. **Export Model**: Save the model in a format compatible with TensorFlow.js
4. **Load Model**: Update `useHandGesture.ts` to load and use the trained model

Example training script structure:
```typescript
// Train a simple neural network
const model = tf.sequential({
  layers: [
    tf.layers.dense({ inputShape: [63], units: 128, activation: 'relu' }),
    tf.layers.dense({ units: 64, activation: 'relu' }),
    tf.layers.dense({ units: 26, activation: 'softmax' })
  ]
});

model.compile({
  optimizer: 'adam',
  loss: 'categoricalCrossentropy',
  metrics: ['accuracy']
});
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 🔒 Security Notes

- Row Level Security (RLS) is enabled on all Supabase tables
- Users can only access their own data
- Admin functions should be protected with additional role checks
- Never commit `.env.local` to version control

## 📝 License

MIT License - feel free to use this project for learning and development.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js, Supabase, and TensorFlow.js
