"use client"
import Head from 'next/head';
import Link from 'next/link';
import Signin from '../auth/signin/page';
import { useSession } from 'next-auth/react';
import axios from 'axios';
import { useEffect, useState } from 'react';

const LandingPage = () => {
  const session = useSession();
  const [userdetails , setuserdetails] = useState([]) ;
  console.log(userdetails) ;

  useEffect(() => {
    getAdmin() ;
  }, [session.data?.user?.email]) ;

  async function getAdmin() {
    if (session.data?.user?.email) {
      const response = await axios.post("/api/getadmin" , {
        email : session.data?.user?.email
      }) ;
      setuserdetails(response.data) ;
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900 via-indigo-900 to-gray-900 text-white">
      <Head>
        {/* Update these to match your project's name */}
        <title>SyncVibe - Listen to Music Together</title>
        <meta
          name="description"
          content="Create and join rooms to listen to music together in perfect sync."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* 1. Header / Navigation */}
      <header className="w-full sticky top-0 bg-gray-900 bg-opacity-70 backdrop-blur-lg z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500"
          >
            SyncVibe 🎵
          </Link>
          <div className="space-x-4 flex justify-between items-center">
            <a href="#features" className="text-gray-300 hover:text-white transition duration-300">
              Features
            </a>
            <div
              // onClick={() => signIn()} // Point this to your actual login page
              className="bg-blue-300 hover:bg-indigo-400 text-white font-semibold py-2 px-5 rounded-lg transition duration-300"
            >
              <Signin />
            </div>
          </div>
        </nav>
      </header>

      {/* 2. Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="container mx-auto px-6 pt-32 pb-24 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Sync Your Music.
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
              Share The Vibe.
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            {/* UPDATED Hero Description */}
            **Create** a room, **invite** your friends to join, and **build a shared queue**
            together. Enjoy perfectly synced music, no matter where you are.
          </p>
          <div className="flex flex-col items-center space-y-6">
            {session.data?.user ? (
              <div className='flex gap-2'>
              <div
                className="text-lg bg-gradient-to-r from-green-600 to-sky-500  text-white font-bold py-3 px-8 rounded-full shadow-lg transform "
              >
                Welcome Back {session.data.user.name}
              </div>
              <Link
                href={`/dashboard/${userdetails.id}`} // Point to your sign-up page
                className="text-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105"
              >
                Dashboard
              </Link>
              </div>
            ) : (
              <Link
                href="/auth/signup" // Point to your sign-up page
                className="text-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105"
              >
                Get Started for Free
              </Link>
            )}
          </div>

          <div className="mt-20"></div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-gray-800 bg-opacity-40">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-gray-400 mb-16">
              Start listening together in just 3 simple steps.
            </p>
            <div className="grid md:grid-cols-3 gap-10">
              {/* Feature 1 */}
              <div className="bg-gray-700 p-8 rounded-xl shadow-2xl transform transition duration-500 hover:scale-105 hover:bg-gray-600">
                <div className="text-5xl mb-5">➕</div>
                <h3 className="text-2xl font-bold mb-3">1. Create or Join</h3>
                <p className="text-gray-300">
                  Instantly start a new room, or easily join a friend's room
                  with a simple link or code.
                </p>
              </div>
              {/* Feature 2 */}
              <div className="bg-gray-700 p-8 rounded-xl shadow-2xl transform transition duration-500 hover:scale-105 hover:bg-gray-600">
                <div className="text-5xl mb-5">🎶</div>
                <h3 className="text-2xl font-bold mb-3">2. Add Music</h3>
                <p className="text-gray-300">
                  Build a collaborative queue. **Everyone in the room can add
                  songs** from sources like YouTube or Spotify.
                </p>
              </div>
              {/* Feature 3 */}
              <div className="bg-gray-700 p-8 rounded-xl shadow-2xl transform transition duration-500 hover:scale-105 hover:bg-gray-600">
                <div className="text-5xl mb-5">🎧</div>
                <h3 className="text-2xl font-bold mb-3">3. Listen Together</h3>
                <p className="text-gray-300">
                  Enjoy perfectly synchronized playback. When the host plays,
                  pauses, or skips, it happens for everyone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final Call to Action (CTA) */}
        <section className="py-32 text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Start Your Party?
            </h2>
            <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto">
              Join thousands of users creating and sharing music moments. It's
              free to get started.
            </p>
            <Link
              href="/register"
              className="text-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105"
            >
              Create New Room
            </Link>
          </div>
        </section>
      </main>

      {/* 3. Footer */}
      <footer className="w-full p-8 bg-gray-900 bg-opacity-80 mt-16">
        <div className="container mx-auto text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} SyncVibe. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <Link href="/privacy" className="hover:text-white transition duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition duration-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
