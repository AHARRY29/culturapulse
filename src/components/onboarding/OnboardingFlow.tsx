'use client';

import React from 'react';
import { User, Music, Palette, Zap, ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  component: React.ComponentType<any>;
}

interface OnboardingData {
  username?: string;
  interests: string[];
  musicGenres: string[];
  fashionStyles: string[];
  preferences: {
    notifications: boolean;
    privacy: 'public' | 'private' | 'friends';
    aiRecommendations: boolean;
  };
}

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
  onSkip: () => void;
}

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete, onSkip }) => {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [data, setData] = React.useState<OnboardingData>({
    interests: [],
    musicGenres: [],
    fashionStyles: [],
    preferences: {
      notifications: true,
      privacy: 'public',
      aiRecommendations: true
    }
  });

  const steps: OnboardingStep[] = [
    {
      id: 'welcome',
      title: 'Bienvenue sur Worldwide Cultural Heritage ! 🎉',
      description: 'Découvrez un réseau social culturel intelligent qui vous connecte à la musique et à la mode.',
      component: WelcomeStep
    },
    {
      id: 'profile',
      title: 'Créez votre profil',
      description: 'Comment souhaitez-vous être appelé sur Worldwide Cultural Heritage ?',
      component: ProfileStep
    },
    {
      id: 'interests',
      title: 'Vos centres d\'intérêt',
      description: 'Aidez-nous à personnaliser votre expérience culturelle.',
      component: InterestsStep
    },
    {
      id: 'music',
      title: 'Goûts musicaux',
      description: 'Quels genres musicaux vous passionnent le plus ?',
      component: MusicStep
    },
    {
      id: 'fashion',
      title: 'Style vestimentaire',
      description: 'Explorez les tendances mode qui vous correspondent.',
      component: FashionStep
    },
    {
      id: 'preferences',
      title: 'Préférences',
      description: 'Personnalisez votre expérience sur la plateforme.',
      component: PreferencesStep
    },
    {
      id: 'complete',
      title: 'Prêt à explorer ! ✨',
      description: 'Votre profil Worldwide Cultural Heritage est configuré. Découvrez votre feed personnalisé !',
      component: CompleteStep
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(data);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateData = (newData: Partial<OnboardingData>) => {
    setData((prev: OnboardingData) => ({ ...prev, ...newData }));
  };

  const progress = ((currentStep + 1) / steps.length) * 100;
  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Étape {currentStep + 1} sur {steps.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-3">
              {steps[currentStep].title}
            </h1>
            <p className="text-gray-300 text-lg">
              {steps[currentStep].description}
            </p>
          </div>

          <CurrentStepComponent 
            data={data}
            updateData={updateData}
            onNext={nextStep}
          />

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <div className="flex space-x-3">
              {currentStep > 0 && (
                <button
                  onClick={prevStep}
                  className="flex items-center space-x-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Précédent</span>
                </button>
              )}
              
              <button
                onClick={onSkip}
                className="px-6 py-3 text-gray-400 hover:text-gray-300 transition-colors"
              >
                Passer l'introduction
              </button>
            </div>

            <button
              onClick={nextStep}
              className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-medium transition-all duration-300 hover:scale-105"
            >
              <span>{currentStep === steps.length - 1 ? 'Commencer' : 'Suivant'}</span>
              {currentStep === steps.length - 1 ? (
                <Sparkles className="w-4 h-4" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Step Components
const WelcomeStep: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <div className="text-center space-y-6">
    <div className="w-32 h-32 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6">
      <Sparkles className="w-16 h-16 text-white" />
    </div>
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-white">Intelligence Artificielle & Culture</h2>
      <p className="text-gray-300">
        Worldwide Cultural Heritage utilise l'IA pour vous recommander de la musique personnalisée, 
        des looks tendance et vous connecter avec une communauté culturelle vibrante.
      </p>
      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="text-center">
          <Music className="w-8 h-8 text-purple-400 mx-auto mb-2" />
          <span className="text-sm text-gray-300">Musique IA</span>
        </div>
        <div className="text-center">
          <Palette className="w-8 h-8 text-pink-400 mx-auto mb-2" />
          <span className="text-sm text-gray-300">Mode Tendance</span>
        </div>
        <div className="text-center">
          <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
          <span className="text-sm text-gray-300">Social Culture</span>
        </div>
      </div>
    </div>
  </div>
);

const ProfileStep: React.FC<{ data: OnboardingData; updateData: (newData: Partial<OnboardingData>) => void }> = ({ data, updateData }) => (
  <div className="space-y-6">
    <div className="text-center">
      <User className="w-16 h-16 text-purple-400 mx-auto mb-4" />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        Nom d'utilisateur
      </label>
      <input
        type="text"
        value={data.username || ''}
        onChange={(e) => updateData({ username: e.target.value })}
        placeholder="ex: CultureLover2024"
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
      />
      <p className="text-sm text-gray-400 mt-2">
        Ce nom sera visible par les autres utilisateurs
      </p>
    </div>
  </div>
);

const InterestsStep: React.FC<{ data: OnboardingData; updateData: (newData: Partial<OnboardingData>) => void }> = ({ data, updateData }) => {
  const interests = [
    'Musique', 'Mode', 'Art', 'Cinéma', 'Littérature', 'Photographie',
    'Dance', 'Théâtre', 'Architecture', 'Design', 'Street Art', 'Culture Urbaine'
  ];

  const toggleInterest = (interest: string) => {
    const newInterests = data.interests.includes(interest)
      ? data.interests.filter((i: string) => i !== interest)
      : [...data.interests, interest];
    updateData({ interests: newInterests });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <Sparkles className="w-16 h-16 text-purple-400 mx-auto mb-4" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {interests.map(interest => (
          <button
            key={interest}
            onClick={() => toggleInterest(interest)}
            className={`p-3 rounded-lg border-2 transition-all ${
              data.interests.includes(interest)
                ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                : 'border-gray-600 hover:border-gray-500 text-gray-300'
            }`}
          >
            {interest}
          </button>
        ))}
      </div>
    </div>
  );
};

const MusicStep: React.FC<{ data: OnboardingData; updateData: (newData: Partial<OnboardingData>) => void }> = ({ data, updateData }) => {
  const genres = [
    'Rap Français', 'Hip-Hop', 'R&B', 'Pop', 'Rock', 'Électro',
    'Jazz', 'Reggae', 'Afrobeat', 'Trap', 'Drill', 'Afro-Pop'
  ];

  const toggleGenre = (genre: string) => {
    const newGenres = data.musicGenres.includes(genre)
      ? data.musicGenres.filter((g: string) => g !== genre)
      : [...data.musicGenres, genre];
    updateData({ musicGenres: newGenres });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <Music className="w-16 h-16 text-purple-400 mx-auto mb-4" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {genres.map(genre => (
          <button
            key={genre}
            onClick={() => toggleGenre(genre)}
            className={`p-3 rounded-lg border-2 transition-all ${
              data.musicGenres.includes(genre)
                ? 'border-pink-500 bg-pink-500/20 text-pink-300'
                : 'border-gray-600 hover:border-gray-500 text-gray-300'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
};

const FashionStep: React.FC<{ data: OnboardingData; updateData: (newData: Partial<OnboardingData>) => void }> = ({ data, updateData }) => {
  const styles = [
    'Streetwear', 'Casual Chic', 'Sportswear', 'Vintage', 'Minimaliste', 'Bohème',
    'Urban', 'High Fashion', 'Grunge', 'Preppy', 'Artiste', 'Classique'
  ];

  const toggleStyle = (style: string) => {
    const newStyles = data.fashionStyles.includes(style)
      ? data.fashionStyles.filter((s: string) => s !== style)
      : [...data.fashionStyles, style];
    updateData({ fashionStyles: newStyles });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <Palette className="w-16 h-16 text-purple-400 mx-auto mb-4" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {styles.map(style => (
          <button
            key={style}
            onClick={() => toggleStyle(style)}
            className={`p-3 rounded-lg border-2 transition-all ${
              data.fashionStyles.includes(style)
                ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                : 'border-gray-600 hover:border-gray-500 text-gray-300'
            }`}
          >
            {style}
          </button>
        ))}
      </div>
    </div>
  );
};

const PreferencesStep: React.FC<{ data: OnboardingData; updateData: (newData: Partial<OnboardingData>) => void }> = ({ data, updateData }) => {
  const updatePreferences = (key: string, value: any) => {
    updateData({
      preferences: { ...data.preferences, [key]: value }
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <Zap className="w-16 h-16 text-purple-400 mx-auto mb-4" />
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
          <div>
            <h3 className="text-white font-medium">Notifications</h3>
            <p className="text-sm text-gray-400">Recevoir des alertes pour les nouvelles tendances</p>
          </div>
          <button
            onClick={() => updatePreferences('notifications', !data.preferences.notifications)}
            className={`w-12 h-6 rounded-full transition-colors ${
              data.preferences.notifications ? 'bg-purple-500' : 'bg-gray-600'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
              data.preferences.notifications ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>

        <div className="p-4 bg-gray-700/50 rounded-lg">
          <h3 className="text-white font-medium mb-3">Confidentialité du profil</h3>
          <div className="space-y-2">
            {(['public', 'private', 'friends'] as const).map(privacy => (
              <button
                key={privacy}
                onClick={() => updatePreferences('privacy', privacy)}
                className={`w-full p-2 text-left rounded ${
                  data.preferences.privacy === privacy
                    ? 'bg-purple-500/20 text-purple-300'
                    : 'text-gray-300 hover:bg-gray-600'
                }`}
              >
                {privacy === 'public' && 'Public - Visible par tous'}
                {privacy === 'private' && 'Privé - Seulement moi'}
                {privacy === 'friends' && 'Amis - Mes connexions uniquement'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
          <div>
            <h3 className="text-white font-medium">Recommandations IA</h3>
            <p className="text-sm text-gray-400">Suggestions personnalisées basées sur vos goûts</p>
          </div>
          <button
            onClick={() => updatePreferences('aiRecommendations', !data.preferences.aiRecommendations)}
            className={`w-12 h-6 rounded-full transition-colors ${
              data.preferences.aiRecommendations ? 'bg-purple-500' : 'bg-gray-600'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
              data.preferences.aiRecommendations ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>
      </div>
    </div>
  );
};

const CompleteStep: React.FC<{ data: OnboardingData }> = ({ data }) => (
  <div className="text-center space-y-6">
    <div className="w-32 h-32 mx-auto bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-6">
      <Check className="w-16 h-16 text-white" />
    </div>
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-white">Configuration terminée ! 🎊</h2>
      <p className="text-gray-300">
        Votre profil Worldwide Cultural Heritage est maintenant configuré avec vos préférences. 
        L'IA va commencer à apprendre vos goûts pour vous proposer du contenu personnalisé.
      </p>
      <div className="bg-gray-700/50 rounded-lg p-4 text-left">
        <h3 className="text-white font-medium mb-2">Résumé de votre profil :</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• {data.interests.length} centres d'intérêt sélectionnés</li>
          <li>• {data.musicGenres.length} genres musicaux choisis</li>
          <li>• {data.fashionStyles.length} styles vestimentaires préférés</li>
          <li>• Profil {data.preferences.privacy} avec IA {data.preferences.aiRecommendations ? 'activée' : 'désactivée'}</li>
        </ul>
      </div>
    </div>
  </div>
);

export default OnboardingFlow;
