import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Upload, Type, Image as ImageIcon, Square, Layers, ZoomIn, RotateCw, ChevronRight, Search, Undo, Redo, Save, Trash2, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { SEOHead } from "@/components/SEOHead";
import { products } from "./Products";

type DesignElement = {
  id: string;
  type: 'text' | 'image' | 'shape';
  x: number;
  y: number;
  opacity: number;
  // Text
  text?: string;
  fontSize?: number;
  color?: string;
  fontFamily?: string;
  // Image
  src?: string;
  width?: number; // Added width for resizing
  brightness?: number;
  contrast?: number;
  grayscale?: number;
  sepia?: number;
  blur?: number;
  cropTop?: number;
  cropRight?: number;
  cropBottom?: number;
  cropLeft?: number;
  // Shape
  shapeType?: 'rect' | 'circle' | 'triangle' | 'line';
  blendMode?: string;
};

const DesignStudio = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id)) || products[0];

  const [activeTab, setActiveTab] = useState("upload");
  const [elements, setElements] = useState<DesignElement[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'front' | 'back' | 'left' | 'right'>('front');
  const [is3DView, setIs3DView] = useState(false);
  const [productColor, setProductColor] = useState('white');
  const [libraryImages, setLibraryImages] = useState<string[]>([]);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const designUrl = params.get("designUrl");
    if (designUrl && elements.length === 0) {
      const newEl: DesignElement = {
        id: Date.now().toString(),
        type: 'image',
        src: designUrl,
        x: 100,
        y: 100,
        width: 200,
        opacity: 100,
        brightness: 100,
        contrast: 100,
        grayscale: 0,
        sepia: 0,
        blur: 0,
        cropTop: 0,
        cropRight: 0,
        cropBottom: 0,
        cropLeft: 0,
        blendMode: 'multiply',
      };
      setElements([newEl]);
      setSelectedId(newEl.id);
      
      setLibraryImages(prev => prev.includes(designUrl) ? prev : [...prev, designUrl]);
    }
  }, [location.search]);

  const colors = [
    { id: 'white', hex: '#FFFFFF', name: 'White' },
    { id: 'black', hex: '#111111', name: 'Black' },
    { id: 'wine', hex: '#722F37', name: 'Wine' },
    { id: 'blue', hex: '#3b82f6', name: 'Blue' },
  ];

  const productImages: Record<string, Record<string, string>> = {
    white: {
      front: "https://vibe.filesafe.space/1779608567073341451/assets/faeaf15d-2027-417b-b3ae-6d51c9eabd91.png",
      back: "https://vibe.filesafe.space/1779608567073341451/assets/faeaf15d-2027-417b-b3ae-6d51c9eabd91.png",
      left: "https://vibe.filesafe.space/1779608567073341451/assets/faeaf15d-2027-417b-b3ae-6d51c9eabd91.png",
      right: "https://vibe.filesafe.space/1779608567073341451/assets/faeaf15d-2027-417b-b3ae-6d51c9eabd91.png",
    },
    black: {
      front: "https://vibe.filesafe.space/1779608567073341451/assets/c442ff30-8522-4b28-af77-8fa47e20494a.png",
      back: "https://vibe.filesafe.space/1779608567073341451/assets/c442ff30-8522-4b28-af77-8fa47e20494a.png",
      left: "https://vibe.filesafe.space/1779608567073341451/assets/c442ff30-8522-4b28-af77-8fa47e20494a.png",
      right: "https://vibe.filesafe.space/1779608567073341451/assets/c442ff30-8522-4b28-af77-8fa47e20494a.png",
    },
    wine: {
      front: "https://vibe.filesafe.space/1779608567073341451/assets/d87aa0ce-9aab-4c26-98dd-f96702a06bcf.png",
      back: "https://vibe.filesafe.space/1779608567073341451/assets/d87aa0ce-9aab-4c26-98dd-f96702a06bcf.png",
      left: "https://vibe.filesafe.space/1779608567073341451/assets/d87aa0ce-9aab-4c26-98dd-f96702a06bcf.png",
      right: "https://vibe.filesafe.space/1779608567073341451/assets/d87aa0ce-9aab-4c26-98dd-f96702a06bcf.png",
    },
    blue: {
      front: "https://vibe.filesafe.space/1779608567073341451/assets/fd311b57-a722-46b9-8532-aa6439565c4d.png",
      back: "https://vibe.filesafe.space/1779608567073341451/assets/fd311b57-a722-46b9-8532-aa6439565c4d.png",
      left: "https://vibe.filesafe.space/1779608567073341451/assets/fd311b57-a722-46b9-8532-aa6439565c4d.png",
      right: "https://vibe.filesafe.space/1779608567073341451/assets/fd311b57-a722-46b9-8532-aa6439565c4d.png",
    }
  };

  const selectedElement = elements.find(el => el.id === selectedId);

  const addText = (text = 'New Heading', fontSize = 32) => {
    const newEl: DesignElement = {
      id: Date.now().toString(),
      type: 'text',
      text,
      x: 150,
      y: 150,
      opacity: 100,
      fontSize,
      color: '#000000',
      fontFamily: 'Plus Jakarta Sans'
    };
    setElements([...elements, newEl]);
    setSelectedId(newEl.id);
    setActiveTab("text");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        const newEl: DesignElement = {
          id: Date.now().toString(),
          type: 'image',
          src: result,
          x: 150,
          y: 150,
          opacity: 100,
          width: 150,
        };
        setElements(prev => [...prev, newEl]);
        setLibraryImages(prev => {
          if (!prev.includes(result)) return [...prev, result];
          return prev;
        });
        setSelectedId(newEl.id);
      };
      reader.readAsDataURL(file);
    }
  };

  const addImage = (src: string) => {
    const newEl: DesignElement = {
      id: Date.now().toString(),
      type: 'image',
      src,
      x: 150,
      y: 150,
      opacity: 100,
      width: 150,
      blendMode: src.startsWith('http') ? 'multiply' : 'normal',
    };
    setElements([...elements, newEl]);
    setSelectedId(newEl.id);
  };

  const addShape = (shapeType: 'rect' | 'circle' | 'triangle' | 'line') => {
    const newEl: DesignElement = {
      id: Date.now().toString(),
      type: 'shape',
      shapeType,
      x: 150,
      y: 150,
      opacity: 100,
      color: '#1B3FE4'
    };
    setElements([...elements, newEl]);
    setSelectedId(newEl.id);
  };

  const updateElement = (id: string, updates: Partial<DesignElement>) => {
    setElements(elements.map(el => el.id === id ? { ...el, ...updates } : el));
  };

  const deleteElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const handleMouseDown = (e: React.MouseEvent, el: DesignElement) => {
    e.stopPropagation();
    setSelectedId(el.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const startElX = el.x;
    const startElY = el.y;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      updateElement(el.id, { x: startElX + dx, y: startElY + dy });
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const handleResizeMouseDown = (e: React.MouseEvent, el: DesignElement) => {
    e.stopPropagation();
    e.preventDefault();
    if (el.type !== 'image') return;

    const startX = e.clientX;
    const startWidth = el.width || 150;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      // We only resize based on X movement for simplicity, keeping aspect ratio via CSS
      const newWidth = Math.max(50, startWidth + dx);
      updateElement(el.id, { width: newWidth });
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const handleSave = () => {
    toast.success("Design saved successfully!");
  };

  return (
    <div className="bg-background min-h-screen flex flex-col pb-24">
      <SEOHead 
        title="Design Studio"
        description="Create professional-looking custom products in minutes. Upload your logo, add text, choose from thousands of graphics, and see your product come to life."
        canonical="/design-studio"
      />
      {/* Header */}
      <div className="bg-[#0f172a] text-white py-4 px-6 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="font-bold text-xl">Design Studio</h1>
          <div className="h-4 w-px bg-white/20 hidden md:block"></div>
          <div className="hidden md:flex items-center gap-2 text-sm text-white/60">
            <span className="text-white">1. Choose Product</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary font-medium">2. Customize Design</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-white/80 hover:text-white hover:bg-white/10 hidden sm:flex" onClick={() => setElements([])}>
            <Trash2 className="w-4 h-4 mr-2" /> Clear All
          </Button>
          <Button variant="outline" size="sm" className="border-white/20 text-white bg-transparent hover:bg-white hover:text-black" onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" /> Save Design
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Panel - Tools */}
        <div className="w-full md:w-80 bg-card border-r border-border shrink-0 flex flex-col h-[400px] md:h-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col w-full">
            <TabsList className="w-full grid grid-cols-4 rounded-none h-14 bg-muted/50 p-0 border-b border-border">
              <TabsTrigger value="upload" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-background flex flex-col gap-1 py-2 h-full">
                <Upload className="w-4 h-4" />
                <span className="text-[10px]">Upload</span>
              </TabsTrigger>
              <TabsTrigger value="text" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-background flex flex-col gap-1 py-2 h-full">
                <Type className="w-4 h-4" />
                <span className="text-[10px]">Text</span>
              </TabsTrigger>
              <TabsTrigger value="library" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-background flex flex-col gap-1 py-2 h-full">
                <ImageIcon className="w-4 h-4" />
                <span className="text-[10px]">Library</span>
              </TabsTrigger>
              <TabsTrigger value="shapes" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-background flex flex-col gap-1 py-2 h-full">
                <Square className="w-4 h-4" />
                <span className="text-[10px]">Shapes</span>
              </TabsTrigger>
            </TabsList>
            
            <div className="flex-1 overflow-y-auto p-4">
              <TabsContent value="upload" className="mt-0 outline-none">
                <label htmlFor="design-upload" className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary/40 transition-colors bg-muted/30 block">
                  <input type="file" id="design-upload" className="hidden" accept="image/png, image/jpeg, image/svg+xml" onChange={handleFileUpload} />
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                  <p className="font-semibold text-sm text-foreground mb-1">Click to upload or drag & drop</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, SVG up to 50MB</p>
                </label>

                {selectedElement?.type === 'image' && (
                  <div className="space-y-4 pt-6 border-t border-border mt-6">
                    <h3 className="font-semibold text-sm">Image Filters</h3>
                    
                    <div>
                      <div className="flex justify-between mb-1.5 text-xs font-medium text-muted-foreground">
                        <label>Brightness</label>
                        <span>{selectedElement.brightness ?? 100}%</span>
                      </div>
                      <Slider value={[selectedElement.brightness ?? 100]} max={200} step={1} onValueChange={(val) => updateElement(selectedElement.id, { brightness: val[0] })} />
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1.5 text-xs font-medium text-muted-foreground">
                        <label>Contrast</label>
                        <span>{selectedElement.contrast ?? 100}%</span>
                      </div>
                      <Slider value={[selectedElement.contrast ?? 100]} max={200} step={1} onValueChange={(val) => updateElement(selectedElement.id, { contrast: val[0] })} />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1.5 text-xs font-medium text-muted-foreground">
                        <label>Grayscale</label>
                        <span>{selectedElement.grayscale ?? 0}%</span>
                      </div>
                      <Slider value={[selectedElement.grayscale ?? 0]} max={100} step={1} onValueChange={(val) => updateElement(selectedElement.id, { grayscale: val[0] })} />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1.5 text-xs font-medium text-muted-foreground">
                        <label>Sepia</label>
                        <span>{selectedElement.sepia ?? 0}%</span>
                      </div>
                      <Slider value={[selectedElement.sepia ?? 0]} max={100} step={1} onValueChange={(val) => updateElement(selectedElement.id, { sepia: val[0] })} />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1.5 text-xs font-medium text-muted-foreground">
                        <label>Blur</label>
                        <span>{selectedElement.blur ?? 0}px</span>
                      </div>
                      <Slider value={[selectedElement.blur ?? 0]} max={20} step={1} onValueChange={(val) => updateElement(selectedElement.id, { blur: val[0] })} />
                    </div>

                    <h3 className="font-semibold text-sm pt-2 border-t border-border">Crop (Inset %)</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Top</label>
                        <Input type="number" min="0" max="100" value={selectedElement.cropTop ?? 0} onChange={(e) => updateElement(selectedElement.id, { cropTop: Number(e.target.value) })} className="h-9" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Bottom</label>
                        <Input type="number" min="0" max="100" value={selectedElement.cropBottom ?? 0} onChange={(e) => updateElement(selectedElement.id, { cropBottom: Number(e.target.value) })} className="h-9" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Left</label>
                        <Input type="number" min="0" max="100" value={selectedElement.cropLeft ?? 0} onChange={(e) => updateElement(selectedElement.id, { cropLeft: Number(e.target.value) })} className="h-9" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Right</label>
                        <Input type="number" min="0" max="100" value={selectedElement.cropRight ?? 0} onChange={(e) => updateElement(selectedElement.id, { cropRight: Number(e.target.value) })} className="h-9" />
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="text" className="mt-0 outline-none">
                <div className="grid gap-2 mb-6">
                  <Button className="w-full font-bold text-lg h-12" variant="outline" onClick={() => addText('Heading', 48)}>
                    Add Heading
                  </Button>
                  <Button className="w-full font-semibold text-base h-10" variant="outline" onClick={() => addText('Subheading', 32)}>
                    Add Subheading
                  </Button>
                  <Button className="w-full font-normal text-sm h-8" variant="outline" onClick={() => addText('Body Text', 16)}>
                    Add Body Text
                  </Button>
                </div>
                {selectedElement?.type === 'text' && (
                  <div className="space-y-4 pt-6 border-t border-border">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Edit Text</label>
                      <Input value={selectedElement.text} onChange={(e) => updateElement(selectedElement.id, { text: e.target.value })} className="h-9" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Font Family</label>
                      <select
                        className="w-full text-sm border border-input bg-background rounded-md px-3 py-2"
                        value={selectedElement.fontFamily}
                        onChange={(e) => updateElement(selectedElement.id, { fontFamily: e.target.value })}
                      >
                        <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                        <option value="Inter">Inter</option>
                        <option value="Clash Display">Clash Display</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Size</label>
                        <Input type="number" value={selectedElement.fontSize} onChange={(e) => updateElement(selectedElement.id, { fontSize: Number(e.target.value) })} className="h-9" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Color</label>
                        <div className="flex items-center gap-2 border border-input rounded-md p-1 h-9 overflow-hidden">
                          <input type="color" value={selectedElement.color} onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })} className="w-6 h-6 p-0 border-0 rounded-sm shrink-0 cursor-pointer" />
                          <span className="text-xs text-muted-foreground uppercase">{selectedElement.color}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="library" className="mt-0 outline-none">
                <div className="relative mb-6">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search your uploads..." className="pl-9 h-9" />
                </div>
                <div>
                  {libraryImages.length === 0 ? (
                    <div className="text-center text-sm text-muted-foreground py-8 bg-muted/30 rounded-lg border border-dashed border-border">
                      <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>Upload images to see them here.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {libraryImages.map((img, i) => (
                        <div key={i} className="aspect-square bg-muted rounded-lg border border-border overflow-hidden cursor-pointer hover:border-primary transition-colors" onClick={() => addImage(img)}>
                          <img src={img} className="w-full h-full object-cover" alt="Library item" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="shapes" className="mt-0 outline-none">
                <p className="text-sm font-medium mb-3">Basic Shapes</p>
                <div className="grid grid-cols-4 gap-2 mb-6">
                  <div className="aspect-square bg-muted rounded-lg border border-border flex items-center justify-center cursor-pointer hover:border-primary" onClick={() => addShape('rect')}>
                    <div className="w-6 h-6 bg-foreground"></div>
                  </div>
                  <div className="aspect-square bg-muted rounded-lg border border-border flex items-center justify-center cursor-pointer hover:border-primary" onClick={() => addShape('circle')}>
                    <div className="w-6 h-6 bg-foreground rounded-full"></div>
                  </div>
                  <div className="aspect-square bg-muted rounded-lg border border-border flex items-center justify-center cursor-pointer hover:border-primary" onClick={() => addShape('triangle')}>
                    <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-b-[20px] border-l-transparent border-r-transparent border-b-foreground"></div>
                  </div>
                  <div className="aspect-square bg-muted rounded-lg border border-border flex items-center justify-center cursor-pointer hover:border-primary" onClick={() => addShape('line')}>
                    <div className="w-6 h-1 bg-foreground"></div>
                  </div>
                  <div className="aspect-square bg-muted rounded-lg border border-border flex items-center justify-center cursor-pointer hover:border-primary" onClick={() => addShape('rect')}>
                    <div className="w-6 h-6 bg-transparent border-2 border-foreground"></div>
                  </div>
                  <div className="aspect-square bg-muted rounded-lg border border-border flex items-center justify-center cursor-pointer hover:border-primary" onClick={() => addShape('circle')}>
                    <div className="w-6 h-6 bg-transparent border-2 border-foreground rounded-full"></div>
                  </div>
                  <div className="aspect-square bg-muted rounded-lg border border-border flex items-center justify-center cursor-pointer hover:border-primary" onClick={() => addShape('triangle')}>
                    <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[16px] border-l-transparent border-r-transparent border-b-transparent relative before:absolute before:-left-[12px] before:-top-[1px] before:border-l-[12px] before:border-r-[12px] before:border-b-[20px] before:border-l-transparent before:border-r-transparent before:border-b-foreground after:absolute after:-left-[8px] after:top-[2px] after:border-l-[8px] after:border-r-[8px] after:border-b-[14px] after:border-l-transparent after:border-r-transparent after:border-b-muted"></div>
                  </div>
                  <div className="aspect-square bg-muted rounded-lg border border-border flex items-center justify-center cursor-pointer hover:border-primary" onClick={() => addShape('line')}>
                    <div className="w-1 h-6 bg-foreground"></div>
                  </div>
                </div>
                
                {selectedElement?.type === 'shape' && (
                  <div className="space-y-4 pt-6 border-t border-border">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Color</label>
                      <div className="flex items-center gap-2 border border-input rounded-md p-1 h-9 overflow-hidden">
                        <input type="color" value={selectedElement.color} onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })} className="w-6 h-6 p-0 border-0 rounded-sm shrink-0 cursor-pointer" />
                        <span className="text-xs text-muted-foreground uppercase">{selectedElement.color}</span>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Center Canvas */}
        <div className="flex-1 bg-slate-50 relative flex flex-col items-center justify-center p-8 min-h-[500px]" onClick={() => setSelectedId(null)}>
          {product.id === 1 && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white rounded-full shadow-sm border border-slate-200 p-1 flex gap-1 z-10">
              <button onClick={() => { setIs3DView(false); setCurrentView('front'); }} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!is3DView && currentView === 'front' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Front</button>
              <button onClick={() => { setIs3DView(false); setCurrentView('back'); }} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!is3DView && currentView === 'back' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Back</button>
              <button onClick={() => { setIs3DView(false); setCurrentView('left'); }} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!is3DView && currentView === 'left' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Left</button>
              <button onClick={() => { setIs3DView(false); setCurrentView('right'); }} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!is3DView && currentView === 'right' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Right</button>
              <div className="w-px h-6 bg-slate-200 my-auto mx-1"></div>
              <button onClick={() => setIs3DView(true)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${is3DView ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}>3D View</button>
            </div>
          )}
          
          <div className={`relative w-full max-w-md aspect-[3/4] bg-white shadow-xl rounded-lg flex items-center justify-center overflow-hidden transition-transform duration-700 ${is3DView ? 'animate-[spin_8s_linear_infinite] perspective-1000' : ''}`}>
            {is3DView && (
              <div className="absolute inset-0 bg-black/5 z-20 flex items-center justify-center pointer-events-none">
                <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium animate-pulse">3D Preview Mode</div>
              </div>
            )}
            <img 
              src={product.id === 1 ? (productImages[productColor]?.[currentView] || product.image) : product.image} 
              alt="Product Mockup" 
              className="w-full h-full object-cover rounded-lg opacity-90 pointer-events-none transition-opacity duration-300"
            />
            
            {/* Print Area Overlay */}
            <div className={`absolute top-[20%] left-[25%] right-[25%] bottom-[30%] border-2 border-dashed border-primary/50 bg-primary/5 flex items-center justify-center group overflow-hidden ${is3DView ? 'opacity-50' : ''}`}>
              <span className={`text-primary/60 text-sm font-medium transition-opacity absolute pointer-events-none ${elements.length > 0 ? 'opacity-0' : 'opacity-100 group-hover:opacity-100'}`}>Print Area (12" x 16")</span>
              
              {elements.map(el => (
                <div
                  key={el.id}
                  onMouseDown={(e) => handleMouseDown(e, el)}
                  onClick={(e) => { e.stopPropagation(); setSelectedId(el.id); }}
                  style={{
                    position: 'absolute',
                    left: `${el.x}px`,
                    top: `${el.y}px`,
                    opacity: el.opacity / 100,
                    cursor: 'move',
                    border: selectedId === el.id ? '2px dashed #1B3FE4' : '2px solid transparent',
                    userSelect: 'none',
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {el.type === 'text' && (
                    <div style={{ fontSize: `${el.fontSize}px`, color: el.color, fontFamily: el.fontFamily, whiteSpace: 'nowrap' }}>
                      {el.text}
                    </div>
                  )}
                  {el.type === 'image' && (
                    <div className="relative group/resize">
                      <img 
                        src={el.src} 
                        style={{ 
                          width: `${el.width || 150}px`, 
                          pointerEvents: 'none',
                          mixBlendMode: (el.blendMode as any) || 'normal',
                          filter: `brightness(${el.brightness ?? 100}%) contrast(${el.contrast ?? 100}%) grayscale(${el.grayscale ?? 0}%) sepia(${el.sepia ?? 0}%) blur(${el.blur ?? 0}px)`,
                          clipPath: `inset(${el.cropTop ?? 0}% ${el.cropRight ?? 0}% ${el.cropBottom ?? 0}% ${el.cropLeft ?? 0}%)`
                        }} 
                        alt="layer" 
                      />
                      {selectedId === el.id && (
                        <div 
                          className="absolute -right-2 -bottom-2 w-4 h-4 bg-primary rounded-full cursor-se-resize border-2 border-white opacity-0 group-hover/resize:opacity-100 transition-opacity z-20"
                          onMouseDown={(e) => handleResizeMouseDown(e, el)}
                        />
                      )}
                    </div>
                  )}
                  {el.type === 'shape' && (
                    <div style={{
                      width: el.shapeType === 'line' ? '100px' : '80px',
                      height: el.shapeType === 'line' ? '4px' : '80px',
                      backgroundColor: el.shapeType !== 'triangle' ? el.color : 'transparent',
                      borderRadius: el.shapeType === 'circle' ? '50%' : '0',
                      borderLeft: el.shapeType === 'triangle' ? '40px solid transparent' : 'none',
                      borderRight: el.shapeType === 'triangle' ? '40px solid transparent' : 'none',
                      borderBottom: el.shapeType === 'triangle' ? `80px solid ${el.color}` : 'none',
                    }} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-10">
            <Button variant="secondary" size="icon" className="rounded-full shadow-md bg-white text-slate-700 hover:bg-slate-50 border border-slate-200">
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="secondary" size="icon" className="rounded-full shadow-md bg-white text-slate-700 hover:bg-slate-50 border border-slate-200">
              <RotateCw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Right Panel - Layers & Settings */}
        <div className="w-full md:w-72 bg-card border-l border-border shrink-0 flex flex-col h-[300px] md:h-auto" onClick={(e) => e.stopPropagation()}>
          {product.id === 1 && (
            <div className="p-4 border-b border-border bg-muted/10">
              <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Product Color</h3>
              <div className="flex gap-2">
                {colors.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setProductColor(c.id)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${productColor === c.id ? 'border-primary scale-110 shadow-sm' : 'border-transparent hover:scale-105 shadow-sm border-slate-200'}`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          )}
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold text-sm flex items-center gap-2">
              <Layers className="w-4 h-4" /> Layers
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {[...elements].reverse().map(el => (
              <div
                key={el.id}
                onClick={() => setSelectedId(el.id)}
                className={`flex items-center gap-3 p-2 rounded-md border cursor-pointer transition-colors ${selectedId === el.id ? 'bg-muted border-border' : 'border-transparent hover:bg-muted/50'}`}
              >
                {el.type === 'text' ? <Type className="w-4 h-4 text-muted-foreground" /> : el.type === 'image' ? <ImageIcon className="w-4 h-4 text-muted-foreground" /> : <Square className="w-4 h-4 text-muted-foreground" />}
                <span className="text-sm font-medium flex-1 truncate">
                  {el.type === 'text' ? el.text : el.type === 'image' ? 'Image Layer' : 'Shape Layer'}
                </span>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={(e) => { e.stopPropagation(); deleteElement(el.id); }}>
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            ))}
            {elements.length === 0 && (
              <div className="text-center text-sm text-muted-foreground py-4">No layers yet</div>
            )}
          </div>
          <div className="p-4 border-t border-border bg-muted/30">
            <h3 className="font-semibold text-sm mb-4">Position</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">X (px)</label>
                <Input type="number" value={selectedElement?.x || 0} onChange={(e) => selectedElement && updateElement(selectedElement.id, { x: Number(e.target.value) })} className="h-8 text-xs" disabled={!selectedElement} />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Y (px)</label>
                <Input type="number" value={selectedElement?.y || 0} onChange={(e) => selectedElement && updateElement(selectedElement.id, { y: Number(e.target.value) })} className="h-8 text-xs" disabled={!selectedElement} />
              </div>
            </div>
            <h3 className="font-semibold text-sm mb-3">Opacity</h3>
            <Slider value={[selectedElement?.opacity ?? 100]} max={100} step={1} onValueChange={(val) => selectedElement && updateElement(selectedElement.id, { opacity: val[0] })} disabled={!selectedElement} />
          </div>
        </div>
      </div>

      {/* Fixed Order Summary Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40 p-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="w-12 h-12 bg-muted rounded-md overflow-hidden shrink-0">
              <img src={productImages[productColor]?.['front'] || product.image} className="w-full h-full object-cover" alt="Product" />
            </div>
            <div>
              <p className="font-bold text-sm">{product.name}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                <span className="flex items-center gap-1 capitalize"><span className="w-3 h-3 rounded-full border border-slate-200 block" style={{ backgroundColor: colors.find(c => c.id === productColor)?.hex }}></span> {productColor}</span>
                <span>Size: L</span>
                <span>Qty: 1</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Total Price</p>
              <p className="font-bold text-lg text-foreground">{product.price}</p>
            </div>
            <Button size="lg" className="font-semibold shrink-0">
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignStudio;
