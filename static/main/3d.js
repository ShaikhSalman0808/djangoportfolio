// Initialize particles background
document.addEventListener('DOMContentLoaded', function() {
    // Particles.js configuration
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: '#00ffff' },
            shape: { type: 'circle' },
            opacity: {
                value: 0.5,
                random: true,
                animation: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
            },
            size: {
                value: 3,
                random: true,
                animation: { enable: true, speed: 4, size_min: 0.3, sync: false }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#ff00ff',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false,
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: { enable: true, mode: 'repulse' },
                onclick: { enable: true, mode: 'push' },
                resize: true
            }
        },
        retina_detect: true
    });
});
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

// Get the profile canvas container
const container = document.getElementById('profile-canvas');
if (container) {
    // Set up renderer
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Create a complex geometry
    const geometry = new THREE.IcosahedronGeometry(1, 1);
    const material = new THREE.MeshPhongMaterial({
        color: 0x00ffff,
        emissive: 0x002222,
        specular: 0xff00ff,
        shininess: 100,
        wireframe: true,
        transparent: true,
        opacity: 0.9
    });

    const icosahedron = new THREE.Mesh(geometry, material);
    
    // Add outer glow
    const glowGeometry = new THREE.IcosahedronGeometry(1.2, 1);
    const glowMaterial = new THREE.MeshPhongMaterial({
        color: 0xff00ff,
        emissive: 0x330033,
        transparent: true,
        opacity: 0.3,
        wireframe: true
    });
    
    const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glowMesh);
    const cube = new THREE.Mesh(geometry, material);
    
    // Add lights
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(2, 2, 2);
    scene.add(light);
    
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);

    scene.add(cube);
    camera.position.z = 2;

    // Animation function
    function animate() {
        requestAnimationFrame(animate);

        icosahedron.rotation.x += 0.005;
        icosahedron.rotation.y += 0.007;
        glowMesh.rotation.x = icosahedron.rotation.x;
        glowMesh.rotation.y = icosahedron.rotation.y;

        // Pulsating effect
        const pulseFactor = (Math.sin(Date.now() * 0.003) + 1) * 0.1;
        icosahedron.scale.set(1 + pulseFactor, 1 + pulseFactor, 1 + pulseFactor);
        glowMesh.scale.set(1.2 + pulseFactor, 1.2 + pulseFactor, 1.2 + pulseFactor);

        renderer.render(scene, camera);
    }
    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        if (container.clientWidth > 0 && container.clientHeight > 0) {
            renderer.setSize(container.clientWidth, container.clientHeight);
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
        }
    });
}

// Add 3D effect to project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = -(x - centerX) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});