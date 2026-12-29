export class RadarMath {
    constructor() {
        this._homographyCache = new Map();
    }
    orderQuadClockwise(points) {
        if (!Array.isArray(points) || points.length !== 4) return null;
        const pts = [];
        for (let i = 0; i < 4; i++) {
            const p = points[i];
            if (!Array.isArray(p) || p.length < 2) return null;
            const u = parseFloat(p[0]);
            const v = parseFloat(p[1]);
            if (!Number.isFinite(u) || !Number.isFinite(v)) return null;
            pts.push([u, v]);
        }
        const cu = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4.0;
        const cv = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4.0;
        pts.sort((a, b) => Math.atan2(a[1] - cv, a[0] - cu) - Math.atan2(b[1] - cv, b[0] - cu));
        let area2 = 0.0;
        for (let i = 0; i < 4; i++) {
            const p0 = pts[i];
            const p1 = pts[(i + 1) % 4];
            const p2 = pts[(i + 2) % 4];
            const e1u = p1[0] - p0[0];
            const e1v = p1[1] - p0[1];
            const e2u = p2[0] - p1[0];
            const e2v = p2[1] - p1[1];
            const cross = e1u * e2v - e1v * e2u;
            if (cross <= 1e-2) return null;
            area2 += p0[0] * p1[1] - p1[0] * p0[1];
        }
        if (Math.abs(area2) * 0.5 <= 1.0) return null;
        let idx0 = 0;
        for (let i = 1; i < 4; i++) {
            const sI = pts[i][0] + pts[i][1];
            const s0 = pts[idx0][0] + pts[idx0][1];
            if (sI < s0 - 1e-6 || (Math.abs(sI - s0) <= 1e-6 && pts[i][1] < pts[idx0][1])) {
                idx0 = i;
            }
        }
        return [
            pts[idx0],
            pts[(idx0 + 1) % 4],
            pts[(idx0 + 2) % 4],
            pts[(idx0 + 3) % 4]
        ];
    }
    _solveLinear8x8(matrixA, vecB) {
        const n = 8;
        const aug = matrixA.map((row, i) => [...row, vecB[i]]);
        for (let col = 0; col < n; col++) {
            let pivotRow = col;
            let maxAbs = Math.abs(aug[col][col]);
            for (let r = col + 1; r < n; r++) {
                const v = Math.abs(aug[r][col]);
                if (v > maxAbs) {
                    maxAbs = v;
                    pivotRow = r;
                }
            }
            if (maxAbs < 1e-10) return null;
            if (pivotRow !== col) {
                const tmp = aug[col];
                aug[col] = aug[pivotRow];
                aug[pivotRow] = tmp;
            }
            const pivot = aug[col][col];
            for (let j = col; j <= n; j++) {
                aug[col][j] /= pivot;
            }
            for (let r = 0; r < n; r++) {
                if (r === col) continue;
                const factor = aug[r][col];
                if (factor === 0.0) continue;
                for (let j = col; j <= n; j++) {
                    aug[r][j] -= factor * aug[col][j];
                }
            }
        }
        return aug.map(row => row[n]);
    }
    _invert3x3(m) {
        const [a, b, c] = m[0];
        const [d, e, f] = m[1];
        const [g, h, i] = m[2];
        const c00 = e * i - f * h;
        const c01 = -(d * i - f * g);
        const c02 = d * h - e * g;
        const c10 = -(b * i - c * h);
        const c11 = a * i - c * g;
        const c12 = -(a * h - b * g);
        const c20 = b * f - c * e;
        const c21 = -(a * f - c * d);
        const c22 = a * e - b * d;
        const det = a * c00 + b * c01 + c * c02;
        if (Math.abs(det) < 1e-10) return null;
        const invDet = 1.0 / det;
        return [
            [c00 * invDet, c10 * invDet, c20 * invDet],
            [c01 * invDet, c11 * invDet, c21 * invDet],
            [c02 * invDet, c12 * invDet, c22 * invDet]
        ];
    }
    computeHomographyFromRect(quad, widthM, lengthM) {
        const ordered = this.orderQuadClockwise(quad);
        if (!ordered) return null;
        const w = parseFloat(widthM);
        const l = parseFloat(lengthM);
        if (!Number.isFinite(w) || !Number.isFinite(l) || w <= 0.05 || l <= 0.05) return null;
        const worldPts = [[0.0, 0.0], [w, 0.0], [w, l], [0.0, l]];
        const matA = [];
        const vecB = [];
        for (let i = 0; i < 4; i++) {
            const [xw, yw] = worldPts[i];
            const [u, v] = ordered[i];
            matA.push([xw, yw, 1.0, 0.0, 0.0, 0.0, -xw * u, -yw * u]);
            vecB.push(u);
            matA.push([0.0, 0.0, 0.0, xw, yw, 1.0, -xw * v, -yw * v]);
            vecB.push(v);
        }
        const sol = this._solveLinear8x8(matA, vecB);
        if (!sol) return null;
        const H = [
            [sol[0], sol[1], sol[2]],
            [sol[3], sol[4], sol[5]],
            [sol[6], sol[7], 1.0]
        ];
        const H_inv = this._invert3x3(H);
        if (!H_inv) return null;
        return { H, H_inv, quad: ordered, width_m: w, length_m: l };
    }
    applyHomography(mat, x, y, requirePositiveW = false) {
        if (!mat) return null;
        const w = mat[2][0] * x + mat[2][1] * y + mat[2][2];
        if (requirePositiveW) {
            if (w <= 1e-5) return null;
        } else if (Math.abs(w) < 1e-5) {
            return null;
        }
        const u = (mat[0][0] * x + mat[0][1] * y + mat[0][2]) / w;
        const v = (mat[1][0] * x + mat[1][1] * y + mat[1][2]) / w;
        if (!Number.isFinite(u) || !Number.isFinite(v)) return null;
        return [u, v];
    }
    getMapHomography(globalConfig) {
        const cfg = globalConfig || {};
        const is3dSelected = (cfg.projection_mode === 'perspective_3d');
        if (!is3dSelected) {
            return { active: false, is_3d_selected: false, H: null, H_inv: null, quad: null, width_m: 0, length_m: 0 };
        }
        const calib = cfg.calib_3d;
        if (!calib || typeof calib !== 'object') {
            return { active: false, is_3d_selected: true, H: null, H_inv: null, quad: null, width_m: 0, length_m: 0 };
        }
        let cacheKey = '';
        try {
            cacheKey = JSON.stringify({ q: calib.quad, w: calib.width_m, l: calib.length_m });
        } catch (e) {
            return { active: false, is_3d_selected: true, H: null, H_inv: null, quad: null, width_m: 0, length_m: 0 };
        }
        const cached = this._homographyCache.get(cacheKey);
        if (cached) return cached;
        const solved = this.computeHomographyFromRect(calib.quad, calib.width_m, calib.length_m);
        const res = solved
            ? { active: true, is_3d_selected: true, ...solved }
            : { active: false, is_3d_selected: true, H: null, H_inv: null, quad: null, width_m: 0, length_m: 0 };
        if (this._homographyCache.size > 32) this._homographyCache.clear();
        this._homographyCache.set(cacheKey, res);
        return res;
    }
    calculate(cfg, point) {
        let xVal = point.x;
        let yVal = point.y;
        const rType = cfg.radar_type || 1;
        if (cfg.enable_correction !== false && rType === 1 && !cfg.ceiling_mount && yVal > 0) {
            const radarH = parseFloat(cfg.mount_height) || 2.5;
            const targetH = parseFloat(cfg.target_height) || 1.2;
            const hDiff = Math.abs(radarH - targetH);
            const xM = xVal / 1000.0;
            const yM = yVal / 1000.0;
            const slantDist = Math.sqrt(xM * xM + yM * yM);
            if (slantDist > hDiff) {
                const groundDist = Math.sqrt(slantDist * slantDist - hDiff * hDiff);
                const scaleK = groundDist / slantDist;
                xVal *= scaleK;
                yVal *= scaleK;
            } else {
                xVal = 0;
                yVal = 0;
            }
        }
        const xm = xVal / 1000.0;
        const ym = yVal / 1000.0;
        const ox = parseFloat(cfg.origin_x) || 50;
        const oy = parseFloat(cfg.origin_y) || 50;
        if (cfg.homography && cfg.homography.active) {
            const pt = this.radarLocalToCanvas(cfg, xm, ym);
            if (!pt) return { left: ox, top: oy, active: false };
            return { left: pt[0], top: pt[1], active: true };
        }
        let curXm = xm;
        if (cfg.mirror_x) {
            curXm = -curXm;
        }
        const rot = parseFloat(cfg.rotation) || 0;
        const baseRad = (rot - 90) * Math.PI / 180.0;
        const yVecX = Math.cos(baseRad);
        const yVecY = Math.sin(baseRad);
        const xVecX = Math.cos(baseRad + (Math.PI / 2));
        const xVecY = Math.sin(baseRad + (Math.PI / 2));
        const sx = parseFloat(cfg.scale_x) || 5;
        const sy = parseFloat(cfg.scale_y) || 5;
        const finalX = ox + (curXm * sx * xVecX) + (ym * sy * yVecX);
        const finalY = oy + (curXm * sx * xVecY) + (ym * sy * yVecY);
        return { left: finalX, top: finalY, active: true };
    }
    canvasToRadarLocal(cfg, px, py) {
        const ox = parseFloat(cfg.origin_x) || 50;
        const oy = parseFloat(cfg.origin_y) || 50;
        const sx = parseFloat(cfg.scale_x) || 5;
        const sy = parseFloat(cfg.scale_y) || 5;
        const rot = parseFloat(cfg.rotation) || 0;
        const baseRad = (rot - 90) * Math.PI / 180.0;
        const yVecX = Math.cos(baseRad);
        const yVecY = Math.sin(baseRad);
        const xVecX = Math.cos(baseRad + (Math.PI / 2));
        const xVecY = Math.sin(baseRad + (Math.PI / 2));
        if (cfg.homography && cfg.homography.active) {
            const gainX = parseFloat(cfg.gain_x) || 1.0;
            const gainY = parseFloat(cfg.gain_y) || 1.0;
            const originWorld = this.applyHomography(cfg.homography.H_inv, ox, oy);
            const ptWorld = this.applyHomography(cfg.homography.H_inv, px, py);
            if (!originWorld || !ptWorld) return null;
            const dxW = ptWorld[0] - originWorld[0];
            const dyW = ptWorld[1] - originWorld[1];
            let xm = (dxW * xVecX + dyW * xVecY) / gainX;
            let ym = (dxW * yVecX + dyW * yVecY) / gainY;
            if (cfg.mirror_x) xm = -xm;
            return { xm, ym };
        }
        const dx = px - ox;
        const dy = py - oy;
        let xm = (dx * xVecX + dy * xVecY) / (sx || 1);
        let ym = (dx * yVecX + dy * yVecY) / (sy || 1);
        if (cfg.mirror_x) {
            xm = -xm;
        }
        return { xm, ym };
    }
    radarLocalToCanvas(cfg, xm, ym) {
        let curXm = xm;
        if (cfg.mirror_x) {
            curXm = -curXm;
        }
        const rot = parseFloat(cfg.rotation) || 0;
        const baseRad = (rot - 90) * Math.PI / 180.0;
        const yVecX = Math.cos(baseRad);
        const yVecY = Math.sin(baseRad);
        const xVecX = Math.cos(baseRad + (Math.PI / 2));
        const xVecY = Math.sin(baseRad + (Math.PI / 2));
        const ox = parseFloat(cfg.origin_x) || 50;
        const oy = parseFloat(cfg.origin_y) || 50;
        if (cfg.homography && cfg.homography.active) {
            const gainX = parseFloat(cfg.gain_x) || 1.0;
            const gainY = parseFloat(cfg.gain_y) || 1.0;
            const originWorld = this.applyHomography(cfg.homography.H_inv, ox, oy);
            if (!originWorld) return null;
            const wx = originWorld[0] + (curXm * gainX * xVecX) + (ym * gainY * yVecX);
            const wy = originWorld[1] + (curXm * gainX * xVecY) + (ym * gainY * yVecY);
            const pt = this.applyHomography(cfg.homography.H, wx, wy, true);
            if (!pt) return null;
            return [parseFloat(pt[0].toFixed(2)), parseFloat(pt[1].toFixed(2))];
        }
        const sx = parseFloat(cfg.scale_x) || 5;
        const sy = parseFloat(cfg.scale_y) || 5;
        const px = ox + (curXm * sx * xVecX) + (ym * sy * yVecX);
        const py = oy + (curXm * sx * xVecY) + (ym * sy * yVecY);
        return [parseFloat(px.toFixed(2)), parseFloat(py.toFixed(2))];
    }
    getCentroid(points) {
        if (!points || points.length === 0) return [0, 0];
        let sx = 0, sy = 0;
        points.forEach(p => { sx += p[0]; sy += p[1]; });
        return [sx / points.length, sy / points.length];
    }
    isPointInPoly(x, y, poly) {
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            const xi = poly[i][0], yi = poly[i][1];
            const xj = poly[j][0], yj = poly[j][1];
            const intersect = ((yi > y) !== (yj > y)) &&
                (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
            if (intersect) inside = !inside;
        }
        return inside;
    }
}
export class TargetFilter {
    constructor() {
        this.tracks = new Map();
        this.lastFrameTime = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    }
    update(key, measX, measY, metadata = {}) {
        const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        let track = this.tracks.get(key);
        if (!track) {
            track = {
                id: key,
                x: measX,
                y: measY,
                vx: 0,
                vy: 0,
                targetX: measX,
                targetY: measY,
                lastUpdate: now,
                avgInterval: 0.1,
                alive: true,
                alpha: 1.0,
                metadata: metadata,
                history: [{ x: measX, y: measY, time: now }]
            };
            this.tracks.set(key, track);
            return track;
        }
        const dt = (now - track.lastUpdate) / 1000;
        if (dt < 0.025) {
            track.targetX = measX;
            track.targetY = measY;
            track.metadata = metadata;
            return track;
        }
        const safeDt = Math.max(0.01, Math.min(2.0, dt));
        track.avgInterval = track.avgInterval ? (track.avgInterval * 0.7 + safeDt * 0.3) : safeDt;
        track.lastUpdate = now;
        track.alive = true;
        track.metadata = metadata;
        const dist = Math.hypot(measX - track.x, measY - track.y);
        if (dist > 25) {
            track.x = measX;
            track.y = measY;
            track.targetX = measX;
            track.targetY = measY;
            track.vx = 0;
            track.vy = 0;
            track.history = [{ x: measX, y: measY, time: now }];
            return track;
        }
        const measVx = (measX - track.targetX) / safeDt;
        const measVy = (measY - track.targetY) / safeDt;
        const Kp = 0.85;
        const Kv = 0.40;
        track.targetX = measX;
        track.targetY = measY;
        track.x += Kp * (measX - track.x);
        track.y += Kp * (measY - track.y);
        track.vx = track.vx * (1 - Kv) + measVx * Kv;
        track.vy = track.vy * (1 - Kv) + measVy * Kv;
        return track;
    }
    step(now) {
        const dt = Math.max(0.001, Math.min(0.05, (now - this.lastFrameTime) / 1000));
        this.lastFrameTime = now;
        const activeTracks = [];
        for (const [key, track] of this.tracks.entries()) {
            const timeSinceUpdate = (now - track.lastUpdate) / 1000;
            const timeoutThreshold = Math.max(0.25, (track.avgInterval || 0.1) * 1.6);
            const maxTtl = Math.max(1.8, (track.avgInterval || 0.1) * 3.5);
            if (timeSinceUpdate > maxTtl) {
                track.alpha -= dt * 2.5;
                if (track.alpha <= 0) {
                    this.tracks.delete(key);
                    continue;
                }
            } else if (timeSinceUpdate > timeoutThreshold) {
                const toX = track.targetX - track.x;
                const toY = track.targetY - track.y;
                track.x += toX * Math.min(1.0, dt * 10);
                track.y += toY * Math.min(1.0, dt * 10);
                track.vx *= 0.85;
                track.vy *= 0.85;
                track.alpha = 1.0;
            } else {
                track.x += track.vx * dt * 0.25;
                track.y += track.vy * dt * 0.25;
                const toX = track.targetX - track.x;
                const toY = track.targetY - track.y;
                track.x += toX * Math.min(1.0, dt * 12);
                track.y += toY * Math.min(1.0, dt * 12);
                track.alpha = 1.0;
            }
            if (!track.history) track.history = [];
            const lastHist = track.history[track.history.length - 1];
            if (!lastHist || Math.hypot(track.x - lastHist.x, track.y - lastHist.y) > 0.4) {
                track.history.push({ x: track.x, y: track.y, time: now });
                if (track.history.length > 6) track.history.shift();
            }
            activeTracks.push(track);
        }
        return activeTracks;
    }
    prune(activeKeys) {
        const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        for (const [key, track] of this.tracks.entries()) {
            if (!activeKeys.has(key)) {
                if ((now - track.lastUpdate) > 0.8) {
                    this.tracks.delete(key);
                }
            }
        }
    }
    clear() {
        this.tracks.clear();
    }
}