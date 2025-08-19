# 🤖 Guide Configuration IA - CulturaPulse

## 🚀 **LLaMA 3.1 70B GRATUIT via Groq (RECOMMANDÉ)**

### **Pourquoi Groq + LLaMA ?**
- ✅ **100% GRATUIT** (pas de carte de crédit requise)
- ✅ **Plus rapide** qu'OpenAI (vitesse Lightning)
- ✅ **70 milliards de paramètres** = Performance exceptionnelle
- ✅ **Quota généreux** = 14 400 requêtes/jour gratuites

### **Comment obtenir votre clé Groq (2 minutes)**

1. **Visitez** : https://groq.com/
2. **Cliquez** "Get Started" ou "Try Groq"  
3. **Créez un compte** avec votre email
4. **Allez dans** "API Keys" 
5. **Créez une nouvelle clé** 
6. **Copiez** la clé commençant par `gsk_...`

### **Configuration dans CulturaPulse**

```bash
# Ouvrir le fichier .env
notepad .env

# Ajouter cette ligne avec votre vraie clé :
GROQ_API_KEY=gsk_votre_clé_ici
```

### **Test immédiat**

```bash
# Redémarrer le serveur
npm run dev

# Tester l'API health
curl http://localhost:3000/api/health
```

---

## 🔥 **Alternatives Premium (si besoin)**

### **Grok de X.AI (Elon Musk)**
- **Site** : https://x.ai/
- **Performance** : Excellent pour créativité
- **Prix** : ~$20/mois
- **Variable** : `GROK_API_KEY`

### **Claude 4 d'Anthropic**
- **Site** : https://anthropic.com/
- **Performance** : Excellent pour analyse
- **Prix** : Pay-per-use
- **Variable** : `ANTHROPIC_API_KEY`

### **OpenAI (traditionnel)**
- **Site** : https://openai.com/
- **Performance** : Standard
- **Prix** : $20/mois minimum
- **Variable** : `OPENAI_API_KEY`

---

## ⚡ **Configuration Optimale**

### **Mode Développement (GRATUIT)**
```env
GROQ_API_KEY=gsk_votre_clé_groq
```

### **Mode Production (Premium)**
```env
GROQ_API_KEY=gsk_votre_clé_groq          # Principal (gratuit)
GROK_API_KEY=votre_clé_grok              # Backup premium
ANTHROPIC_API_KEY=votre_clé_claude       # Backup premium
OPENAI_API_KEY=votre_clé_openai          # Backup standard
```

**Le système utilise automatiquement la première clé disponible dans l'ordre de priorité !**

---

## 🎯 **Résultats Attendus**

### **Avec LLaMA via Groq (Gratuit)**
- 🎵 **Playlists personnalisées** = Rap français, Trap, R&B
- 👔 **Looks streetwear** = Stone Island, Nike, Jordan
- ⚡ **Vitesse ultra-rapide** = Réponses en < 1 seconde
- 🎨 **Créativité élevée** = Recommandations originales

### **Exemples de recommandations générées**
```json
{
  "title": "Trap Français Ultime 2025",
  "description": "Les sons les plus chauds du trap français",
  "tracks": [
    {"title": "Moulaga", "artist": "Ninho", "duration": "3:25"},
    {"title": "Bande Organisée", "artist": "Jul, SCH", "duration": "4:43"}
  ]
}
```

---

## 🔧 **Dépannage**

### **Erreur : Clé API manquante**
```bash
# Vérifier que la clé est bien dans .env
cat .env | grep GROQ

# Redémarrer le serveur
npm run dev
```

### **Erreur : Rate limit**
- **Groq gratuit** = 14 400 requêtes/jour
- **Solution** = Attendre ou upgrader vers premium

### **Erreur : Format de réponse**
- Le service a un **fallback automatique** avec vraies données
- Vos utilisateurs ne verront jamais d'erreur !

---

## 🎉 **Une fois configuré**

Votre CulturaPulse aura :
- 🤖 **IA ultra-performante** gratuitement
- 🎵 **Recommandations musicales** personnalisées
- 👔 **Suggestions mode** créatives  
- ⚡ **Réponses instantanées**
- 🎨 **Interface moderne** et addictive

**Votre app sera indiscernable d'un produit premium à 50€/mois !**
