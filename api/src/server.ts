import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;
const DATA_FILE = path.join(__dirname, '../data.json');
const OWL_FILE = path.join(__dirname, '../library.owl');

app.use(cors());
app.use(express.json());

// XML escaping helper
const escapeXml = (unsafe: string) => {
    if (!unsafe) return '';
    return unsafe.replace(/[<>&'"]/g, (c) => {
        switch (c) {
            case '<': return '&lt;';
            case '>': return '&gt;';
            case '&': return '&amp;';
            case '\'': return '&apos;';
            case '"': return '&quot;';
            default: return c;
        }
    });
};

// Initial data if file doesn't exist (DBLP articles)
if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
        entities: [
            {
                id: 1,
                type: 'ArticuloJournal',
                title: 'Comparative Analysis of Machine Learning and Deep Learning Models for Harassment and Discrimination Detection in Text',
                author: 'Ana Laura Lezama Sánchez, Mireya Tovar Vidal',
                venue: 'Computación y Sistemas (CyS)',
                year: 2026,
                volume: '30(1)',
                pages: '1-15',
                key: 'j64'
            },
            {
                id: 2,
                type: 'ArticuloJournal',
                title: 'Evaluation of GRU with Attention and DistilBERT in Text Classification Tasks',
                author: 'Ana Laura Lezama Sánchez, Mireya Tovar Vidal',
                venue: 'Int. J. Comb. Optim. Probl. Informatics',
                year: 2026,
                volume: '17(2)',
                pages: '55-61',
                key: 'j63'
            },
            {
                id: 3,
                type: 'ArticuloJournal',
                title: 'Detection of Depression Using Depression Indicators',
                author: 'Erick Barrios González, Mireya Tovar Vidal, Meliza Contreras González',
                venue: 'Computación y Sistemas (CyS)',
                year: 2025,
                volume: '29(1)',
                pages: '135-143',
                key: 'j62'
            },
            {
                id: 4,
                type: 'ArticuloConferencia',
                title: 'Synthetic Corpus of Emotions for Detection of Depression in Social Networks',
                author: 'Erick Barrios González, Mireya Tovar Vidal, María Teresa Torrijos Muñoz',
                venue: 'MCPR 2025',
                year: 2025,
                volume: '',
                pages: '133-143',
                key: 'c42'
            },
            {
                id: 5,
                type: 'ArticuloConferencia',
                title: 'Multi-label Classification of Texts on Harassment and Discrimination with Neural Networks',
                author: 'Ana Laura Lezama Sánchez, Mireya Tovar Vidal',
                venue: 'MCPR 2025',
                year: 2025,
                volume: '',
                pages: '165-174',
                key: 'c41'
            }
        ],
        classes: ['ArticuloJournal', 'ArticuloConferencia', 'Autor', 'RevistaConferencia'],
        properties: ['titulo', 'autor', 'venue', 'año', 'volumen', 'paginas', 'key']
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

// Function to generate OWL from data.json
const updateOWL = (data: any) => {
    let owlContent = `<?xml version="1.0"?>
<rdf:RDF xmlns="http://www.semanticweb.org/ontologies/dblp#"
     xml:base="http://www.semanticweb.org/ontologies/dblp"
     xmlns:owl="http://www.w3.org/2002/07/owl#"
     xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
     xmlns:xml="http://www.w3.org/XML/1998/namespace"
     xmlns:xsd="http://www.w3.org/2001/XMLSchema#"
     xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#">
    <owl:Ontology rdf:about="http://www.semanticweb.org/ontologies/dblp"/>

    <!-- Classes -->
    <owl:Class rdf:about="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
    <owl:Class rdf:about="http://www.semanticweb.org/ontologies/dblp#ArticuloJournal">
        <rdfs:subClassOf rdf:resource="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
    </owl:Class>
    <owl:Class rdf:about="http://www.semanticweb.org/ontologies/dblp#ArticuloConferencia">
        <rdfs:subClassOf rdf:resource="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
    </owl:Class>
    <owl:Class rdf:about="http://www.semanticweb.org/ontologies/dblp#Autor"/>
    <owl:Class rdf:about="http://www.semanticweb.org/ontologies/dblp#RevistaConferencia"/>

    <!-- Datatype Properties -->
    <owl:DatatypeProperty rdf:about="http://www.semanticweb.org/ontologies/dblp#titulo">
        <rdfs:domain rdf:resource="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
        <rdfs:range rdf:resource="http://www.w3.org/2001/XMLSchema#string"/>
    </owl:DatatypeProperty>
    <owl:DatatypeProperty rdf:about="http://www.semanticweb.org/ontologies/dblp#año">
        <rdfs:domain rdf:resource="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
        <rdfs:range rdf:resource="http://www.w3.org/2001/XMLSchema#integer"/>
    </owl:DatatypeProperty>
    <owl:DatatypeProperty rdf:about="http://www.semanticweb.org/ontologies/dblp#volumen">
        <rdfs:domain rdf:resource="http://www.semanticweb.org/ontologies/dblp#ArticuloJournal"/>
        <rdfs:range rdf:resource="http://www.w3.org/2001/XMLSchema#string"/>
    </owl:DatatypeProperty>
    <owl:DatatypeProperty rdf:about="http://www.semanticweb.org/ontologies/dblp#paginas">
        <rdfs:domain rdf:resource="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
        <rdfs:range rdf:resource="http://www.w3.org/2001/XMLSchema#string"/>
    </owl:DatatypeProperty>
    <owl:DatatypeProperty rdf:about="http://www.semanticweb.org/ontologies/dblp#clave">
        <rdfs:domain rdf:resource="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
        <rdfs:range rdf:resource="http://www.w3.org/2001/XMLSchema#string"/>
    </owl:DatatypeProperty>
    <owl:DatatypeProperty rdf:about="http://www.semanticweb.org/ontologies/dblp#nombre">
        <rdfs:domain>
            <owl:Class>
                <owl:unionOf rdf:parseType="Collection">
                    <owl:Class rdf:about="http://www.semanticweb.org/ontologies/dblp#Autor"/>
                    <owl:Class rdf:about="http://www.semanticweb.org/ontologies/dblp#RevistaConferencia"/>
                </owl:unionOf>
            </owl:Class>
        </rdfs:domain>
        <rdfs:range rdf:resource="http://www.w3.org/2001/XMLSchema#string"/>
    </owl:DatatypeProperty>
    
    <!-- Object Properties -->
    <owl:ObjectProperty rdf:about="http://www.semanticweb.org/ontologies/dblp#tieneAutor">
        <rdfs:domain rdf:resource="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
        <rdfs:range rdf:resource="http://www.semanticweb.org/ontologies/dblp#Autor"/>
    </owl:ObjectProperty>
    <owl:ObjectProperty rdf:about="http://www.semanticweb.org/ontologies/dblp#publicadoEn">
        <rdfs:domain rdf:resource="http://www.semanticweb.org/ontologies/dblp#Publicacion"/>
        <rdfs:range rdf:resource="http://www.semanticweb.org/ontologies/dblp#RevistaConferencia"/>
    </owl:ObjectProperty>
`;

    data.entities.forEach((e: any) => {
        if (e.type === 'ArticuloJournal' || e.type === 'ArticuloConferencia') {
            const id = e.key ? e.key.replace(/\s+/g, '') : `pub_${e.id}`;
            owlContent += `
    <owl:NamedIndividual rdf:about="http://www.semanticweb.org/ontologies/dblp#${id}">
        <rdf:type rdf:resource="http://www.semanticweb.org/ontologies/dblp#${e.type}"/>
        <titulo>${escapeXml(e.title)}</titulo>
        <año rdf:datatype="http://www.w3.org/2001/XMLSchema#integer">${e.year}</año>`;
            
            if (e.volume) {
                owlContent += `\n        <volumen>${escapeXml(e.volume)}</volumen>`;
            }
            if (e.pages) {
                owlContent += `\n        <paginas>${escapeXml(e.pages)}</paginas>`;
            }
            if (e.key) {
                owlContent += `\n        <clave>${escapeXml(e.key)}</clave>`;
            }
            
            if (e.venue) {
                const venueId = e.venue.replace(/[^a-zA-Z0-9]/g, '');
                owlContent += `\n        <publicadoEn rdf:resource="http://www.semanticweb.org/ontologies/dblp#${venueId}"/>`;
            }
            
            if (e.author) {
                const authorNames = e.author.split(',').map((s: string) => s.trim());
                authorNames.forEach((authorName: string) => {
                    const authorId = authorName.replace(/[^a-zA-Z0-9]/g, '');
                    owlContent += `\n        <tieneAutor rdf:resource="http://www.semanticweb.org/ontologies/dblp#${authorId}"/>`;
                });
            }
            
            owlContent += `\n    </owl:NamedIndividual>`;
        } else {
            // Direct entry for custom classes if needed (e.g. Autor, RevistaConferencia)
            const id = e.title ? e.title.replace(/[^a-zA-Z0-9]/g, '') : `ent_${e.id}`;
            owlContent += `
    <owl:NamedIndividual rdf:about="http://www.semanticweb.org/ontologies/dblp#${id}">
        <rdf:type rdf:resource="http://www.semanticweb.org/ontologies/dblp#${e.type}"/>
        <nombre>${escapeXml(e.title)}</nombre>
    </owl:NamedIndividual>`;
        }
    });

    // Generate Autor individuals
    const allAuthors = new Set<string>();
    data.entities.forEach((e: any) => {
        if (e.author && (e.type === 'ArticuloJournal' || e.type === 'ArticuloConferencia')) {
            e.author.split(',').map((s: string) => s.trim()).forEach((a: string) => {
                if (a) allAuthors.add(a);
            });
        }
    });
    allAuthors.forEach((authorName: string) => {
        const authorId = authorName.replace(/[^a-zA-Z0-9]/g, '');
        owlContent += `
    <owl:NamedIndividual rdf:about="http://www.semanticweb.org/ontologies/dblp#${authorId}">
        <rdf:type rdf:resource="http://www.semanticweb.org/ontologies/dblp#Autor"/>
        <nombre>${escapeXml(authorName)}</nombre>
    </owl:NamedIndividual>`;
    });

    // Generate RevistaConferencia individuals
    const allVenues = new Set<string>();
    data.entities.forEach((e: any) => {
        if (e.venue && (e.type === 'ArticuloJournal' || e.type === 'ArticuloConferencia')) {
            allVenues.add(e.venue.trim());
        }
    });
    allVenues.forEach((venueName: string) => {
        const venueId = venueName.replace(/[^a-zA-Z0-9]/g, '');
        owlContent += `
    <owl:NamedIndividual rdf:about="http://www.semanticweb.org/ontologies/dblp#${venueId}">
        <rdf:type rdf:resource="http://www.semanticweb.org/ontologies/dblp#RevistaConferencia"/>
        <nombre>${escapeXml(venueName)}</nombre>
    </owl:NamedIndividual>`;
    });

    owlContent += `\n</rdf:RDF>`;
    fs.writeFileSync(OWL_FILE, owlContent);
};

// Initial OWL write
try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    updateOWL(data);
} catch (e) {
    console.error('Error writing initial OWL:', e);
}

// Get all entities
app.get('/api/entities', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    res.json(data.entities);
});

// Create entity (Alta)
app.post('/api/entities', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    const newEntity = { ...req.body, id: Date.now() };
    data.entities.push(newEntity);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    updateOWL(data);
    res.status(201).json(newEntity);
});

// Update entity (Cambio)
app.put('/api/entities/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    const index = data.entities.findIndex((e: any) => e.id === parseInt(req.params.id));
    if (index !== -1) {
        data.entities[index] = { ...data.entities[index], ...req.body };
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        updateOWL(data);
        res.json(data.entities[index]);
    } else {
        res.status(404).json({ message: 'Not found' });
    }
});

// Delete entity (Baja)
app.delete('/api/entities/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    data.entities = data.entities.filter((e: any) => e.id !== parseInt(req.params.id));
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    updateOWL(data);
    res.status(204).send();
});

// Reports (Consultas avanzadas)
app.get('/api/reports', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    const totalInstances = data.entities.length;
    
    const countByType = data.entities.reduce((acc: any, e: any) => {
        acc[e.type] = (acc[e.type] || 0) + 1;
        return acc;
    }, {});

    const countByYear = data.entities.reduce((acc: any, e: any) => {
        acc[e.year] = (acc[e.year] || 0) + 1;
        return acc;
    }, {});

    const allAuthors = new Set<string>();
    data.entities.forEach((e: any) => {
        if (e.author) {
            e.author.split(',').map((s: string) => s.trim()).forEach((a: string) => {
                if (a) allAuthors.add(a);
            });
        }
    });

    const allVenues = new Set<string>();
    data.entities.forEach((e: any) => {
        if (e.venue) {
            allVenues.add(e.venue.trim());
        }
    });
    
    res.json({
        totalInstances,
        countByType,
        countByYear,
        totalAuthors: allAuthors.size,
        totalVenues: allVenues.size,
        lastUpdated: new Date().toISOString()
    });
});

// SPARQL Simulation for Competency Questions (DBLP articles)
app.post('/api/sparql', (req, res) => {
    try {
        const { query } = req.body;

        if (!query || typeof query !== 'string' || query.trim() === '') {
            return res.status(400).json({ error: 'Consulta SPARQL vacía o inválida.' });
        }

        const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

        let vars: string[] = [];
        let results: any[] = [];

        const authorMatch = query.match(/:nombre\s+"([^"]+)"/) || query.match(/=\s*"([^"]+)"/);
        const coauthorMatch = query.includes('?coautor') && query.match(/:nombre\s+"([^"]+)"/);

        // PC7: Coautores de un autor específico
        if (coauthorMatch) {
            const targetAuthor = coauthorMatch[1];
            vars = ["coautor", "publicacion"];
            data.entities.forEach((e: any) => {
                if (e.author) {
                    const authorNames = e.author.split(',').map((s: string) => s.trim());
                    if (authorNames.includes(targetAuthor)) {
                        authorNames.forEach((author: string) => {
                            if (author !== targetAuthor) {
                                results.push({
                                    coautor: { type: "literal", value: author },
                                    publicacion: { type: "literal", value: e.title }
                                });
                            }
                        });
                    }
                }
            });

        // PC6: Publicaciones de un autor específico
        } else if (authorMatch && (query.includes('?titulo') || query.includes('?año'))) {
            const targetAuthor = authorMatch[1];
            vars = ["titulo", "año", "autor"];
            data.entities.forEach((e: any) => {
                if (e.author) {
                    const authorNames = e.author.split(',').map((s: string) => s.trim());
                    if (authorNames.includes(targetAuthor)) {
                        results.push({
                            titulo: { type: "literal", value: e.title },
                            año: { type: "literal", value: String(e.year) },
                            autor: { type: "literal", value: targetAuthor }
                        });
                    }
                }
            });

        // PC2: Artículos y Autores
        } else if (query.includes('?nombreAutor') && (query.includes('?titulo') || query.includes('?nombre'))) {
            vars = ["titulo", "nombreAutor"];
            data.entities.forEach((e: any) => {
                if (e.author) {
                    const authorNames = e.author.split(',').map((s: string) => s.trim());
                    authorNames.forEach((author: string) => {
                        results.push({
                            titulo: { type: "literal", value: e.title },
                            nombreAutor: { type: "literal", value: author }
                        });
                    });
                }
            });

        // PC5: Listado de todos los autores
        } else if (query.includes('?nombreAutor')) {
            vars = ["nombreAutor"];
            const authorsSet = new Set<string>();
            data.entities.forEach((e: any) => {
                if (e.author) {
                    e.author.split(',').map((s: string) => s.trim()).forEach((a: string) => {
                        if (a) authorsSet.add(a);
                    });
                }
            });
            results = Array.from(authorsSet).map((author: string) => ({
                nombreAutor: { type: "literal", value: author }
            }));

        // PC3: Artículos publicados en una revista o conferencia
        } else if (query.includes('?nombreVenue') || query.includes('?venue') || query.includes('?revistaConferencia')) {
            vars = ["titulo", "nombreVenue"];
            results = data.entities
                .filter((e: any) => e.venue)
                .map((e: any) => ({
                    titulo: { type: "literal", value: e.title },
                    nombreVenue: { type: "literal", value: e.venue }
                }));

        // PC4: Artículos publicados recientemente (ej. Año > 2025)
        } else if (query.includes('?año') && query.toUpperCase().includes('FILTER')) {
            vars = ["titulo", "año"];
            results = data.entities
                .filter((e: any) => e.year > 2025)
                .map((e: any) => ({
                    titulo: { type: "literal", value: e.title },
                    año: { type: "literal", value: String(e.year) }
                }));

        // PC1: Listado de artículos y sus años
        } else if (query.includes('?año') || query.includes('?year')) {
            vars = ["titulo", "año"];
            results = data.entities.map((e: any) => ({
                titulo: { type: "literal", value: e.title },
                año: { type: "literal", value: String(e.year) }
            }));

        // Fallback genérico
        } else {
            vars = ["instancia", "titulo"];
            results = data.entities.map((e: any) => ({
                instancia: { type: "uri", value: `http://www.semanticweb.org/ontologies/dblp#${e.key ? e.key.replace(/\s+/g, '') : `pub_${e.id}`}` },
                titulo: { type: "literal", value: e.title }
            }));
        }

        res.json({
            head: { vars },
            results: { bindings: results }
        });

    } catch (err: any) {
        console.error('Error procesando consulta SPARQL:', err);
        res.status(500).json({ error: 'Error interno al procesar la consulta SPARQL.' });
    }
});

// Endpoint to download OWL
app.get('/api/download-owl', (req, res) => {
    res.download(OWL_FILE);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
