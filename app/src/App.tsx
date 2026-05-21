import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Database, 
  Plus, 
  Trash2, 
  Edit3, 
  BarChart3, 
  Book, 
  User, 
  FileText, 
  BookOpen,
  X,
  ChevronRight,
  Loader2,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = 'http://localhost:4000/api';

interface Entity {
  id: number;
  type: string;
  title: string;
  author: string;
  venue: string;
  year: number;
  volume?: string;
  pages?: string;
  key?: string;
}

interface ReportData {
  totalInstances: number;
  countByType: Record<string, number>;
  countByYear: Record<string, number>;
  totalAuthors: number;
  totalVenues: number;
  lastUpdated: string;
}

function App() {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [report, setReport] = useState<ReportData | null>(null);
  const [activeTab, setActiveTab] = useState<'entities' | 'reports'>('entities');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEntities = entities.filter(entity => {
    const term = searchTerm.toLowerCase();
    return (
      entity.title?.toLowerCase().includes(term) ||
      entity.author?.toLowerCase().includes(term) ||
      entity.venue?.toLowerCase().includes(term) ||
      entity.key?.toLowerCase().includes(term) ||
      entity.type?.toLowerCase().includes(term) ||
      entity.year?.toString().includes(term)
    );
  });
  const [currentEntity, setCurrentEntity] = useState<Partial<Entity>>({
    type: 'ArticuloJournal',
    title: '',
    author: '',
    venue: '',
    year: new Date().getFullYear(),
    volume: '',
    pages: '',
    key: ''
  });
  const [customQuery, setCustomQuery] = useState("SELECT ?titulo ?año WHERE {\n  ?x rdf:type :Publicacion .\n  ?x :titulo ?titulo .\n  ?x :año ?año .\n}");
  const [sparqlResults, setSparqlResults] = useState<any>(null);
  const [sparqlError, setSparqlError] = useState<string | null>(null);
  const [sparqlLoading, setSparqlLoading] = useState(false);

  const handleSparqlQuery = async () => {
    try {
      setSparqlLoading(true);
      setSparqlError(null);
      const res = await axios.post(`${API_URL}/sparql`, { query: customQuery });
      setSparqlResults(res.data);
    } catch (error: any) {
      console.error('Error in SPARQL query:', error);
      const msg = error?.response?.data?.error || 'Error al ejecutar la consulta SPARQL.';
      setSparqlError(msg);
      setSparqlResults(null);
    } finally {
      setSparqlLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const [entitiesRes, reportRes] = await Promise.all([
        axios.get(`${API_URL}/entities`),
        axios.get(`${API_URL}/reports`)
      ]);
      setEntities(entitiesRes.data);
      setReport(reportRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentEntity.id) {
        await axios.put(`${API_URL}/entities/${currentEntity.id}`, currentEntity);
      } else {
        await axios.post(`${API_URL}/entities`, currentEntity);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving entity:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Estás seguro de eliminar esta publicación?')) {
      try {
        await axios.delete(`${API_URL}/entities/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting entity:', error);
      }
    }
  };

  const openEdit = (entity: Entity) => {
    setCurrentEntity(entity);
    setIsModalOpen(true);
  };

  const openAdd = () => {
    setCurrentEntity({ 
      type: 'ArticuloJournal', 
      title: '', 
      author: '', 
      venue: '', 
      year: new Date().getFullYear(), 
      volume: '', 
      pages: '', 
      key: '' 
    });
    setIsModalOpen(true);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 glass border-r border-white/5 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3 text-brand-500">
            <Database className="w-8 h-8" />
            <h1 className="font-bold text-xl tracking-tight text-white">DBLP OntoSystem</h1>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          <button 
            onClick={() => setActiveTab('entities')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'entities' ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <BookOpen className="w-5 h-5" />
            Publicaciones
          </button>
          <button 
            onClick={() => setActiveTab('reports')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'reports' ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <BarChart3 className="w-5 h-5" />
            Ontología & SPARQL
          </button>
        </nav>

        <div className="p-4 mt-auto">
          <div className="p-4 rounded-xl bg-white/5 text-xs text-slate-500">
            <p>Web Semántica - Act 8</p>
            <p className="mt-1">Dra. Mireya Tovar Vidal</p>
            <p className="mt-1 font-mono text-[10px]">Ontología DBLP v1.0</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 relative">
        <div className="max-w-5xl mx-auto">
          <header className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                {activeTab === 'entities' ? 'Gestión de Publicaciones' : 'Panel Ontológico'}
              </h2>
              <p className="text-slate-400">
                {activeTab === 'entities' ? 'Altas, Bajas, Cambios de artículos científicos de DBLP.' : 'Métricas y validación semántica mediante consultas SPARQL.'}
              </p>
            </div>
            {activeTab === 'entities' && (
              <button 
                onClick={openAdd}
                className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg shadow-brand-500/25 active:scale-95"
              >
                <Plus className="w-5 h-5" />
                Nueva Publicación
              </button>
            )}
          </header>

          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
              <Loader2 className="w-10 h-10 animate-spin mb-4" />
              <p>Cargando datos del sistema...</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {activeTab === 'entities' ? (
                <motion.div 
                  key="entities"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="glass rounded-2xl overflow-hidden shadow-2xl border border-white/5"
                >
                  <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Buscar por autor, coautor, título, revista, año..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 focus:border-brand-500 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-slate-500 outline-none transition-all"
                      />
                    </div>
                    {searchTerm && (
                      <button 
                        onClick={() => setSearchTerm('')}
                        className="text-xs text-slate-400 hover:text-white transition-colors"
                      >
                        Limpiar Filtro
                      </button>
                    )}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                      <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Clase</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Clave</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Título de la Publicación</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Autores</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Revista o Congreso (Venue)</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">Año</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {filteredEntities.map(entity => (
                          <tr key={entity.id} className="hover:bg-white/[0.02] transition-colors group">
                            <td className="px-6 py-5">
                              <span className="bg-brand-500/10 text-brand-400 text-xs font-medium px-2.5 py-1 rounded-full border border-brand-500/20">
                                {entity.type === 'ArticuloJournal' ? 'Journal' : entity.type === 'ArticuloConferencia' ? 'Conference' : entity.type}
                              </span>
                            </td>
                            <td className="px-6 py-5 font-mono text-xs text-slate-400">{entity.key}</td>
                            <td className="px-6 py-5 font-semibold text-white max-w-xs truncate" title={entity.title}>{entity.title}</td>
                            <td className="px-6 py-5 text-slate-400 text-xs max-w-xs truncate" title={entity.author}>{entity.author}</td>
                            <td className="px-6 py-5 text-slate-400 text-xs max-w-xs truncate" title={entity.venue}>{entity.venue}</td>
                            <td className="px-6 py-5 text-center font-mono text-brand-400">{entity.year}</td>
                            <td className="px-6 py-5">
                              <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                  onClick={() => openEdit(entity)}
                                  className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleDelete(entity.id)}
                                  className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {filteredEntities.length === 0 && (
                    <div className="p-12 text-center text-slate-500">
                      <p>{entities.length === 0 ? 'No hay publicaciones registradas aún.' : 'No se encontraron publicaciones con el filtro ingresado.'}</p>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  key="reports"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  <div className="glass p-8 rounded-2xl flex flex-col gap-4 border border-white/5">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Total Publicaciones</p>
                      <h3 className="text-4xl font-bold text-white mt-1">{report?.totalInstances}</h3>
                    </div>
                  </div>

                  <div className="glass p-8 rounded-2xl flex flex-col gap-4 border border-white/5">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Autores Únicos</p>
                      <h3 className="text-4xl font-bold text-white mt-1">{report?.totalAuthors}</h3>
                    </div>
                  </div>

                  <div className="glass p-8 rounded-2xl flex flex-col gap-4 border border-white/5">
                    <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center text-brand-400">
                      <Book className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Revistas / Congresos</p>
                      <h3 className="text-4xl font-bold text-white mt-1">{report?.totalVenues}</h3>
                    </div>
                  </div>

                  <div className="glass p-8 rounded-2xl md:col-span-2 lg:col-span-3 border border-white/5">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-lg font-bold text-white">Consultas SPARQL y Validación Semántica</h4>
                      <div className="flex gap-2">
                        <button 
                          onClick={handleSparqlQuery}
                          className="text-xs bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white px-4 py-2 rounded-lg border border-emerald-500/30 transition-all flex items-center gap-2"
                        >
                          <Loader2 className={`w-3 h-3 ${sparqlLoading ? 'animate-spin' : ''}`} />
                          Ejecutar Consulta
                        </button>
                        <button 
                          disabled={loading}
                          onClick={() => window.open(`${API_URL}/download-owl`)}
                          className="text-xs px-4 py-2 rounded-lg border bg-brand-500 text-white border-brand-500 shadow-lg shadow-brand-500/20 hover:bg-brand-600 transition-all flex items-center gap-2"
                        >
                          <Database className="w-3 h-3" />
                          Descargar OWL
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Preguntas de Competencia (DBLP)</label>
                          <div className="grid grid-cols-1 gap-2">
                            {[
                              { q: "PC1: Listado de publicaciones y año", sparql: "SELECT ?titulo ?año WHERE {\n  ?x rdf:type :Publicacion .\n  ?x :titulo ?titulo .\n  ?x :año ?año .\n}" },
                              { q: "PC2: Artículos con sus autores", sparql: "SELECT ?titulo ?nombreAutor WHERE {\n  ?x rdf:type :Publicacion .\n  ?x :titulo ?titulo .\n  ?x :tieneAutor ?autor .\n  ?autor :nombre ?nombreAutor .\n}" },
                              { q: "PC3: Artículos publicados en revistas o conferencias", sparql: "SELECT ?titulo ?nombreVenue WHERE {\n  ?x rdf:type :Publicacion .\n  ?x :titulo ?titulo .\n  ?x :publicadoEn ?venue .\n  ?venue :nombre ?nombreVenue .\n}" },
                              { q: "PC4: Artículos publicados después del 2025", sparql: "SELECT ?titulo ?año WHERE {\n  ?x rdf:type :Publicacion .\n  ?x :titulo ?titulo .\n  ?x :año ?año .\n  FILTER (?año > 2025)\n}" },
                              { q: "PC5: Listado de todos los autores", sparql: "SELECT ?nombreAutor WHERE {\n  ?autor rdf:type :Autor .\n  ?autor :nombre ?nombreAutor .\n}" },
                              { q: "PC6: Artículos de 'Ana Laura Lezama Sánchez'", sparql: "SELECT ?titulo ?año WHERE {\n  ?x rdf:type :Publicacion .\n  ?x :titulo ?titulo .\n  ?x :año ?año .\n  ?x :tieneAutor ?autor .\n  ?autor :nombre \"Ana Laura Lezama Sánchez\" .\n}" },
                              { q: "PC7: Coautores de 'Mireya Tovar Vidal'", sparql: "SELECT ?coautor ?publicacion WHERE {\n  ?x rdf:type :Publicacion .\n  ?x :titulo ?publicacion .\n  ?x :tieneAutor ?autor1 .\n  ?autor1 :nombre \"Mireya Tovar Vidal\" .\n  ?x :tieneAutor ?autor2 .\n  ?autor2 :nombre ?coautor .\n  FILTER (?coautor != \"Mireya Tovar Vidal\")\n}" }
                            ].map((item, idx) => (
                              <button 
                                key={idx}
                                onClick={() => setCustomQuery(item.sparql)}
                                className="text-left p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-500/50 text-xs text-slate-400 hover:text-white transition-all"
                              >
                                {item.q}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Editor SPARQL (Personalizado)</label>
                          <textarea 
                            value={customQuery}
                            onChange={(e) => setCustomQuery(e.target.value)}
                            className="w-full h-36 bg-black/40 border border-white/10 rounded-xl p-4 text-brand-300 font-mono text-xs outline-none focus:border-brand-500 transition-colors"
                            placeholder="Escribe tu consulta SPARQL aquí..."
                          />
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Resultados de Validación</label>
                        <div className="flex-1 glass rounded-xl border border-white/10 overflow-hidden flex flex-col min-h-[300px]">
                          {sparqlResults ? (
                            <div className="overflow-auto max-h-[440px]">
                              <table className="w-full text-left text-xs">
                                <thead className="text-slate-500 border-b border-white/5 bg-white/5 sticky top-0">
                                  <tr>
                                    {sparqlResults.head.vars.map((v: string) => (
                                      <th key={v} className="px-4 py-3 font-bold uppercase">{v}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                  {sparqlResults.results.bindings.map((row: any, i: number) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors">
                                      {sparqlResults.head.vars.map((v: string) => (
                                        <td key={v} className="px-4 py-3">
                                          <span className={row[v]?.type === 'uri' ? 'text-blue-400' : 'text-white'}>
                                            {row[v]?.value}
                                          </span>
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-slate-600 p-8 text-center">
                              <Database className="w-12 h-12 mb-4 opacity-20" />
                              <p className="text-sm">Selecciona una consulta SPARQL y haz clic en "Ejecutar Consulta" para validar los datos ontológicos.</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 p-4 rounded-xl bg-brand-500/5 border border-brand-500/20">
                      <p className="text-[10px] text-brand-400/80 leading-relaxed">
                        <strong>Nota de Consistencia Semántica:</strong> Las consultas simulan el endpoint de SPARQL ejecutándose directamente sobre la base de conocimiento en OWL 2. Al agregar o modificar publicaciones, el sistema regenera automáticamente el archivo RDF/XML garantizando la integridad de las relaciones y jerarquías (ej. la transitividad de autores y la pertenencia a las subclases de Publicación).
                      </p>
                    </div>
                  </div>


                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </main>

      {/* Modal Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass rounded-3xl shadow-2xl p-8 border border-white/10"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-white">
                  {currentEntity.id ? 'Editar Publicación' : 'Nueva Publicación'}
                </h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Clase / Tipo</label>
                    <select 
                      value={currentEntity.type}
                      onChange={e => setCurrentEntity({...currentEntity, type: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-500 outline-none transition-colors"
                    >
                      <option value="ArticuloJournal" className="bg-slate-900">Revista (Journal)</option>
                      <option value="ArticuloConferencia" className="bg-slate-900">Congreso (Conference)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Clave DBLP</label>
                    <input 
                      type="text"
                      required
                      value={currentEntity.key || ''}
                      onChange={e => setCurrentEntity({...currentEntity, key: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-500 outline-none transition-colors font-mono"
                      placeholder="Ej. j64 o c42"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Título de la Publicación</label>
                  <input 
                    type="text"
                    required
                    value={currentEntity.title || ''}
                    onChange={e => setCurrentEntity({...currentEntity, title: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-500 outline-none transition-colors placeholder:text-slate-600"
                    placeholder="Ej. Evaluation of GRU with Attention..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Autores (separados por comas)</label>
                  <input 
                    type="text"
                    required
                    value={currentEntity.author || ''}
                    onChange={e => setCurrentEntity({...currentEntity, author: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-500 outline-none transition-colors placeholder:text-slate-600"
                    placeholder="Ej. Ana Laura Lezama Sánchez, Mireya Tovar Vidal"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Revista / Conferencia (Venue)</label>
                  <input 
                    type="text"
                    required
                    value={currentEntity.venue || ''}
                    onChange={e => setCurrentEntity({...currentEntity, venue: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-500 outline-none transition-colors placeholder:text-slate-600"
                    placeholder="Ej. Computación y Sistemas (CyS)"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Año</label>
                    <input 
                      type="number"
                      required
                      value={currentEntity.year || new Date().getFullYear()}
                      onChange={e => setCurrentEntity({...currentEntity, year: parseInt(e.target.value)})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-500 outline-none transition-colors font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Volumen</label>
                    <input 
                      type="text"
                      value={currentEntity.volume || ''}
                      onChange={e => setCurrentEntity({...currentEntity, volume: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-500 outline-none transition-colors font-mono"
                      placeholder="Ej. 30(1)"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Páginas</label>
                    <input 
                      type="text"
                      value={currentEntity.pages || ''}
                      onChange={e => setCurrentEntity({...currentEntity, pages: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-500 outline-none transition-colors font-mono"
                      placeholder="Ej. 1-15"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white font-semibold py-4 rounded-2xl transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-[2] bg-brand-500 hover:bg-brand-600 text-white font-semibold py-4 rounded-2xl transition-all shadow-lg shadow-brand-500/25 active:scale-95"
                  >
                    Guardar Cambios
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
