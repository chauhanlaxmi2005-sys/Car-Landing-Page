// Three.js 3D Car Viewer
// Enhanced interactive 3D car visualization with mouse controls

class ThreeCarViewer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.carModel = null;
        this.lights = [];
        this.controls = {};
        
        this.init();
    }
    
    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0e27);
        this.scene.fog = new THREE.Fog(0x0a0e27, 100, 1000);
        
        // Camera setup
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.set(0, 2, 5);
        this.camera.lookAt(0, 1, 0);
        
        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
        this.container.appendChild(this.renderer.domElement);
        
        // Create car model
        this.createCarModel();
        
        // Setup lighting
        this.setupLighting();
        
        // Setup controls
        this.setupControls();
        
        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Start animation loop
        this.animate();
    }
    
    createCarModel() {
        // Create a simple 3D car using basic geometries
        // Main body
        const bodyGeometry = new THREE.BoxGeometry(2, 1.2, 4.5);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: 0x00d4ff,
            metalness: 0.8,
            roughness: 0.2,
            emissive: 0x003366
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        body.position.y = 1.2;
        
        // Cabin
        const cabinGeometry = new THREE.BoxGeometry(1.8, 0.8, 2);
        const cabinMaterial = new THREE.MeshStandardMaterial({
            color: 0x004080,
            metalness: 0.7,
            roughness: 0.3
        });
        const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
        cabin.castShadow = true;
        cabin.receiveShadow = true;
        cabin.position.set(0, 2, -0.3);
        
        // Wheels
        const wheels = this.createWheels();
        
        // Windshield
        const windshieldGeometry = new THREE.PlaneGeometry(1.6, 0.6);
        const windshieldMaterial = new THREE.MeshStandardMaterial({
            color: 0x6699ff,
            metalness: 0.1,
            roughness: 0.8,
            transparent: true,
            opacity: 0.3
        });
        const windshield = new THREE.Mesh(windshieldGeometry, windshieldMaterial);
        windshield.position.set(0, 2.3, 0.5);
        windshield.rotation.x = -0.4;
        
        // Headlights
        const headlights = this.createHeadlights();
        
        // Group all parts
        this.carModel = new THREE.Group();
        this.carModel.add(body);
        this.carModel.add(cabin);
        this.carModel.add(windshield);
        wheels.forEach(wheel => this.carModel.add(wheel));
        headlights.forEach(light => this.carModel.add(light));
        
        this.scene.add(this.carModel);
    }
    
    createWheels() {
        const wheels = [];
        const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.25, 32);
        const wheelMaterial = new THREE.MeshStandardMaterial({
            color: 0x333333,
            metalness: 0.6,
            roughness: 0.4
        });
        
        // Wheel positions
        const positions = [
            { x: -0.9, z: 1 },
            { x: 0.9, z: 1 },
            { x: -0.9, z: -1.2 },
            { x: 0.9, z: -1.2 }
        ];
        
        positions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, 0.4, pos.z);
            wheel.castShadow = true;
            wheel.receiveShadow = true;
            wheels.push(wheel);
        });
        
        return wheels;
    }
    
    createHeadlights() {
        const lights = [];
        const headlightGeometry = new THREE.SphereGeometry(0.2, 16, 16);
        const headlightMaterial = new THREE.MeshStandardMaterial({
            color: 0xffff99,
            metalness: 0.9,
            roughness: 0.1,
            emissive: 0xffff00
        });
        
        for (let i = 0; i < 2; i++) {
            const headlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
            headlight.position.set(i === 0 ? -0.6 : 0.6, 1.8, 2.2);
            headlight.castShadow = true;
            lights.push(headlight);
        }
        
        return lights;
    }
    
    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        // Directional light (main light)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 8, 5);
        directionalLight.target.position.set(0, 1, 0);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.left = -20;
        directionalLight.shadow.camera.right = 20;
        directionalLight.shadow.camera.top = 20;
        directionalLight.shadow.camera.bottom = -20;
        this.scene.add(directionalLight);
        
        // Point lights for accent
        const pointLight1 = new THREE.PointLight(0x00d4ff, 0.5, 20);
        pointLight1.position.set(-5, 3, 3);
        this.scene.add(pointLight1);
        
        const pointLight2 = new THREE.PointLight(0xff00ff, 0.3, 20);
        pointLight2.position.set(5, 3, -3);
        this.scene.add(pointLight2);
        
        // Ground plane for shadow
        const groundGeometry = new THREE.PlaneGeometry(100, 100);
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a2e,
            metalness: 0.1,
            roughness: 0.8
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        ground.position.y = -0.5;
        this.scene.add(ground);
    }
    
    setupControls() {
        // Mouse controls
        this.controls.mouse = {
            down: false,
            x: 0,
            y: 0,
            targetRotationX: 0,
            targetRotationY: 0
        };
        
        this.container.addEventListener('mousedown', (e) => {
            this.controls.mouse.down = true;
            this.controls.mouse.x = e.clientX;
            this.controls.mouse.y = e.clientY;
        });
        
        this.container.addEventListener('mousemove', (e) => {
            if (!this.controls.mouse.down) return;
            
            const deltaX = e.clientX - this.controls.mouse.x;
            const deltaY = e.clientY - this.controls.mouse.y;
            
            this.controls.mouse.targetRotationY += deltaX * 0.01;
            this.controls.mouse.targetRotationX += deltaY * 0.01;
            
            // Clamp rotation
            this.controls.mouse.targetRotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.controls.mouse.targetRotationX));
            
            this.controls.mouse.x = e.clientX;
            this.controls.mouse.y = e.clientY;
        });
        
        this.container.addEventListener('mouseup', () => {
            this.controls.mouse.down = false;
        });
        
        this.container.addEventListener('mouseleave', () => {
            this.controls.mouse.down = false;
        });
        
        // Touch controls for mobile
        this.container.addEventListener('touchstart', (e) => {
            this.controls.mouse.down = true;
            this.controls.mouse.x = e.touches[0].clientX;
            this.controls.mouse.y = e.touches[0].clientY;
        });
        
        this.container.addEventListener('touchmove', (e) => {
            if (!this.controls.mouse.down) return;
            
            const deltaX = e.touches[0].clientX - this.controls.mouse.x;
            const deltaY = e.touches[0].clientY - this.controls.mouse.y;
            
            this.controls.mouse.targetRotationY += deltaX * 0.01;
            this.controls.mouse.targetRotationX += deltaY * 0.01;
            
            this.controls.mouse.targetRotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.controls.mouse.targetRotationX));
            
            this.controls.mouse.x = e.touches[0].clientX;
            this.controls.mouse.y = e.touches[0].clientY;
        });
        
        this.container.addEventListener('touchend', () => {
            this.controls.mouse.down = false;
        });
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        if (this.carModel) {
            // Smooth rotation
            this.carModel.rotation.y += (this.controls.mouse.targetRotationY - this.carModel.rotation.y) * 0.1;
            this.carModel.rotation.x += (this.controls.mouse.targetRotationX - this.carModel.rotation.x) * 0.1;
            
            // Auto-rotate when not dragging
            if (!this.controls.mouse.down) {
                this.carModel.rotation.y += 0.002;
            }
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(width, height);
    }
    
    // Public methods
    changeCarColor(hexColor) {
        if (this.carModel && this.carModel.children[0]) {
            const material = this.carModel.children[0].material;
            material.color.setHex(parseInt(hexColor, 16));
        }
    }
    
    rotateAuto() {
        // Handle auto-rotation - already implemented in animate loop
        this.controls.mouse.down = false;
    }
}

// Initialize 3D viewer when page loads
document.addEventListener('DOMContentLoaded', () => {
    const threeDContainer = document.getElementById('three-d-viewer');
    if (threeDContainer) {
        window.carViewer = new ThreeCarViewer('three-d-viewer');
    }
});

// Expose changeCarColor to global scope for onclick handlers
window.changeCarColorThree = function(hexColor) {
    if (window.carViewer) {
        window.carViewer.changeCarColor(hexColor);
    }
};
