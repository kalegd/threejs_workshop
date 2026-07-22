/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { Vector2 } from 'three';

class InputHandler {
    init(container, renderer) {
        this._container = container;
        this._renderer = renderer;
        this._renderer.domElement.tabIndex = "1";
        this._pointerPosition = new Vector2();
        this._pointerPressed = false;
        this._keysPressed = new Set();
        this._keyCodesPressed = new Set();
        this._container.style.position = 'relative';
        this._addEventListeners();
    }

    _addEventListeners() {
        this._container.addEventListener('keydown', (event) => {
            this._keysPressed.add(event.key);
            this._keyCodesPressed.add(event.code);
        });
        this._container.addEventListener('keyup', (event) => {
            this._keysPressed.delete(event.key);
            this._keyCodesPressed.delete(event.code);
        });
        window.addEventListener('blur', () => {
            this._keysPressed.clear();
            this._keyCodesPressed.clear();
        });
        this._renderer.domElement.addEventListener( 'mousedown', () => {
            this._pointerPressed = true;
        });
        this._renderer.domElement.addEventListener( 'mouseup', () => {
            this._pointerPressed = false;
        });
        this._renderer.domElement.addEventListener( 'mousemove', (event) =>{
            let rect = event.target.getBoundingClientRect();
            this._pointerPosition.x = ((event.clientX - rect.left)
                / this._renderer.domElement.clientWidth) * 2 - 1;
            this._pointerPosition.y = -((event.clientY - rect.top)
                / this._renderer.domElement.clientHeight) * 2 + 1;
        });
        this._container.addEventListener('mouseup', () => {
            this._renderer.domElement.focus();
        });
    }

    getPointerPosition() {
        return this._pointerPosition;
    }

    isPointerPressed() {
        return this._pointerPressed;
    }

    isKeyPressed(key) {
        return this._keysPressed.has(key);
    }

    isKeyCodePressed(code) {
        return this._keyCodesPressed.has(code);
    }
}

let inputHandler = new InputHandler();
export default inputHandler;
