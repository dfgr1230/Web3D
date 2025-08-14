import { Project } from "@/types";

export interface ExportOptions {
  format: "glb" | "gltf" | "html" | "json";
  includeHotspots?: boolean;
  compress?: boolean;
  quality?: "low" | "medium" | "high";
}

export interface ExportResult {
  success: boolean;
  data?: Blob | string;
  error?: string;
  filename?: string;
}

export class ExportService {
  /**
   * Exporta un proyecto 3D a formato GLB
   */
  static async exportToGLB(
    project: Project,
    options: ExportOptions = { format: "glb", includeHotspots: true }
  ): Promise<ExportResult> {
    try {
      // Obtener el modelo 3D del proyecto
      const modelAsset = project.assets?.find(asset => asset.type === "GLB");
      if (!modelAsset?.url) {
        return {
          success: false,
          error: "No se encontró un modelo 3D para exportar",
        };
      }

      // Descargar el modelo
      const response = await fetch(modelAsset.url);
      const modelBlob = await response.blob();

      // Si se incluyen hotspots, modificar el modelo
      if (options.includeHotspots && project.hotspots?.length) {
        // Aquí se procesaría el modelo para incluir los hotspots
        // Por ahora, devolvemos el modelo original
        return {
          success: true,
          data: modelBlob,
          filename: `${project.title || "proyecto"}.glb`,
        };
      }

      return {
        success: true,
        data: modelBlob,
        filename: `${project.title || "proyecto"}.glb`,
      };
    } catch (error) {
      return {
        success: false,
        error: `Error al exportar a GLB: ${error instanceof Error ? error.message : "Error desconocido"}`,
      };
    }
  }

  /**
   * Exporta un proyecto a formato HTML standalone
   */
  static async exportToHTML(
    project: Project,
    options: ExportOptions = { format: "html", includeHotspots: true }
  ): Promise<ExportResult> {
    try {
      const htmlContent = this.generateHTMLContent(project, options);

      const blob = new Blob([htmlContent], { type: "text/html" });

      return {
        success: true,
        data: blob,
        filename: `${project.title || "proyecto"}.html`,
      };
    } catch (error) {
      return {
        success: false,
        error: `Error al exportar a HTML: ${error instanceof Error ? error.message : "Error desconocido"}`,
      };
    }
  }

  /**
   * Exporta un proyecto a formato JSON
   */
  static async exportToJSON(
    project: Project,
    options: ExportOptions = { format: "json", includeHotspots: true }
  ): Promise<ExportResult> {
    try {
      const exportData = {
        project: {
          id: project.id,
          title: project.title,
          description: project.description,
          type: project.type,
          settings: project.settings,
          createdAt: project.createdAt,
          updatedAt: project.updatedAt,
        },
        assets: project.assets,
        hotspots: options.includeHotspots ? project.hotspots : [],
        metadata: {
          exportedAt: new Date().toISOString(),
          version: "1.0.0",
          format: "json",
        },
      };

      const jsonString = JSON.stringify(exportData, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });

      return {
        success: true,
        data: blob,
        filename: `${project.title || "proyecto"}.json`,
      };
    } catch (error) {
      return {
        success: false,
        error: `Error al exportar a JSON: ${error instanceof Error ? error.message : "Error desconocido"}`,
      };
    }
  }

  /**
   * Genera contenido HTML standalone
   */
  private static generateHTMLContent(
    project: Project,
    options: ExportOptions
  ): string {
    const modelAsset = project.assets?.find(asset => asset.type === "GLB");
    const modelUrl = modelAsset?.url || "";

    const hotspotsData = options.includeHotspots
      ? JSON.stringify(project.hotspots || [])
      : "[]";

    return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.title || "Experiencia 3D"}</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
            background: #000;
            overflow: hidden;
        }
        #viewer {
            width: 100vw;
            height: 100vh;
        }
        .loading {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: white;
            font-size: 18px;
        }
        .hotspot {
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .hotspot:hover {
            background: rgba(255, 255, 255, 1);
            transform: scale(1.2);
        }
        .hotspot-info {
            position: absolute;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 10px;
            border-radius: 5px;
            max-width: 200px;
            display: none;
        }
    </style>
</head>
<body>
    <div id="viewer">
        <div class="loading">Cargando experiencia 3D...</div>
    </div>

    <script type="module">
        import * as THREE from 'https://unpkg.com/three@0.158.0/build/three.module.js';
        import { GLTFLoader } from 'https://unpkg.com/three@0.158.0/examples/jsm/loaders/GLTFLoader.js';
        import { OrbitControls } from 'https://unpkg.com/three@0.158.0/examples/jsm/controls/OrbitControls.js';

        // Configuración
        const hotspotsData = ${hotspotsData};
        const modelUrl = "${modelUrl}";

        // Escena
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000);

        // Cámara
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.set(0, 0, 5);

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        document.getElementById('viewer').appendChild(renderer.domElement);

        // Controles
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;

        // Luces
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(1, 1, 1);
        scene.add(directionalLight);

        // Cargar modelo
        const loader = new GLTFLoader();
        if (modelUrl) {
            loader.load(modelUrl, (gltf) => {
                scene.add(gltf.scene);
                
                // Centrar modelo
                const box = new THREE.Box3().setFromObject(gltf.scene);
                const center = box.getCenter(new THREE.Vector3());
                gltf.scene.position.sub(center);
                
                // Ajustar cámara
                const size = box.getSize(new THREE.Vector3());
                const maxDim = Math.max(size.x, size.y, size.z);
                camera.position.set(0, 0, maxDim * 2);
                controls.update();
                
                // Ocultar loading
                document.querySelector('.loading').style.display = 'none';
            }, undefined, (error) => {
                console.error('Error cargando modelo:', error);
                document.querySelector('.loading').textContent = 'Error cargando modelo';
            });
        } else {
            // Modelo de ejemplo si no hay URL
            const geometry = new THREE.BoxGeometry(1, 1, 1);
            const material = new THREE.MeshPhongMaterial({ color: 0x00ff00 });
            const cube = new THREE.Mesh(geometry, material);
            scene.add(cube);
            document.querySelector('.loading').style.display = 'none';
        }

        // Renderizar hotspots si existen
        if (hotspotsData.length > 0) {
            hotspotsData.forEach((hotspot, index) => {
                const hotspotElement = document.createElement('div');
                hotspotElement.className = 'hotspot';
                hotspotElement.style.left = (50 + hotspot.position.x * 10) + '%';
                hotspotElement.style.top = (50 + hotspot.position.y * 10) + '%';
                
                const infoElement = document.createElement('div');
                infoElement.className = 'hotspot-info';
                infoElement.innerHTML = \`
                    <strong>\${hotspot.content.title}</strong><br>
                    \${hotspot.content.description}
                \`;
                
                hotspotElement.appendChild(infoElement);
                document.getElementById('viewer').appendChild(hotspotElement);
                
                hotspotElement.addEventListener('click', () => {
                    infoElement.style.display = infoElement.style.display === 'block' ? 'none' : 'block';
                });
            });
        }

        // Animación
        function animate() {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        }
        animate();

        // Responsive
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    </script>
</body>
</html>`;
  }

  /**
   * Descarga un archivo
   */
  static downloadFile(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Exporta un proyecto según el formato especificado
   */
  static async exportProject(
    project: Project,
    options: ExportOptions
  ): Promise<ExportResult> {
    switch (options.format) {
      case "glb":
        return this.exportToGLB(project, options);
      case "html":
        return this.exportToHTML(project, options);
      case "json":
        return this.exportToJSON(project, options);
      default:
        return {
          success: false,
          error: `Formato no soportado: ${options.format}`,
        };
    }
  }
}
