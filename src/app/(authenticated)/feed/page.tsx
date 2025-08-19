import Image from 'next/image';
import Link from 'next/link';
import { 
  Heart, MessageCircle, Share2, MoreHorizontal, Music, 
  Shirt, Filter, TrendingUp, Clock, Star, Users 
} from 'lucide-react';

// Type pour les publications du feed
type FeedPost = {
  id: string;
  type: 'playlist' | 'look';
  title: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    isVip: boolean;
  };
  timestamp: string;
  image: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  content: {
    description: string;
    tags: string[];
    details: any; // Playlist tracks ou produits look
  };
};

// Données factices pour le feed
const feedPosts: FeedPost[] = [
  {
    id: '1',
    type: 'playlist',
    title: 'Vibes urbaines été 2025',
    author: {
      id: 'u1',
      name: 'Marie',
      avatar: '/assets/images/avatar-1.jpg',
      isVip: true
    },
    timestamp: 'Il y a 2 heures',
    image: '/assets/images/playlist-cover-1.jpg',
    likes: 124,
    comments: 18,
    isLiked: true,
    content: {
      description: 'Ma playlist géniale avec des vibes estivales parfaites pour vos soirées urbaines. Fraîchement générée par UrbanPulse !',
      tags: ['rap français', 'afrobeats', 'été'],
      details: [
        { artist: 'Ninho', title: 'Tout en Gucci', duration: '3:24' },
        { artist: 'Burna Boy', title: 'City Boys', duration: '2:57' },
        { artist: 'SDM', title: 'Bolide Allemand', duration: '3:12' },
        { artist: 'Ayra Starr', title: 'Rush', duration: '3:05' }
      ]
    }
  },
  {
    id: '2',
    type: 'look',
    title: 'Style minimaliste été 2025',
    author: {
      id: 'u2',
      name: 'Thomas',
      avatar: '/assets/images/avatar-2.jpg',
      isVip: false
    },
    timestamp: 'Il y a 5 heures',
    image: '/assets/images/look-1.jpg',
    likes: 78,
    comments: 7,
    isLiked: false,
    content: {
      description: "Look minimaliste parfait pour l'été, confortable et stylé. Merci UrbanPulse pour ces recommandations !",
      tags: ['minimaliste', 'streetwear', 'été'],
      details: [
        { type: 'T-shirt', brand: 'COS', price: '35€', color: 'Blanc' },
        { type: 'Pantalon', brand: 'Uniqlo', price: '49€', color: 'Beige' },
        { type: 'Sneakers', brand: 'New Balance', price: '120€', color: 'Gris/Blanc' },
        { type: 'Accessoire', brand: 'Urban Outfitters', price: '25€', color: 'Argent' }
      ]
    }
  },
  {
    id: '3',
    type: 'playlist',
    title: 'Neo Soul & R&B Chill Mix',
    author: {
      id: 'u3',
      name: 'Sophie',
      avatar: '/assets/images/avatar-3.jpg',
      isVip: true
    },
    timestamp: 'Il y a 1 jour',
    image: '/assets/images/playlist-cover-2.jpg',
    likes: 203,
    comments: 24,
    isLiked: false,
    content: {
      description: 'Une playlist parfaite pour les moments de détente. Ambiance Neo Soul et R&B contemporain.',
      tags: ['r&b', 'neo soul', 'chill'],
      details: [
        { artist: 'SZA', title: 'Snooze', duration: '3:21' },
        { artist: 'Jorja Smith', title: 'Lost & Found', duration: '4:15' },
        { artist: 'Giveon', title: 'Like I Want You', duration: '4:02' },
        { artist: 'Joesef', title: 'It\'s Been a Little Heavy Lately', duration: '3:29' }
      ]
    }
  },
  {
    id: '4',
    type: 'look',
    title: 'Techwear automne 2025',
    author: {
      id: 'u4',
      name: 'Alex',
      avatar: '/assets/images/avatar-4.jpg',
      isVip: true
    },
    timestamp: 'Il y a 2 jours',
    image: '/assets/images/look-2.jpg',
    likes: 156,
    comments: 15,
    isLiked: true,
    content: {
      description: 'Un look techwear futuriste pour l\'automne prochain, parfait pour les journées pluvieuses.',
      tags: ['techwear', 'automne', 'futuriste'],
      details: [
        { type: 'Veste', brand: 'ACG Nike', price: '250€', color: 'Noir' },
        { type: 'Pantalon', brand: 'Guerrilla Group', price: '180€', color: 'Noir' },
        { type: 'Bottes', brand: 'Salomon', price: '160€', color: 'Noir/Gris' },
        { type: 'Sac', brand: 'Orbit Gear', price: '85€', color: 'Noir' }
      ]
    }
  }
];

// Composant pour le filtre du feed
const FeedFilter = () => {
  return (
    <div className="bg-secondaire rounded-lg p-3 mb-6 flex items-center overflow-x-auto hide-scrollbar">
      <div className="px-3 py-1.5 bg-neon text-charbon rounded-full font-medium flex items-center text-sm mr-2 flex-shrink-0">
        <TrendingUp size={14} className="mr-1" />
        Tendances
      </div>
      <div className="px-3 py-1.5 bg-secondaire/50 hover:bg-secondaire/70 text-pur/80 rounded-full flex items-center text-sm mr-2 cursor-pointer transition-colors flex-shrink-0">
        <Clock size={14} className="mr-1" />
        Récents
      </div>
      <div className="px-3 py-1.5 bg-secondaire/50 hover:bg-secondaire/70 text-pur/80 rounded-full flex items-center text-sm mr-2 cursor-pointer transition-colors flex-shrink-0">
        <Star size={14} className="mr-1" />
        VIP
      </div>
      <div className="px-3 py-1.5 bg-secondaire/50 hover:bg-secondaire/70 text-pur/80 rounded-full flex items-center text-sm mr-2 cursor-pointer transition-colors flex-shrink-0">
        <Users size={14} className="mr-1" />
        Abonnements
      </div>
      <div className="px-3 py-1.5 bg-secondaire/50 hover:bg-secondaire/70 text-pur/80 rounded-full flex items-center text-sm mr-2 cursor-pointer transition-colors flex-shrink-0">
        <Music size={14} className="mr-1" />
        Playlists
      </div>
      <div className="px-3 py-1.5 bg-secondaire/50 hover:bg-secondaire/70 text-pur/80 rounded-full flex items-center text-sm mr-2 cursor-pointer transition-colors flex-shrink-0">
        <Shirt size={14} className="mr-1" />
        Looks
      </div>
      <div className="ml-auto px-3 py-1.5 bg-secondaire/50 hover:bg-secondaire/70 text-pur/80 rounded-full flex items-center text-sm cursor-pointer transition-colors flex-shrink-0">
        <Filter size={14} className="mr-1" />
        Filtrer
      </div>
    </div>
  );
};

// Composant pour une carte de playlist dans le feed
const PlaylistFeedCard = ({ post }: { post: FeedPost }) => {
  return (
    <div className="bg-secondaire rounded-xl overflow-hidden mb-6">
      {/* En-tête du post */}
      <div className="p-4 flex items-center">
        <div className="w-10 h-10 rounded-full overflow-hidden relative mr-3">
          <Image 
            src={post.author.avatar} 
            alt={post.author.name} 
            fill
            className="object-cover"
          />
        </div>
        <div>
          <div className="flex items-center">
            <h3 className="font-medium text-pur">{post.author.name}</h3>
            {post.author.isVip && (
              <span className="ml-1.5 bg-neon/20 text-neon text-xs px-1.5 py-0.5 rounded-full">VIP</span>
            )}
          </div>
          <p className="text-xs text-pur/60">{post.timestamp}</p>
        </div>
        <button className="ml-auto p-1.5 text-pur/60 hover:bg-secondaire/50 rounded-full transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Contenu du post */}
      <div className="px-4 pb-3">
        <h2 className="font-semibold text-lg text-pur mb-1.5">{post.title}</h2>
        <p className="text-sm text-pur/80 mb-3">{post.content.description}</p>
        
        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.content.tags.map((tag, index) => (
            <Link href={`/tag/${tag}`} key={index} className="text-xs px-2 py-0.5 bg-secondaire/50 text-pur/60 rounded-full hover:bg-neon/10 hover:text-neon transition-colors">
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Image de couverture */}
      <div className="relative h-48 w-full">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charbon/80 to-transparent flex items-end p-4">
          <div className="flex items-center">
            <Music size={18} className="text-neon mr-2" />
            <span className="text-pur/90 font-medium">{post.content.details.length} titres</span>
          </div>
        </div>
      </div>

      {/* Liste des titres */}
      <div className="p-4">
        <div className="space-y-3">
          {(post.content.details as any[]).map((track, index) => (
            <div key={index} className="flex items-center text-sm">
              <span className="w-4 text-pur/40 mr-3">{index + 1}</span>
              <div className="flex-grow">
                <p className="font-medium text-pur">{track.title}</p>
                <p className="text-pur/60">{track.artist}</p>
              </div>
              <span className="text-pur/40">{track.duration}</span>
            </div>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-secondaire/30">
          <button className={`flex items-center space-x-1.5 ${post.isLiked ? 'text-neon' : 'text-pur/70 hover:text-neon'} transition-colors`}>
            <Heart size={20} className={post.isLiked ? 'fill-neon' : ''} />
            <span>{post.likes}</span>
          </button>
          
          <button className="flex items-center space-x-1.5 text-pur/70 hover:text-pur transition-colors">
            <MessageCircle size={20} />
            <span>{post.comments}</span>
          </button>
          
          <button className="flex items-center space-x-1.5 text-pur/70 hover:text-pur transition-colors">
            <Share2 size={20} />
            <span>Partager</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Composant pour une carte de look dans le feed
const LookFeedCard = ({ post }: { post: FeedPost }) => {
  return (
    <div className="bg-secondaire rounded-xl overflow-hidden mb-6">
      {/* En-tête du post */}
      <div className="p-4 flex items-center">
        <div className="w-10 h-10 rounded-full overflow-hidden relative mr-3">
          <Image 
            src={post.author.avatar} 
            alt={post.author.name} 
            fill
            className="object-cover"
          />
        </div>
        <div>
          <div className="flex items-center">
            <h3 className="font-medium text-pur">{post.author.name}</h3>
            {post.author.isVip && (
              <span className="ml-1.5 bg-neon/20 text-neon text-xs px-1.5 py-0.5 rounded-full">VIP</span>
            )}
          </div>
          <p className="text-xs text-pur/60">{post.timestamp}</p>
        </div>
        <button className="ml-auto p-1.5 text-pur/60 hover:bg-secondaire/50 rounded-full transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Contenu du post */}
      <div className="px-4 pb-3">
        <h2 className="font-semibold text-lg text-pur mb-1.5">{post.title}</h2>
        <p className="text-sm text-pur/80 mb-3">{post.content.description}</p>
        
        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.content.tags.map((tag, index) => (
            <Link href={`/tag/${tag}`} key={index} className="text-xs px-2 py-0.5 bg-secondaire/50 text-pur/60 rounded-full hover:bg-neon/10 hover:text-neon transition-colors">
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Image de look */}
      <div className="relative h-64 w-full">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charbon/80 to-transparent flex items-end p-4">
          <div className="flex items-center">
            <Shirt size={18} className="text-neon mr-2" />
            <span className="text-pur/90 font-medium">{post.content.details.length} pièces</span>
          </div>
        </div>
      </div>

      {/* Liste des articles */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {(post.content.details as any[]).map((item, index) => (
            <div key={index} className="bg-secondaire/50 rounded-lg p-3">
              <p className="font-medium text-pur text-sm">{item.type}</p>
              <p className="text-pur/60 text-xs">{item.brand}</p>
              <div className="flex justify-between mt-1 text-xs">
                <span className="text-neon">{item.price}</span>
                <span className="text-pur/60">{item.color}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-secondaire/30">
          <button className={`flex items-center space-x-1.5 ${post.isLiked ? 'text-neon' : 'text-pur/70 hover:text-neon'} transition-colors`}>
            <Heart size={20} className={post.isLiked ? 'fill-neon' : ''} />
            <span>{post.likes}</span>
          </button>
          
          <button className="flex items-center space-x-1.5 text-pur/70 hover:text-pur transition-colors">
            <MessageCircle size={20} />
            <span>{post.comments}</span>
          </button>
          
          <button className="flex items-center space-x-1.5 text-pur/70 hover:text-pur transition-colors">
            <Share2 size={20} />
            <span>Partager</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Page principale
export default function FeedPage() {
  return (
    <div className="bg-charbon min-h-screen pb-12">
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-pur mb-6">Feed UrbanPulse</h1>
        
        {/* Filtres du feed */}
        <FeedFilter />
        
        {/* Contenu du feed */}
        <div className="max-w-xl mx-auto">
          {feedPosts.map(post => (
            <div key={post.id}>
              {post.type === 'playlist' ? (
                <PlaylistFeedCard post={post} />
              ) : (
                <LookFeedCard post={post} />
              )}
            </div>
          ))}
          
          {/* Loader "Voir plus" */}
          <div className="text-center mt-8">
            <button className="bg-secondaire text-pur/80 px-5 py-2.5 rounded-lg hover:bg-secondaire/70 transition-colors">
              Voir plus de publications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
