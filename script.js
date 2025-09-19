// Global variables
let scene, camera, renderer, car;
let isAnimationComplete = false;
let messageElement;

// Initialize the scene
function init() {
    // Create scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    
    // Create camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 5, 10);
    camera.lookAt(0, 0, 0);
    
    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    document.getElementById('container').appendChild(renderer.domElement);
    
    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    // Add ground plane
    const groundGeometry = new THREE.PlaneGeometry(50, 50);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x333333,
        roughness: 0.8,
        metalness: 0.2
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    
    // Create a simple car model
    createSimpleCar();
    
    // Create message element
    createMessageElement();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
    
    // Start animation loop
    animate();
    
    // Hide loading indicator after everything is set up
    document.getElementById('loading').style.opacity = 0;
}

// Create a simple car model
function createSimpleCar() {
    // Car body
    const carGroup = new THREE.Group();
    
    const bodyGeometry = new THREE.BoxGeometry(2, 0.6, 4);
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.6;
    body.castShadow = true;
    carGroup.add(body);
    
    // Car cabin
    const cabinGeometry = new THREE.BoxGeometry(1.5, 0.5, 2);
    const cabinMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
    cabin.position.y = 1.15;
    cabin.position.z = -0.2;
    cabin.castShadow = true;
    carGroup.add(cabin);
    
    // Wheels
    const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
    const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    
    const wheelPositions = [
        { x: -1, y: 0.4, z: -1.3 },
        { x: 1, y: 0.4, z: -1.3 },
        { x: -1, y: 0.4, z: 1.3 },
        { x: 1, y: 0.4, z: 1.3 }
    ];
    
    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(pos.x, pos.y, pos.z);
        wheel.castShadow = true;
        carGroup.add(wheel);
    });
    
    // Position the car off-screen initially
    carGroup.position.set(-20, 0, 0);
    carGroup.rotation.y = Math.PI / 4; // Initial rotation for drifting effect
    
    scene.add(carGroup);
    car = carGroup;
    console.log('Car created:', car);
}

// Create the birthday message element
function createMessageElement() {
    messageElement = document.createElement('div');
    messageElement.className = 'message';
    messageElement.textContent = 'joidiversi Kamatcho';
    document.body.appendChild(messageElement);
    console.log('Message element created:', messageElement);
}

// Handle window resize
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Animate car drifting if not complete
    if (car && !isAnimationComplete) {
        animateCarDrift();
    } else if (!car) {
        console.error('Car is not defined in animate function');
    }
    
    renderer.render(scene, camera);
}

// Car drifting animation
function animateCarDrift() {
    // Current car position
    const currentX = car.position.x;
    
    if (currentX < 0) {
        // Move car from left to center with acceleration
        const speed = 0.1; // Constant speed for simplicity
        car.position.x += speed;
        
        // Add some vertical bounce
        car.position.y = 0.1 * Math.sin(currentX * 0.5) + 0.1;
        
        // Adjust car rotation for drifting effect
        if (currentX < -10) {
            // Initial approach
            car.rotation.y = Math.PI / 4;
        } else if (currentX < -5) {
            // Start drifting
            car.rotation.y = Math.PI / 4 - (Math.PI / 4) * ((currentX + 10) / 5);
        } else {
            // Final drift to center
            car.rotation.y = -Math.PI / 12 * ((currentX + 5) / 5);
        }
    } else {
        // Car has reached center, show message
        if (!isAnimationComplete) {
            isAnimationComplete = true;
            showBirthdayMessage();
            console.log('Animation complete, showing message');
        }
    }
}

// Show birthday message animation
function showBirthdayMessage() {
    setTimeout(() => {
        messageElement.classList.add('visible');
    }, 1000);
}

// Start the application
console.log('Starting application...');
init();