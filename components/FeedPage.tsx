'use client';

import { useState } from 'react';
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal, Image as ImageIcon, Video, FileText, PlusCircle } from 'lucide-react';

interface Post {
  id: number;
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  image?: string;
  liked?: boolean;
}

export default function FeedPage() {
  const [sortBy, setSortBy] = useState('recent');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: {
        name: 'Sarah Johnson',
        title: 'Senior Product Manager at TechCorp',
        avatar: '👩‍💼',
      },
      content: 'Excited to announce that our team just launched a new feature that will revolutionize how businesses connect! Check it out and let me know what you think. #ProductLaunch #Innovation',
      timestamp: '2h ago',
      likes: 234,
      comments: 45,
      shares: 12,
      liked: false,
    },
    {
      id: 2,
      author: {
        name: 'Michael Chen',
        title: 'Software Engineer | Open Source Contributor',
        avatar: '👨‍💻',
      },
      content: 'Just published a new article on best practices for scaling microservices architecture. Link in the comments! Would love to hear your thoughts and experiences.',
      timestamp: '5h ago',
      likes: 567,
      comments: 89,
      shares: 34,
      liked: true,
    },
    {
      id: 3,
      author: {
        name: 'Emily Rodriguez',
        title: 'UX Designer | Creative Director',
        avatar: '👩‍🎨',
      },
      content: 'Design tip of the day: Always consider accessibility first, not as an afterthought. It makes your product better for everyone! 🎨✨',
      timestamp: '8h ago',
      likes: 892,
      comments: 123,
      shares: 67,
      liked: false,
    },
    {
      id: 4,
      author: {
        name: 'David Martinez',
        title: 'CEO & Founder at StartupX',
        avatar: '👨‍💼',
      },
      content: "We're hiring! Looking for talented engineers to join our growing team. 5+ open positions across frontend, backend, and DevOps. DM me for details!",
      timestamp: '1d ago',
      likes: 445,
      comments: 234,
      shares: 89,
      liked: false,
    },
  ]);

  const handleLike = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleCreatePost = () => {
    if (postContent.trim()) {
      const newPost: Post = {
        id: posts.length + 1,
        author: {
          name: 'You',
          title: 'Professional',
          avatar: '😊',
        },
        content: postContent,
        timestamp: 'Just now',
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false,
      };
      setPosts([newPost, ...posts]);
      setPostContent('');
      setShowCreatePost(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Feed</h1>
          <button
            onClick={() => setShowCreatePost(true)}
            className="btn-primary flex items-center gap-2"
          >
            <PlusCircle size={20} />
            Post
          </button>
        </div>

        {/* Sort Options */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => setSortBy('recent')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              sortBy === 'recent'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Recent
          </button>
          <button
            onClick={() => setSortBy('top')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              sortBy === 'top'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Top
          </button>
          <button
            onClick={() => setSortBy('following')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              sortBy === 'following'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Following
          </button>
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center">
          <div className="bg-white w-full sm:max-w-lg sm:rounded-lg rounded-t-2xl p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Create Post</h2>
              <button
                onClick={() => setShowCreatePost(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="flex gap-3 mb-4">
              <div className="text-3xl">😊</div>
              <div className="flex-1">
                <div className="font-semibold">You</div>
                <div className="text-sm text-gray-600">Professional</div>
              </div>
            </div>

            <textarea
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="What do you want to share?"
              className="w-full border border-gray-300 rounded-lg p-3 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />

            <div className="flex gap-3 mt-4 mb-4">
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors">
                <ImageIcon size={20} />
                <span className="text-sm">Photo</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors">
                <Video size={20} />
                <span className="text-sm">Video</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors">
                <FileText size={20} />
                <span className="text-sm">Document</span>
              </button>
            </div>

            <button
              onClick={handleCreatePost}
              disabled={!postContent.trim()}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Post
            </button>
          </div>
        </div>
      )}

      {/* Posts */}
      <div className="space-y-3 p-4">
        {posts.map((post) => (
          <div key={post.id} className="card p-4">
            {/* Post Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex gap-3">
                <div className="text-4xl">{post.author.avatar}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                  <p className="text-sm text-gray-600">{post.author.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{post.timestamp}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal size={20} />
              </button>
            </div>

            {/* Post Content */}
            <p className="text-gray-800 mb-4 leading-relaxed">{post.content}</p>

            {/* Engagement Stats */}
            <div className="flex items-center justify-between text-sm text-gray-600 mb-3 pb-3 border-b border-gray-200">
              <span>{post.likes} likes</span>
              <div className="flex gap-3">
                <span>{post.comments} comments</span>
                <span>{post.shares} shares</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-around">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors ${
                  post.liked ? 'text-primary-600' : 'text-gray-600'
                }`}
              >
                <ThumbsUp size={20} fill={post.liked ? 'currentColor' : 'none'} />
                <span className="font-medium">Like</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                <MessageCircle size={20} />
                <span className="font-medium">Comment</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                <Share2 size={20} />
                <span className="font-medium">Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
