
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { GraphData, GraphNode } from '../types';
import { X, ExternalLink, BookOpen, Activity, Share2, Maximize2 } from 'lucide-react';

const KnowledgeGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);

  useEffect(() => {
    const renderGraph = () => {
        if (!svgRef.current || !containerRef.current) return;

        // Check for Dark Mode
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        // Enhanced data with descriptions
        const data: GraphData = {
          nodes: [
            { id: "Diabetes Mellitus Type 2", group: 1, system: "Allopathy", description: "A chronic condition that affects the way the body processes blood sugar (glucose).", evidenceLevel: "High" },
            { id: "Insulin Resistance", group: 3, system: "Pathology", description: "Cells in muscles, fat, and liver don't respond well to insulin and can't easily take up glucose from blood.", evidenceLevel: "High" },
            { id: "Polyuria", group: 3, system: "Symptom", description: "Production of abnormally large volumes of dilute urine.", evidenceLevel: "High" },
            { id: "Metformin", group: 2, system: "Allopathy", description: "First-line medication for the treatment of type 2 diabetes.", evidenceLevel: "High" },
            { id: "Prameha (Ayurveda)", group: 1, system: "Ayurveda", description: "Ayurvedic urinary disorder closely correlating with Diabetes. Characterized by turbid urine.", evidenceLevel: "Medium" },
            { id: "Turmeric (Curcuma)", group: 2, system: "Ayurveda/TCM", description: "Rhizome used for anti-inflammatory properties. Contains Curcumin which may lower blood sugar.", evidenceLevel: "Medium" },
            { id: "Amla (Emblica)", group: 2, system: "Ayurveda", description: "Indian Gooseberry. Rich in Vitamin C and antioxidants. Used for pancreatic rejuvenation.", evidenceLevel: "Medium" },
            { id: "Kapha Imbalance", group: 3, system: "Ayurveda", description: "Excess of earth/water elements leading to heaviness, lethargy, and congestion.", evidenceLevel: "Low" },
            { id: "Sedentary Lifestyle", group: 3, system: "Lifestyle", description: "Lack of physical activity, a major risk factor for metabolic syndrome.", evidenceLevel: "High" },
            { id: "Yoga Therapy", group: 2, system: "Integrative", description: "Physical, mental, and spiritual practices. Asanas like Mandukasana stimulate the pancreas.", evidenceLevel: "Medium" }
          ],
          links: [
            { source: "Diabetes Mellitus Type 2", target: "Insulin Resistance", value: 1 },
            { source: "Diabetes Mellitus Type 2", target: "Polyuria", value: 1 },
            { source: "Diabetes Mellitus Type 2", target: "Metformin", value: 2 },
            { source: "Prameha (Ayurveda)", target: "Diabetes Mellitus Type 2", value: 3 },
            { source: "Prameha (Ayurveda)", target: "Kapha Imbalance", value: 1 },
            { source: "Prameha (Ayurveda)", target: "Turmeric (Curcuma)", value: 2 },
            { source: "Prameha (Ayurveda)", target: "Amla (Emblica)", value: 2 },
            { source: "Diabetes Mellitus Type 2", target: "Sedentary Lifestyle", value: 1 },
            { source: "Kapha Imbalance", target: "Sedentary Lifestyle", value: 1 },
            { source: "Yoga Therapy", target: "Diabetes Mellitus Type 2", value: 1 },
            { source: "Yoga Therapy", target: "Prameha (Ayurveda)", value: 2 },
          ]
        };

        const width = containerRef.current.clientWidth || 800;
        const height = containerRef.current.clientHeight || 600;

        // Get CSS variables for colors
        const style = getComputedStyle(document.documentElement);
        const colDisease = style.getPropertyValue('--col-warm').trim() || '#FFDAB9';
        const colTreatment = style.getPropertyValue('--col-secondary').trim() || '#B2D8B2';
        const colSymptom = style.getPropertyValue('--col-primary').trim() || '#87CEEB';
        const colText = style.getPropertyValue('--text-main').trim() || '#2C3E50';
        
        // Visibility Enhancements for Dark Mode
        const colLink = isDark ? '#64748B' : (style.getPropertyValue('--text-muted').trim() || '#94a3b8');
        const linkOpacity = isDark ? 0.6 : 0.3;
        const nodeStroke = isDark ? '#1F2937' : '#FFFFFF';

        // Clear previous
        d3.select(svgRef.current).selectAll("*").remove();

        const svg = d3.select(svgRef.current)
          .attr("width", width)
          .attr("height", height)
          .attr("viewBox", [0, 0, width, height])
          .attr("style", "max-width: 100%; height: auto;");
        
        // Define Glow Filter
        const defs = svg.append("defs");
        const filter = defs.append("filter")
            .attr("id", "glow")
            .attr("x", "-50%")
            .attr("y", "-50%")
            .attr("width", "200%")
            .attr("height", "200%");
        
        filter.append("feGaussianBlur")
            .attr("stdDeviation", "2.5")
            .attr("result", "coloredBlur");
            
        const feMerge = filter.append("feMerge");
        feMerge.append("feMergeNode").attr("in", "coloredBlur");
        feMerge.append("feMergeNode").attr("in", "SourceGraphic");

        const color = d3.scaleOrdinal()
            .domain(["1", "2", "3"])
            .range([colDisease, colTreatment, colSymptom]); 

        const simulation = d3.forceSimulation(data.nodes as d3.SimulationNodeDatum[])
          .force("link", d3.forceLink(data.links).id((d: any) => d.id).distance(120))
          .force("charge", d3.forceManyBody().strength(-400))
          .force("center", d3.forceCenter(width / 2, height / 2))
          .force("collide", d3.forceCollide().radius(45));

        const link = svg.append("g")
          .attr("stroke", colLink)
          .attr("stroke-opacity", linkOpacity)
          .selectAll("line")
          .data(data.links)
          .join("line")
          .attr("stroke-width", (d) => Math.sqrt(d.value) * (isDark ? 2 : 1.5)); // Thicker lines in dark mode

        // Create a group for the node circle and label
        const nodeGroup = svg.append("g")
          .selectAll("g")
          .data(data.nodes)
          .join("g")
          .attr("cursor", "pointer")
          .on("click", (event, d) => {
            event.stopPropagation(); // Prevent clicking background
            setSelectedNode(d);
          })
          // @ts-ignore
          .call(drag(simulation));

        // Add circles
        nodeGroup.append("circle")
          .attr("r", 20)
          .attr("fill", (d) => color(d.group.toString()) as string)
          .attr("stroke", nodeStroke)
          .attr("stroke-width", 2)
          .style("filter", isDark ? "url(#glow)" : "none") // Apply glow in dark mode
          .transition().duration(500).attr("r", isDark ? 22 : 20);

        // Inner white dot for "bead" effect
        nodeGroup.append("circle")
          .attr("r", 5)
          .attr("fill", "rgba(255,255,255,0.7)")
          .style("pointer-events", "none");

        // Add labels
        const text = svg.append("g")
            .selectAll("text")
            .data(data.nodes)
            .join("text")
            .text(d => d.id)
            .attr("font-size", "12px")
            .attr("font-family", "Inter, sans-serif")
            .attr("font-weight", isDark ? "500" : "600")
            .attr("dx", 28)
            .attr("dy", 5)
            .attr("fill", colText)
            .style("pointer-events", "none")
            .style("text-shadow", isDark ? "0 0 4px rgba(0,0,0,0.8)" : "0 2px 4px rgba(255,255,255,0.8)");

        simulation.on("tick", () => {
          link
            // @ts-ignore
            .attr("x1", d => d.source.x)
            // @ts-ignore
            .attr("y1", d => d.source.y)
            // @ts-ignore
            .attr("x2", d => d.target.x)
            // @ts-ignore
            .attr("y2", d => d.target.y);

          nodeGroup
            // @ts-ignore
            .attr("transform", d => `translate(${d.x},${d.y})`);
            
           text
             // @ts-ignore
            .attr("x", d => d.x)
            // @ts-ignore
            .attr("y", d => d.y);
        });

        function drag(simulation: d3.Simulation<d3.SimulationNodeDatum, undefined>) {
          function dragstarted(event: any) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            event.subject.fx = event.subject.x;
            event.subject.fy = event.subject.y;
          }

          function dragged(event: any) {
            event.subject.fx = event.x;
            event.subject.fy = event.y;
          }

          function dragended(event: any) {
            if (!event.active) simulation.alphaTarget(0);
            event.subject.fx = null;
            event.subject.fy = null;
          }

          return d3.drag()
            .on("start", dragstarted)
            .on("drag", dragged)
            .on("end", dragended);
        }

        // Click on background to close
        const bgClick = () => setSelectedNode(null);
        d3.select(svgRef.current).on("click", bgClick);
        
        return () => simulation.stop();
    };

    // Initial render
    const cleanup = renderGraph();

    // Observe theme changes
    const observer = new MutationObserver((mutations) => {
        mutations.forEach(m => {
            if (m.attributeName === 'data-theme') {
                renderGraph();
            }
        });
    });
    
    observer.observe(document.documentElement, { attributes: true });
    
    // Handle resize
    let timeoutId: any;
    const handleResize = () => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            renderGraph();
        }, 100);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        if (cleanup) cleanup();
        observer.disconnect();
        window.removeEventListener('resize', handleResize);
    };

  }, []);

  return (
    <div className="p-8 h-full flex flex-col max-w-7xl mx-auto relative animate-in fade-in duration-500">
      <div className="mb-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text-main)] flex items-center gap-2">
                <Share2 className="text-[var(--col-primary)]" />
                Visual Knowledge Graph
            </h2>
            <p className="text-[var(--text-muted)]">Interactive maps showing cross-system relationships. Click nodes to explore.</p>
          </div>
          <div className="flex gap-4 text-sm bg-[var(--bg-card)] p-3 rounded-lg border border-[var(--border-color)] shadow-sm">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--col-warm)] shadow-[0_0_10px_var(--col-warm)]"></div><span className="text-[var(--text-main)]">Disease</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--col-secondary)] shadow-[0_0_10px_var(--col-secondary)]"></div><span className="text-[var(--text-main)]">Treatment</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--col-primary)] shadow-[0_0_10px_var(--col-primary)]"></div><span className="text-[var(--text-main)]">Symptom</span></div>
          </div>
      </div>
      
      <div ref={containerRef} className="flex-1 bg-[var(--bg-card)] rounded-xl shadow-inner border border-[var(--border-color)] overflow-hidden relative group">
        <svg ref={svgRef} className="w-full h-full cursor-move bg-[var(--bg-main)]/30 backdrop-blur-sm"></svg>
        
        {/* Helper Badge */}
        <div className="absolute bottom-4 left-4 bg-[var(--bg-card)] border border-[var(--border-color)] px-3 py-1.5 rounded-full text-xs font-medium text-[var(--text-muted)] shadow-sm pointer-events-none opacity-60">
            Scroll to zoom • Drag to pan
        </div>

        {/* Interactive Side Panel */}
        <div className={`absolute top-4 bottom-4 right-4 w-80 bg-[var(--bg-card)]/95 backdrop-blur-md border border-[var(--border-color)] shadow-2xl rounded-xl transform transition-all duration-300 ease-in-out flex flex-col z-20 ${selectedNode ? 'translate-x-0 opacity-100' : 'translate-x-[110%] opacity-0'}`}>
            {selectedNode && (
                <>
                    <div className="p-4 border-b border-[var(--border-color)] flex justify-between items-start bg-[var(--bg-main)]/50">
                        <div>
                            <h3 className="font-bold text-lg text-[var(--text-main)] leading-tight">{selectedNode.id}</h3>
                            <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--col-deep)] mt-1 block">{selectedNode.system || 'General'}</span>
                        </div>
                        <button onClick={() => setSelectedNode(null)} className="text-[var(--text-muted)] hover:text-[var(--col-deep)] transition-colors p-1 hover:bg-[var(--bg-main)] rounded-full">
                            <X size={18} />
                        </button>
                    </div>
                    <div className="p-5 flex-1 overflow-y-auto space-y-5 custom-scrollbar">
                        <div>
                            <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Description</label>
                            <p className="text-sm text-[var(--text-main)] mt-1.5 leading-relaxed">{selectedNode.description || "No detailed description available for this entity."}</p>
                        </div>
                        
                        <div>
                            <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Classification</label>
                            <div className="flex items-center gap-2 mt-1.5">
                                <span className={`w-3 h-3 rounded-full ${selectedNode.group === 1 ? 'bg-[var(--col-warm)]' : selectedNode.group === 2 ? 'bg-[var(--col-secondary)]' : 'bg-[var(--col-primary)]'} shadow-sm`}></span>
                                <span className="text-sm font-medium text-[var(--text-main)]">{selectedNode.group === 1 ? 'Disease / Condition' : selectedNode.group === 2 ? 'Treatment / Herb' : 'Symptom'}</span>
                            </div>
                        </div>

                        {selectedNode.evidenceLevel && (
                            <div className="bg-[var(--bg-main)]/50 p-3 rounded-lg border border-[var(--border-color)]">
                                <div className="flex items-center gap-2 mb-2">
                                    <Activity size={14} className="text-[var(--col-deep)]" />
                                    <span className="text-xs font-bold text-[var(--text-main)]">Evidence Strength</span>
                                </div>
                                <div className="w-full bg-[var(--border-color)] h-1.5 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full rounded-full bg-gradient-to-r from-[var(--col-deep)] to-[var(--col-primary)]" 
                                        style={{ width: selectedNode.evidenceLevel === 'High' ? '90%' : selectedNode.evidenceLevel === 'Medium' ? '60%' : '30%' }}
                                    ></div>
                                </div>
                                <span className="text-[10px] text-[var(--text-muted)] mt-1.5 block text-right">{selectedNode.evidenceLevel} confidence from meta-analyses.</span>
                            </div>
                        )}

                        <div className="pt-4 mt-2 border-t border-[var(--border-color)] space-y-2">
                             <button className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-main)] text-[var(--text-main)] transition-colors">
                                <BookOpen size={14} /> View Research Papers
                             </button>
                             <button className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold bg-[var(--col-primary)] text-[var(--sidebar-bg)] rounded-lg hover:opacity-90 transition-opacity shadow-md shadow-[var(--col-primary)]/20">
                                <ExternalLink size={14} /> Search WHO Database
                             </button>
                        </div>
                    </div>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeGraph;
