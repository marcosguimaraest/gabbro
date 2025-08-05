"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Image as ImageIcon, 
  Eye, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Maximize2, 
  Minimize2 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface DocumentViewerProps {
  fileUrl?: string;
  fileName?: string;
  fileType?: 'pdf' | 'image';
  invoiceId: string;
}

export default function DocumentViewer({ 
  fileUrl, 
  fileName, 
  fileType, 
  invoiceId 
}: DocumentViewerProps) {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 500));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 25));
  };

  const handleZoomChange = (delta: number, centerX?: number, centerY?: number) => {
    setZoomLevel(prev => {
      const newZoom = Math.max(25, Math.min(500, prev + delta));
      
      if (centerX !== undefined && centerY !== undefined && newZoom !== prev) {
        const zoomRatio = newZoom / prev;
        setImagePosition(prevPos => ({
          x: centerX - (centerX - prevPos.x) * zoomRatio,
          y: centerY - (centerY - prevPos.y) * zoomRatio
        }));
      }
      
      return newZoom;
    });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    
    if (e.ctrlKey || Math.abs(e.deltaY) > 50) {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = e.clientX - rect.left;
      const centerY = e.clientY - rect.top;
      
      const delta = e.deltaY > 0 ? -25 : 25;
      handleZoomChange(delta, centerX, centerY);
    } else {
      setImagePosition(prev => ({
        x: prev.x - e.deltaX,
        y: prev.y - e.deltaY
      }));
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel > 100) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - imagePosition.x, y: e.clientY - imagePosition.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoomLevel > 100) {
      setImagePosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (zoomLevel === 100) {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = e.clientX - rect.left;
      const centerY = e.clientY - rect.top;
      handleZoomChange(100, centerX, centerY);
    } else {
      setZoomLevel(100);
      setImagePosition({ x: 0, y: 0 });
    }
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const resetView = () => {
    setZoomLevel(100);
    setRotation(0);
    setImagePosition({ x: 0, y: 0 });
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <Card className="h-full min-h-[800px] flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {fileType === 'pdf' ? (
              <FileText className="w-5 h-5" />
            ) : (
              <ImageIcon className="w-5 h-5" />
            )}
            Documento da Fatura
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 mr-2">
              <Button size="sm" variant="outline" onClick={handleZoomOut} disabled={zoomLevel <= 25}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-xs text-gray-600 min-w-[50px] text-center">
                {zoomLevel}%
              </span>
              <Button size="sm" variant="outline" onClick={handleZoomIn} disabled={zoomLevel >= 500}>
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" onClick={handleRotate}>
                <RotateCw className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" onClick={toggleFullscreen}>
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </Button>
            </div>
            <Button size="sm" variant="outline">
              <Eye className="w-4 h-4 mr-2" />
              Visualizar
            </Button>
            <Button size="sm" variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </CardTitle>
        {fileName && (
          <p className="text-sm text-gray-500">
            Arquivo: {fileName}
          </p>
        )}
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <div className={cn(
          "h-full border-2 border-dashed border-gray-200 rounded-lg relative overflow-hidden",
          isFullscreen && "fixed inset-0 z-50 bg-white rounded-none border-0"
        )}>
          {fileUrl ? (
            <div className="h-full flex flex-col">
              {isFullscreen && (
                <div className="flex items-center justify-between p-4 border-b bg-gray-50">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    <span className="font-medium">Documento da Fatura #{invoiceId}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Button size="sm" variant="outline" onClick={handleZoomOut} disabled={zoomLevel <= 25}>
                        <ZoomOut className="w-4 h-4" />
                      </Button>
                      <span className="text-xs text-gray-600 min-w-[50px] text-center">
                        {zoomLevel}%
                      </span>
                      <Button size="sm" variant="outline" onClick={handleZoomIn} disabled={zoomLevel >= 500}>
                        <ZoomIn className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleRotate}>
                        <RotateCw className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={resetView}>
                        Reset
                      </Button>
                    </div>
                    <Button size="sm" variant="outline" onClick={toggleFullscreen}>
                      <Minimize2 className="w-4 h-4 mr-2" />
                      Sair do Fullscreen
                    </Button>
                  </div>
                </div>
              )}
              <div 
                className="flex-1 overflow-hidden bg-gray-100 flex items-center justify-center p-4 relative"
                onWheel={handleWheel}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onDoubleClick={handleDoubleClick}
                style={{ cursor: zoomLevel > 100 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
              >
                {fileType === 'pdf' ? (
                  <div className="bg-white rounded-lg p-12 text-center shadow-lg max-w-md">
                    <FileText className="w-24 h-24 text-gray-400 mx-auto mb-6" />
                    <p className="text-lg text-gray-700 mb-3 font-medium">Visualização de PDF</p>
                    <p className="text-sm text-gray-500 mb-6">
                      Use Ctrl + scroll do mouse ou gestos do touchpad para dar zoom
                    </p>
                    <Button>
                      <Eye className="w-4 h-4 mr-2" />
                      Abrir PDF
                    </Button>
                  </div>
                ) : (
                  <div 
                    className="relative bg-white rounded-lg shadow-lg overflow-hidden select-none"
                    style={{
                      transform: `translate(${imagePosition.x}px, ${imagePosition.y}px) scale(${zoomLevel / 100}) rotate(${rotation}deg)`,
                      transition: isDragging ? 'none' : 'transform 0.3s ease-in-out',
                      transformOrigin: 'center center'
                    }}
                  >
                    <img
                      src={fileUrl}
                      alt="Documento da fatura"
                      className="max-w-none h-auto pointer-events-none"
                      draggable={false}
                      style={{
                        width: isFullscreen ? 'auto' : '600px',
                        maxHeight: isFullscreen ? '80vh' : '600px',
                        objectFit: 'contain'
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                <p className="text-lg text-gray-600 mb-2">
                  Nenhum documento anexado
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Faça upload de um documento para visualizá-lo aqui com zoom interativo
                </p>
                <div className="text-xs text-gray-400 space-y-1">
                  <p>💡 Dicas de navegação:</p>
                  <p>• Ctrl + scroll do mouse para zoom</p>
                  <p>• Gestos de pinch no touchpad</p>
                  <p>• Duplo clique para zoom rápido</p>
                  <p>• Arrastar para mover quando ampliado</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}