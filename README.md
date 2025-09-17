# Advanced React i18n Todo App

A comprehensive demonstration of **React i18next** essential patterns and best practices, designed for experienced developers. Perfect for technical presentations and learning advanced internationalization concepts.

## 🎯 **What This Demonstrates**

### **Core Features (Main Presentation Topics):**
1. **Production-Ready Configuration** - Chained backends, hierarchical fallbacks, caching
2. **Strategic Namespace Organization** - Domain-driven translation structure
3. **useTranslation Hook Patterns** - Multiple namespaces, manual loading, language switching
4. **Advanced Pluralization & Context** - Grammar-aware translations with fallbacks
5. **Trans Component** - Safe HTML rendering in translations

### **Bonus Features (If Time Permits):**
- Manual loading with `useSuspense: false`
- Missing translation extraction with `saveMissing`
- Automatic language detection
- Translation validation with `exists()` function

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- npm/yarn/pnpm

### **Installation & Setup**
```bash
# Clone and install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the demo app.

## 📚 **Tech Stack**

- **Next.js 15.5.3** - React framework with Turbopack
- **React 19.1.0** - Latest React with concurrent features
- **i18next 25.5.2** - Latest internationalization framework
- **react-i18next 15.7.3** - React integration for i18next
- **TypeScript 5** - Type safety and developer experience
- **Tailwind CSS 4** - Modern styling framework

## 🏗️ **Project Structure**

```
├── app/
│   ├── i18n.js                 # 🎯 i18next configuration (main demo)
│   ├── page.tsx                # 🎯 React component with all patterns
│   └── api/locales/add/        # 🎯 BONUS: saveMissing API endpoint
├── public/locales/
│   ├── en/
│   │   ├── common.json         # 🎯 Shared translations
│   │   └── todo.json           # 🎯 Feature-specific translations
│   └── es/                     # 🎯 Spanish translations (same structure)
└── PRESENTATION.md             # 🎯 30-minute talk outline with code examples
```

## 🎯 **Key Features Demonstrated**

### **1. Production-Ready Configuration (`app/i18n.js`)**
```javascript
// Chained backend: LocalStorage + HTTP
.use(ChainedBackend)
// Smart language detection
.use(LanguageDetector)
// Hierarchical fallbacks
fallbackLng: {
  'es-AR': ['es', 'en'],
  'default': ['en']
}
```

### **2. Strategic Namespace Organization**
```javascript
// Load multiple namespaces
const { t } = useTranslation(['common', 'todo']);

// Lazy loading support
ns: ['common', 'todo'],
defaultNS: 'common'
```

### **3. Advanced Pluralization**
```json
{
  "items_zero": "No tasks",
  "items_one": "{{count}} task", 
  "items_other": "{{count}} tasks"
}
```

### **4. Context-Aware Translations**
```javascript
// Automatic fallback to base key
{t('common:welcome', { name: user.name, context: user.gender })}
```

### **5. Trans Component for Safe HTML**
```javascript
<Trans 
  i18nKey="common:user_messages_unread"
  count={unreadCount}
  values={{ name: user.name }}
  components={{
    1: <strong className="font-bold" />,
    6: <a href="/messages" className="text-blue-500" />
  }}
/>
```

## 🎁 **Bonus Features**

### **Missing Translation Detection**
- **Console logging** of missing keys during development
- **Automatic file generation** via API endpoint (development only)
- **saveMissing** configuration for workflow integration

### **Language Detection**
```javascript
// Priority-based detection
detection: {
  order: ['querystring', 'cookie', 'localStorage', 'navigator']
}
```

### **Cache Management**
- **7-day caching** with version-based invalidation
- **Manual cache clearing** for development
- **Performance optimization** with preloading

## 🎤 **For Presentations**

### **Using This for Technical Talks:**
1. **Follow `PRESENTATION.md`** - 30-minute structured outline
2. **Live demo** - Switch languages, add todos, show features
3. **Code examples** - Each feature has clear slide markers
4. **Development tools** - Show missing key detection, cache management

### **Key Talking Points:**
- **Why chained backends matter** for production apps
- **Namespace organization strategies** for large teams
- **Context vs string interpolation** for robust translations
- **Trans component benefits** over dangerouslySetInnerHTML
- **Performance patterns** for international applications

## 🛠️ **Development**

### **Adding New Languages:**
1. Create folder: `public/locales/[lang]/`
2. Copy `common.json` and `todo.json` from `en/`
3. Translate content
4. Add to `preload` array in `i18n.js`

### **Adding New Features:**
1. Add translations to appropriate namespace files
2. Use in components with `t('namespace:key')`
3. Test language switching and pluralization

### **Debugging:**
- **Development mode** shows debug logs and missing keys
- **Force clear cache** button for testing
- **Console logs** show translation loading status

## 📖 **Learning Resources**

- [i18next Documentation](https://www.i18next.com/)
- [react-i18next Guide](https://react.i18next.com/)
- [ICU Message Format](https://unicode-org.github.io/icu/userguide/format_parse/messages/)
- [Translation Management Best Practices](https://www.i18next.com/how-to/backend-fallback)

## 🤝 **Perfect For**

- **Technical presentations** on React internationalization
- **Team training** on i18next best practices  
- **Learning advanced patterns** beyond basic tutorials
- **Production app reference** for real-world implementations

---

*This project demonstrates production-ready React i18n patterns that you can implement immediately in your applications. Focus on essential concepts with practical, working examples.*