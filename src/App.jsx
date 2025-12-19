import React, { useState, useEffect, useRef } from 'react';
import { 
  Layout, 
  Camera, 
  Users, 
  Settings, 
  Search, 
  Bell, 
  Plus, 
  Clock, 
  MessageSquare, 
  CheckCircle, 
  ChevronLeft, 
  Layers, 
  Share2, 
  GitBranch,
  Eye
} from 'lucide-react';

// --- DATOS DE EJEMPLO (MOCK DATA) ---

const MOCK_PROJECTS = [
  {
    id: 1,
    name: "Campaña Verano 2025",
    client: "Moda Peruana S.A.",
    thumbnail: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80",
    status: "active",
    progress: 75,
    lastUpdate: "Hace 2 horas",
    teamMembers: 4,
    assetsCount: 124
  },
  {
    id: 2,
    name: "Catálogo Gastronómico",
    client: "Restaurante El Hornero",
    thumbnail: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80",
    status: "review",
    progress: 90,
    lastUpdate: "Ayer",
    teamMembers: 2,
    assetsCount: 45
  },
  {
    id: 3,
    name: "Retratos Corporativos BCP",
    client: "Banco de Crédito",
    thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&q=80",
    status: "completed",
    progress: 100,
    lastUpdate: "Hace 1 semana",
    teamMembers: 3,
    assetsCount: 12
  }
];

const MOCK_ASSETS = [
  {
    id: 101,
    name: "IMG_8823_Edit.jpg",
    preview: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80",
    status: "pending", 
    versions: [
      { id: 'v1', label: 'V1 - RAW Revelado', date: '10 Oct 10:00 AM', author: 'Juan Perez', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80&sat=-100' }, 
      { id: 'v2', label: 'V2 - Color Base', date: '10 Oct 11:30 AM', author: 'Maria Editora', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80' },
      { id: 'v3', label: 'V3 - Retoque Piel', date: '11 Oct 09:15 AM', author: 'Maria Editora', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80&vib=50' }
    ],
    comments: [
      { id: 1, user: 'Cliente', text: 'Me gusta la iluminación, pero el tono de piel está muy naranja.', x: 45, y: 30, resolved: false },
      { id: 2, user: 'Director Creativo', text: 'Corregir el contraste en el fondo.', x: 80, y: 20, resolved: true }
    ]
  },
  {
    id: 102,
    name: "IMG_8825_Final.jpg",
    preview: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
    status: "approved",
    versions: [],
    comments: []
  },
  {
    id: 103,
    name: "IMG_8840_Select.jpg",
    preview: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80",
    status: "changes_requested",
    versions: [],
    comments: []
  },
    {
    id: 104,
    name: "IMG_9001_Cover.jpg",
    preview: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
    status: "pending",
    versions: [],
    comments: []
  }
];

// --- SUB-COMPONENTES INDEPENDIENTES ---

// 1. Slider de Comparación
const CompareSlider = ({ leftImage, rightImage }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleTouchMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  }

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none cursor-ew-resize group rounded-lg"
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onTouchMove={handleTouchMove}
    >
      <img src={rightImage} alt="After" className="absolute top-0 left-0 w-full h-full object-contain pointer-events-none" />
      <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-md z-10">Versión Actual</div>

      <div className="absolute top-0 left-0 h-full overflow-hidden border-r-2 border-white pointer-events-none shadow-2xl z-20" style={{ width: `${sliderPosition}%` }}>
        <img src={leftImage} alt="Before" className="absolute top-0 left-0 max-w-none h-full object-contain" style={{ width: containerRef.current ? containerRef.current.offsetWidth : '100%' }} />
        <div className="absolute top-4 left-4 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-md">Versión Anterior</div>
      </div>

      <div className="absolute top-0 bottom-0 w-10 flex items-center justify-center pointer-events-none z-30" style={{ left: `calc(${sliderPosition}% - 20px)` }}>
        <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
          <Layers size={16} className="text-gray-800" />
        </div>
      </div>
    </div>
  );
};

// 2. Vista Dashboard
const DashboardView = ({ projects, onSelectProject }) => (
  <div className="p-8 animate-in fade-in duration-500">
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Mis Proyectos</h1>
        <p className="text-gray-400">Gestiona tus entregas y el progreso de tu equipo.</p>
      </div>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
        <Plus size={20} /> Nuevo Proyecto
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div 
          key={project.id} 
          onClick={() => onSelectProject(project)}
          className="bg-gray-800 rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all group border border-gray-700 shadow-lg hover:shadow-xl hover:-translate-y-1"
        >
          <div className="h-48 overflow-hidden relative">
            <img src={project.thumbnail} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute top-3 right-3 bg-black/70 backdrop-blur text-xs text-white px-2 py-1 rounded-full uppercase font-bold tracking-wider border border-white/10">
              {project.status}
            </div>
          </div>
          <div className="p-5">
            <h3 className="text-xl font-bold text-white mb-1">{project.name}</h3>
            <p className="text-blue-400 text-sm mb-4">{project.client}</p>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Progreso</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-700 mt-4">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-600 border-2 border-gray-800 flex items-center justify-center text-xs text-white">
                      <Users size={12}/>
                    </div>
                  ))}
                </div>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock size={12} /> {project.lastUpdate}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// 3. Vista Detalle de Proyecto
const ProjectDetailView = ({ project, assets, onSelectAsset, onBack }) => (
  <div className="p-8 h-full flex flex-col animate-in slide-in-from-right-4 duration-300">
    <div className="flex items-center gap-4 mb-8">
      <button onClick={onBack} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
        <ChevronLeft size={24} />
      </button>
      <div>
        <h1 className="text-2xl font-bold text-white">{project.name}</h1>
        <p className="text-gray-400 text-sm">{project.assetsCount} fotografías • {project.client}</p>
      </div>
      <div className="ml-auto flex gap-3">
            <div className="bg-gray-800 flex items-center rounded-lg px-3 py-2 text-gray-400 border border-gray-700">
              <Search size={18} className="mr-2"/>
              <input type="text" placeholder="Buscar archivo..." className="bg-transparent outline-none text-sm w-48"/>
            </div>
            <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-700 flex items-center gap-2">
              <Share2 size={18} /> Compartir
            </button>
      </div>
    </div>

    <div className="flex gap-4 mb-6 text-sm overflow-x-auto pb-2 border-b border-gray-800">
      {['Todo', 'Selección (30)', 'Edición (12)', 'Finales (5)', 'Rechazadas'].map((tab, i) => (
        <button key={tab} className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${i === 2 ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'text-gray-400 hover:bg-gray-800'}`}>
          {tab}
        </button>
      ))}
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 overflow-y-auto pb-10">
      {assets.map((asset) => (
        <div 
          key={asset.id} 
          onClick={() => onSelectAsset(asset)}
          className="group relative bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-blue-500 cursor-pointer transition-all aspect-[4/5] hover:shadow-lg hover:-translate-y-1"
        >
          <img src={asset.preview} alt={asset.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-white font-medium text-sm truncate">{asset.name}</p>
                  <p className="text-gray-400 text-xs">{asset.versions.length > 0 ? `v${asset.versions.length}` : 'v1'}</p>
                </div>
                {asset.status === 'approved' && <CheckCircle size={18} className="text-green-500" />}
                {asset.status === 'changes_requested' && <MessageSquare size={18} className="text-yellow-500" />}
              </div>
          </div>
        </div>
      ))}
      <div className="border-2 border-dashed border-gray-700 rounded-lg flex flex-col items-center justify-center text-gray-500 hover:text-gray-300 hover:border-gray-500 hover:bg-gray-800/50 transition-all cursor-pointer aspect-[4/5]">
          <Plus size={32} className="mb-2"/>
          <span className="text-sm font-medium">Subir Fotos</span>
          <span className="text-xs">RAW, JPG, PNG</span>
      </div>
    </div>
  </div>
);

// 4. Vista Editor
const EditorView = ({ asset, onBack }) => {
  const [activeVersionId, setActiveVersionId] = useState(null);
  const [compareVersionId, setCompareVersionId] = useState(null);
  const [showComments, setShowComments] = useState(true);

  // Inicializar versiones al montar
  useEffect(() => {
    if(asset.versions.length > 0) {
      setActiveVersionId(asset.versions[asset.versions.length - 1].id);
      if(asset.versions.length > 1) {
        setCompareVersionId(asset.versions[asset.versions.length - 2].id);
      } else {
        setCompareVersionId(asset.versions[0].id);
      }
    }
  }, [asset]);

  const activeVer = asset.versions.find(v => v.id === activeVersionId) || { url: asset.preview };
  const compareVer = asset.versions.find(v => v.id === compareVersionId) || { url: asset.preview };
  const isComparing = activeVersionId !== compareVersionId && activeVersionId && compareVersionId;

  return (
    <div className="h-screen flex flex-col bg-gray-950 animate-in zoom-in-95 duration-200">
      {/* Toolbar */}
      <div className="h-16 border-b border-gray-800 bg-gray-900 flex items-center justify-between px-4 shrink-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div>
              <h2 className="text-white font-medium text-sm">{asset.name}</h2>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span className={`w-2 h-2 rounded-full ${asset.status === 'approved' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                {asset.status === 'approved' ? 'Aprobado' : 'En revisión'}
              </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
            <div className="flex bg-gray-800 rounded-lg p-1 border border-gray-700">
              <button className="px-3 py-1 rounded hover:bg-gray-700 text-xs text-gray-300 flex items-center gap-1">
                <Eye size={14}/> 100%
              </button>
              <div className="w-px bg-gray-700 mx-1"></div>
              <button 
                onClick={() => setShowComments(!showComments)}
                className={`px-3 py-1 rounded text-xs flex items-center gap-1 transition-colors ${showComments ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-gray-300'}`}
              >
                <MessageSquare size={14}/> Comentarios
              </button>
            </div>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Aprobar Versión
            </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Versiones */}
        <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col shrink-0">
          <div className="p-4 border-b border-gray-800">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Versiones</h3>
            <p className="text-gray-400 text-xs">Selecciona dos para comparar</p>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {asset.versions.length === 0 ? (
                <div className="p-4 text-center text-gray-500 text-sm">No hay historial.</div>
              ) : (
                asset.versions.map((ver) => (
                  <div 
                    key={ver.id} 
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${activeVersionId === ver.id ? 'bg-blue-900/20 border-blue-500/50' : 'bg-gray-800 border-gray-700 hover:border-gray-600'}`}
                    onClick={() => setActiveVersionId(ver.id)}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className={`text-sm font-bold ${activeVersionId === ver.id ? 'text-blue-400' : 'text-gray-300'}`}>
                        {ver.id.toUpperCase()}
                      </span>
                      {ver.id === 'v3' && <span className="text-[10px] bg-blue-500 text-white px-1 rounded">Actual</span>}
                    </div>
                    <p className="text-xs text-gray-400 mb-2">{ver.label}</p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 text-[10px] text-gray-500">
                        <Clock size={10} /> {ver.date}
                      </div>
                      {activeVersionId !== ver.id && (
                        <button 
                            onClick={(e) => { e.stopPropagation(); setCompareVersionId(ver.id); }}
                            className={`text-[10px] px-2 py-0.5 rounded border transition-colors ${compareVersionId === ver.id ? 'bg-purple-600 text-white border-purple-600' : 'text-gray-400 border-gray-600 hover:border-gray-400 hover:text-white'}`}
                        >
                            {compareVersionId === ver.id ? 'Comparando' : 'Comparar'}
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
          </div>
          <div className="p-4 border-t border-gray-800">
              <button className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs rounded-lg flex items-center justify-center gap-2 border border-gray-700 border-dashed">
                <GitBranch size={14}/> Crear Nueva Rama
              </button>
          </div>
        </div>

        {/* Canvas Central */}
        <div className="flex-1 bg-gray-950 relative flex items-center justify-center p-8 overflow-hidden">
          {asset.versions.length === 0 ? (
            <img src={asset.preview} alt="Main" className="max-w-full max-h-full object-contain shadow-2xl" />
          ) : (
            <div className="relative w-full h-full max-w-4xl max-h-[80vh] mx-auto shadow-2xl border border-gray-800 bg-black/50 backdrop-blur-sm">
              {isComparing ? (
                <CompareSlider leftImage={compareVer.url} rightImage={activeVer.url} />
              ) : (
                <div className="relative w-full h-full">
                  <img src={activeVer.url} alt="Active" className="w-full h-full object-contain" />
                  {showComments && asset.comments.map(c => (
                    <div 
                      key={c.id}
                      className={`absolute w-6 h-6 -ml-3 -mt-3 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-[10px] font-bold cursor-pointer hover:scale-110 transition-transform ${c.resolved ? 'bg-green-500' : 'bg-red-500 text-white'}`}
                      style={{ left: `${c.x}%`, top: `${c.y}%` }}
                      title={c.text}
                    >
                      {c.id}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          
          {isComparing && (
              <div className="absolute bottom-6 bg-black/70 backdrop-blur-md text-white text-xs px-4 py-2 rounded-full flex gap-4 border border-gray-700 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-white/20 border border-white rounded-sm"></div>
                  <span className="text-gray-300">Izquierda: {compareVersionId.toUpperCase()}</span>
                </div>
                <div className="w-px bg-gray-600"></div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-white rounded-sm"></div>
                  <span className="font-bold">Derecha: {activeVersionId.toUpperCase()}</span>
                </div>
              </div>
          )}
        </div>

        {/* Panel Comentarios */}
        {showComments && (
          <div className="w-80 bg-gray-900 border-l border-gray-800 flex flex-col shrink-0 animate-in slide-in-from-right-10">
              <div className="p-4 border-b border-gray-800 flex justify-between items-center">
                <h3 className="text-sm font-bold text-white">Comentarios</h3>
                <span className="text-xs bg-gray-800 px-2 py-1 rounded text-gray-400">{asset.comments.length}</span>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {asset.comments.length === 0 ? (
                  <div className="text-center mt-10 text-gray-500 text-sm">
                    <MessageSquare size={32} className="mx-auto mb-2 opacity-50"/>
                    <p>No hay comentarios aún.</p>
                  </div>
                ) : (
                  asset.comments.map(comment => (
                    <div key={comment.id} className={`p-3 rounded-lg border ${comment.resolved ? 'bg-gray-800/50 border-gray-700 opacity-70' : 'bg-gray-800 border-gray-600'}`}>
                        <div className="flex justify-between items-start mb-1">
                          <div className="flex items-center gap-2">
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${comment.resolved ? 'bg-green-600' : 'bg-red-500'}`}>
                                {comment.id}
                              </div>
                              <span className="text-xs font-bold text-gray-300">{comment.user}</span>
                          </div>
                          <span className="text-[10px] text-gray-500">2h</span>
                        </div>
                        <p className="text-sm text-gray-300 mt-1 leading-snug">{comment.text}</p>
                        
                        <div className="mt-3 flex gap-2">
                          {!comment.resolved && (
                            <button className="text-xs bg-gray-700 hover:bg-gray-600 text-white px-2 py-1 rounded w-full transition-colors">
                              Resolver
                            </button>
                          )}
                        </div>
                    </div>
                  ))
                )}
                
                <div className="pt-4 mt-4 border-t border-gray-800">
                    <textarea 
                      placeholder="Escribe un comentario..." 
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none h-24"
                    ></textarea>
                    <button className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg transition-colors">
                      Publicar Feedback
                    </button>
                </div>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- APP PRINCIPAL ---

const App = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedAsset, setSelectedAsset] = useState(null);

  // Manejadores de navegación seguros
  const handleSelectProject = (project) => {
    setSelectedProject(project);
    setActiveView('project');
  };

  const handleSelectAsset = (asset) => {
    setSelectedAsset(asset);
    setActiveView('editor');
  };

  const handleBack = () => {
    if (activeView === 'editor') setActiveView('project');
    else if (activeView === 'project') setActiveView('dashboard');
  };

  const handleGoHome = () => {
    setActiveView('dashboard');
    setSelectedProject(null);
    setSelectedAsset(null);
  }

  return (
    <div className="flex h-screen bg-gray-950 text-gray-200 font-sans">
      {/* Sidebar Global */}
      <aside className="w-20 bg-black border-r border-gray-800 flex flex-col items-center py-6 shrink-0 z-20">
        <div 
          onClick={handleGoHome}
          className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-8 shadow-lg shadow-blue-900/50 cursor-pointer hover:scale-105 transition-transform"
        >
          <Camera className="text-white" size={24} />
        </div>
        
        <nav className="flex flex-col gap-6 w-full">
          {[
            { id: 'dashboard', icon: Layout, label: 'Inicio' },
            { id: 'projects', icon: Layers, label: 'Proyectos' },
            { id: 'team', icon: Users, label: 'Equipo' },
            { id: 'notifications', icon: Bell, label: 'Alertas' },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => {
                // Ahora tanto 'dashboard' como 'projects' te llevan al inicio para evitar confusión
                if (item.id === 'dashboard' || item.id === 'projects') {
                  handleGoHome();
                }
              }}
              className={`w-full h-12 flex items-center justify-center relative group transition-colors ${activeView === item.id || (activeView !== 'dashboard' && item.id === 'projects') ? 'text-blue-400' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
            >
              <item.icon size={24} strokeWidth={1.5} />
              {activeView === 'dashboard' && item.id === 'dashboard' && <div className="absolute right-0 top-2 bottom-2 w-1 bg-blue-500 rounded-l-full"></div>}
              
              {/* Tooltip */}
              <div className="absolute left-16 bg-gray-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-gray-700 z-50">
                {item.label}
              </div>
            </button>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-6">
          <button className="text-gray-500 hover:text-white transition-colors"><Settings size={24} strokeWidth={1.5} /></button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 border-2 border-black cursor-pointer"></div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative bg-gray-950">
        {activeView === 'dashboard' && (
          <DashboardView 
            projects={MOCK_PROJECTS} 
            onSelectProject={handleSelectProject} 
          />
        )}
        
        {activeView === 'project' && selectedProject && (
          <ProjectDetailView 
            project={selectedProject} 
            assets={MOCK_ASSETS} 
            onSelectAsset={handleSelectAsset}
            onBack={handleBack}
          />
        )}
        
        {activeView === 'editor' && selectedAsset && (
          <EditorView 
            asset={selectedAsset} 
            onBack={handleBack}
          />
        )}
      </main>
    </div>
  );
};

export default App;