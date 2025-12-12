import * as THREE from 'three';

export class Player {
    constructor(scene, camera, domElement) {
        this.scene = scene;
        this.camera = camera;
        this.domElement = domElement;

        // State
        this.isLocked = false;
        this.position = new THREE.Vector3(0, 2, 0);
        this.velocity = new THREE.Vector3();
        this.direction = new THREE.Vector3();
        this.isGrounded = false;

        // Parameters
        this.speed = 10.0;
        this.jumpForce = 15.0;
        this.gravity = 30.0;
        this.mouseSensitivity = 0.002;

        // Camera setup
        this.pitchObject = new THREE.Object3D();
        this.pitchObject.add(camera);

        this.yawObject = new THREE.Object3D();
        this.yawObject.position.y = 2;
        this.yawObject.add(this.pitchObject);

        scene.add(this.yawObject);

        // Input state
        this.moveForward = false;
        this.moveBackward = false;
        this.moveLeft = false;
        this.moveRight = false;
        this.canJump = false;

        this.initEvents();
    }

    initEvents() {
        // Pointer Lock
        document.addEventListener('click', () => {
            if (!this.isLocked) {
                this.domElement.requestPointerLock();
            }
        });

        document.addEventListener('pointerlockchange', () => {
            this.isLocked = document.pointerLockElement === this.domElement;
        });

        // Mouse Look
        document.addEventListener('mousemove', (event) => {
            if (!this.isLocked) return;

            const movementX = event.movementX || 0;
            const movementY = event.movementY || 0;

            this.yawObject.rotation.y -= movementX * this.mouseSensitivity;
            this.pitchObject.rotation.x -= movementY * this.mouseSensitivity;

            // Clamp pitch
            this.pitchObject.rotation.x = Math.max(
                -Math.PI / 2,
                Math.min(Math.PI / 2, this.pitchObject.rotation.x)
            );
        });

        // Keyboard
        document.addEventListener('keydown', (event) => this.onKeyDown(event));
        document.addEventListener('keyup', (event) => this.onKeyUp(event));
    }

    onKeyDown(event) {
        switch (event.code) {
            case 'ArrowUp':
            case 'KeyW':
                this.moveForward = true;
                break;
            case 'ArrowLeft':
            case 'KeyA':
                this.moveLeft = true;
                break;
            case 'ArrowDown':
            case 'KeyS':
                this.moveBackward = true;
                break;
            case 'ArrowRight':
            case 'KeyD':
                this.moveRight = true;
                break;
            case 'Space':
                if (this.canJump === true) this.velocity.y += this.jumpForce;
                this.canJump = false;
                break;
        }
    }

    onKeyUp(event) {
        switch (event.code) {
            case 'ArrowUp':
            case 'KeyW':
                this.moveForward = false;
                break;
            case 'ArrowLeft':
            case 'KeyA':
                this.moveLeft = false;
                break;
            case 'ArrowDown':
            case 'KeyS':
                this.moveBackward = false;
                break;
            case 'ArrowRight':
            case 'KeyD':
                this.moveRight = false;
                break;
        }
    }

    update(dt) {
        if (!this.isLocked) return;

        // Movement
        this.direction.z = Number(this.moveForward) - Number(this.moveBackward);
        this.direction.x = Number(this.moveRight) - Number(this.moveLeft);
        this.direction.normalize(); // Ensure consistent speed in all directions

        if (this.moveForward || this.moveBackward) {
            this.velocity.z -= this.direction.z * this.speed * dt * 5.0; // Acceleration
        }
        if (this.moveLeft || this.moveRight) {
            this.velocity.x -= this.direction.x * this.speed * dt * 5.0;
        }

        // Apply Velocity
        // Move Forward/Backward relative to look direction
        const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.yawObject.quaternion);
        forward.y = 0;
        forward.normalize();

        // Move Left/Right relative to look direction
        const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.yawObject.quaternion);

        const moveVector = new THREE.Vector3();
        if (this.moveForward) moveVector.add(forward);
        if (this.moveBackward) moveVector.sub(forward);
        if (this.moveRight) moveVector.add(right);
        if (this.moveLeft) moveVector.sub(right);

        if (moveVector.length() > 0) moveVector.normalize();

        // Simple friction/damping for x/z
        this.velocity.x -= this.velocity.x * 10.0 * dt;
        this.velocity.z -= this.velocity.z * 10.0 * dt;

        // Gravity
        this.velocity.y -= this.gravity * dt;

        // Apply movement
        this.yawObject.position.addScaledVector(moveVector, this.speed * dt); // Direct movement for responsiveness
        this.yawObject.position.y += this.velocity.y * dt;

        // Floor Collision / Ground Check
        if (this.yawObject.position.y < 2) {
            this.velocity.y = 0;
            this.yawObject.position.y = 2;
            this.canJump = true;
        }
    }
}
