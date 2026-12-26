(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,87884,a=>{"use strict";let b,c;var d=a.i(90072),e=a.i(8560),f=a.i(61403),g=a.i(34297);function h(a,b,c){let e=new d.Ow,f=a/2,g=b/2,h=Math.min(1.28*c,f,g),i=.28*h;return e.moveTo(-f+h,g),e.lineTo(f-h,g),e.bezierCurveTo(f-i,g,f,g-i,f,g-h),e.lineTo(f,-g+h),e.bezierCurveTo(f,-g+i,f-i,-g,f-h,-g),e.lineTo(-f+h,-g),e.bezierCurveTo(-f+i,-g,-f,-g+i,-f,-g+h),e.lineTo(-f,g-h),e.bezierCurveTo(-f,g-i,-f+i,g,-f+h,g),e}let i=(a,b=.3)=>new d.aV({color:a,metalness:.95,roughness:b,envMapIntensity:1.25});function j(a){let b="ios"===a,c=b?71.6:75,e=b?149.6:159,f=b?11:7.5,j=b?8.2:8.4,k=new d.C9,l=j/2,m=i(b?0xa39c93:4014664,b?.34:.28),n=(a,b,c=0,e=0,f=0)=>{let g=new d.kE(a,b);return g.position.set(c,e,f),k.add(g),g},o=b?1.3:.7,p=new d.Jy(h(c,e,f),{depth:j-2*o,bevelThickness:o,bevelSize:o,bevelOffset:-o,bevelSegments:6,curveSegments:20});p.translate(0,0,-j/2+o),n(p,m);let q=new d.Ox({color:328966,roughness:.08,clearcoat:1,envMapIntensity:.9}),r=b?.9:.6;n(new d.pY(h(c-2*r,e-2*r,f-r),20),q,0,0,l+.03),n(new d.pY(h(c-2*r,e-2*r,f-r),20),new d.Ox({color:b?9407107:2304045,roughness:.42,metalness:.35,clearcoat:.35,clearcoatRoughness:.4}),0,0,-l-.03).rotation.y=Math.PI;let s=b?2.1:1.9,t=c-2*s,u=e-2*s,v=new d.p$({color:0});b?n(new d.pY(h(20,5.6,2.79),16),v,0,u/2-5.6,l+.4):n(new d.x5(1.9,32),v,0,u/2-5.4,l+.4);let w=(a,b,c)=>n(new g.f(1.3,c,3.2,3,.6),m,a,b,0);b?(w(-c/2,38,6),w(-c/2,25,11.5),w(-c/2,10.5,11.5),w(c/2,20,18)):(w(c/2,38,24),w(c/2,13,12));let x=(a,c,e,f)=>{n(new d.o1(e,e+.25,1.9,48),i(b?0xb5aea5:4936024,.22),a,c,f-.95).rotation.x=Math.PI/2,n(new d.x5(e-.9,48),new d.Ox({color:461069,roughness:.05,clearcoat:1,envMapIntensity:1.8}),a,c,f-1.93).rotation.y=Math.PI,n(new d.qZ(.24*e,.4*e,40),new d.Ox({color:1716053,roughness:.1,metalness:.6}),a,c,f-1.95).rotation.y=Math.PI},y=(a,b,c,e)=>{n(new d.x5(e,28),new d.aV({color:0xfff3d8,emissive:0xffe2a8,emissiveIntensity:.35,roughness:.4}),a,b,c).rotation.y=Math.PI};if(b){let a=c/2-19-3.2,b=e/2-19-3.2,f=new d.Jy(h(38,38,9.5),{depth:1,bevelThickness:.7,bevelSize:.7,bevelOffset:-.7,bevelSegments:4,curveSegments:16});f.translate(0,0,-.5),n(f,new d.Ox({color:9867400,roughness:.25,metalness:.4,clearcoat:.8}),a,b,-l-.8),x(a+9,b+9,7.4,-l-1.8),x(a+9,b-9,7.4,-l-1.8),x(a-9,b,7.4,-l-1.8),y(a-9,b+13,-l-2.05,2.4)}else{let a=new d.Jy(h(62,19,9.4),{depth:1.2,bevelThickness:.7,bevelSize:.7,bevelOffset:-.7,bevelSegments:4,curveSegments:16});a.translate(0,0,-.6),n(a,new d.Ox({color:1053462,roughness:.12,clearcoat:1}),0,55,-l-.8),x(17,55,6.6,-l-1.6),x(1,55,6.6,-l-1.6),y(-18,55,-l-2.3,2.6)}return{group:k,w:c,h:e,sw:t,sh:u,r:f-s,z:l+.06,screen:h(t,u,f-s)}}class k{phone;room;glow;parts;constructor(a,b,c=74){this.phone=a,this.parts=[];let e=new d.pY(a.screen,20),f=(b,c,e,f=a.z)=>{let g=new d.kE(b,c);return g.position.z=f,g.renderOrder=e,g.frustumCulled=!1,a.group.add(g),this.parts.push(g),g};f(e,new d.p$({colorWrite:!1,depthWrite:!1,transparent:!0,stencilWrite:!0,stencilRef:b,stencilFunc:d.nS,stencilZPass:d.zA}),10*b),f(e,new d.Zg({colorWrite:!1,transparent:!0,depthFunc:d.Io,stencilWrite:!0,stencilRef:b,stencilFunc:d.CW,vertexShader:"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"void main(){ gl_FragDepth = 1.; gl_FragColor = vec4(0.); }"}),10*b+1);let g=new d.kG(a.sw,a.sh,c);g.translate(0,0,-c/2),this.room=new d.Zg({side:d.tw,transparent:!0,stencilWrite:!0,stencilRef:b,stencilFunc:d.CW,uniforms:{uA:{value:new d.Es},uB:{value:new d.Es},uS:{value:new d.cE(a.sw,a.sh,c)},uLine:{value:.16}},vertexShader:"varying vec3 p; varying vec3 n; void main(){ p = position; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 uA, uB, uS; uniform float uLine; varying vec3 p; varying vec3 n;
        void main(){ float d = clamp(-p.z / uS.z, 0., 1.); vec3 c = mix(uB, uA, pow(d, .8)); vec2 q = abs(n.z) > .5 ? p.xy : abs(n.x) > .5 ? p.zy : p.xz; float l = max(0., 1. - min(abs(.5 - abs(fract(q.x / 9.2) - .5)) / fwidth(q.x / 9.2), abs(.5 - abs(fract(q.y / 9.2) - .5)) / fwidth(q.y / 9.2)));
          c += uA * l * uLine * (.4 + d); if (abs(n.z) > .5) c += uA * .55 * exp(-dot(p.xy, p.xy) / 900.); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
        }`}),f(g,this.room,10*b+2),this.glow=new d.Zg({transparent:!0,depthWrite:!1,blending:d.tq,uniforms:{uO:{value:1}},vertexShader:"varying vec2 u; varying vec3 v; varying vec3 n; void main(){ u = position.xy; n = normalMatrix * normal; vec4 q = modelViewMatrix * vec4(position,1.); v = -q.xyz; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float uO; varying vec2 u; varying vec3 v; varying vec3 n; void main(){ vec3 r = reflect(-normalize(v), normalize(n)); float s = smoothstep(.0, .5, sin((u.x * .9 + u.y * .55) * .035 + r.x * 5.)) ; gl_FragColor = vec4(vec3(.055) * s * uO, 0.); }"}),f(e,this.glow,10*b+8,a.z+.1)}add(a){a.traverse(a=>{if(a.material){for(let b of[a.material].flat())b.transparent=!0;a.renderOrder+=100}}),this.phone.group.add(a)}set visible(a){this.parts.forEach(b=>b.visible=a)}}var l=a.i(52260),m=d,n=d;let o=new n.VQ,p=new n.cE;class q extends n.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new n.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new n.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(a){let b=this.attributes.instanceStart,c=this.attributes.instanceEnd;return void 0!==b&&(b.applyMatrix4(a),c.applyMatrix4(a),b.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(a){let b;a instanceof Float32Array?b=a:Array.isArray(a)&&(b=new Float32Array(a));let c=this.attributes.instanceStart;if(void 0!==c&&c.count===b.length/6)c.data.array=b,c.data.needsUpdate=!0;else{let a=new n.hC(b,6,1);this.setAttribute("instanceStart",new n.Zq(a,3,0)),this.setAttribute("instanceEnd",new n.Zq(a,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(a){let b;a instanceof Float32Array?b=a:Array.isArray(a)&&(b=new Float32Array(a));let c=this.attributes.instanceColorStart;if(void 0!==c&&c.count===b.length/6)c.data.array=b,c.data.needsUpdate=!0;else{let a=new n.hC(b,6,1);this.setAttribute("instanceColorStart",new n.Zq(a,3,0)),this.setAttribute("instanceColorEnd",new n.Zq(a,3,3))}return this}fromWireframeGeometry(a){return this.setPositions(a.attributes.position.array),this}fromEdgesGeometry(a){return this.setPositions(a.attributes.position.array),this}fromMesh(a){return this.fromWireframeGeometry(new n.nw(a.geometry)),this}fromLineSegments(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new n.VQ);let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;void 0!==a&&void 0!==b&&(this.boundingBox.setFromBufferAttribute(a),o.setFromBufferAttribute(b),this.boundingBox.union(o))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new n.L0),null===this.boundingBox&&this.computeBoundingBox();let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;if(void 0!==a&&void 0!==b){let c=this.boundingSphere.center;this.boundingBox.getCenter(c);let d=0;for(let e=0,f=a.count;e<f;e++)p.fromBufferAttribute(a,e),d=Math.max(d,c.distanceToSquared(p)),p.fromBufferAttribute(b,e),d=Math.max(d,c.distanceToSquared(p));this.boundingSphere.radius=Math.sqrt(d),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}var r=d;e.O.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new r.wq},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},e._.line={uniforms:r.SP.merge([e.O.common,e.O.fog,e.O.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class s extends r.Zg{constructor(a){super({type:"LineMaterial",uniforms:r.SP.clone(e._.line.uniforms),vertexShader:e._.line.vertexShader,fragmentShader:e._.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(a)}get color(){return this.uniforms.diffuse.value}set color(a){this.uniforms.diffuse.value=a}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(a){!0===a!==this.worldUnits&&(this.needsUpdate=!0),!0===a?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(a){this.uniforms.linewidth&&(this.uniforms.linewidth.value=a)}get dashed(){return"USE_DASH"in this.defines}set dashed(a){!0===a!==this.dashed&&(this.needsUpdate=!0),!0===a?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(a){this.uniforms.dashScale.value=a}get dashSize(){return this.uniforms.dashSize.value}set dashSize(a){this.uniforms.dashSize.value=a}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(a){this.uniforms.dashOffset.value=a}get gapSize(){return this.uniforms.gapSize.value}set gapSize(a){this.uniforms.gapSize.value=a}get opacity(){return this.uniforms.opacity.value}set opacity(a){this.uniforms&&(this.uniforms.opacity.value=a)}get resolution(){return this.uniforms.resolution.value}set resolution(a){this.uniforms.resolution.value.copy(a)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(a){this.defines&&(!0===a!==this.alphaToCoverage&&(this.needsUpdate=!0),!0===a?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}let t=new m.$h,u=new m.cE,v=new m.cE,w=new m.$h,x=new m.$h,y=new m.$h,z=new m.cE,A=new m.nd,B=new m._i,C=new m.cE,D=new m.VQ,E=new m.L0,F=new m.$h;function G(a,b,d){return F.set(0,0,-b,1).applyMatrix4(a.projectionMatrix),F.multiplyScalar(1/F.w),F.x=c/d.width,F.y=c/d.height,F.applyMatrix4(a.projectionMatrixInverse),F.multiplyScalar(1/F.w),Math.abs(Math.max(F.x,F.y))}class H extends m.kE{constructor(a=new q,b=new s({color:0xffffff*Math.random()})){super(a,b),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let a=this.geometry,b=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=new Float32Array(2*b.count);for(let a=0,e=0,f=b.count;a<f;a++,e+=2)u.fromBufferAttribute(b,a),v.fromBufferAttribute(c,a),d[e]=0===e?0:d[e-1],d[e+1]=d[e]+u.distanceTo(v);let e=a.attributes.instanceDistanceStart;if(void 0!==e&&e.count===b.count)e.data.array=d,e.data.needsUpdate=!0;else{let b=new m.hC(d,2,1);a.setAttribute("instanceDistanceStart",new m.Zq(b,1,0)),a.setAttribute("instanceDistanceEnd",new m.Zq(b,1,1))}return this}raycast(a,d){let e,f,g=this.material.worldUnits,h=a.camera;if(null!==h||g||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),!1===g&&(0===this.material.resolution.x||0===this.material.resolution.y))return;let i=void 0!==a.params.Line2&&a.params.Line2.threshold||0;b=a.ray;let j=this.matrixWorld,k=this.geometry,l=this.material;if(c=l.linewidth+i,null===k.boundingSphere&&k.computeBoundingSphere(),E.copy(k.boundingSphere).applyMatrix4(j),g)e=.5*c;else{let a=Math.max(h.near,E.distanceToPoint(b.origin));e=G(h,a,l.resolution)}if(E.radius+=e,!1!==b.intersectsSphere(E)){if(null===k.boundingBox&&k.computeBoundingBox(),D.copy(k.boundingBox).applyMatrix4(j),g)f=.5*c;else{let a=Math.max(h.near,D.distanceToPoint(b.origin));f=G(h,a,l.resolution)}D.expandByScalar(f),!1!==b.intersectsBox(D)&&(g?function(a,d){let e=a.matrixWorld,f=a.geometry,g=f.attributes.instanceStart,h=f.attributes.instanceEnd,i=Math.min(f.instanceCount,g.count);for(let f=0;f<i;f++){B.start.fromBufferAttribute(g,f),B.end.fromBufferAttribute(h,f),B.applyMatrix4(e);let i=new m.cE,j=new m.cE;b.distanceSqToSegment(B.start,B.end,j,i),j.distanceTo(i)<.5*c&&d.push({point:j,pointOnLine:i,distance:b.origin.distanceTo(j),object:a,face:null,faceIndex:f,uv:null,uv1:null})}}(this,d):function(a,d,e){let f=d.projectionMatrix,g=a.material.resolution,h=a.matrixWorld,i=a.geometry,j=i.attributes.instanceStart,k=i.attributes.instanceEnd,l=Math.min(i.instanceCount,j.count),n=-d.near;b.at(1,y),y.w=1,y.applyMatrix4(d.matrixWorldInverse),y.applyMatrix4(f),y.multiplyScalar(1/y.w),y.x*=g.x/2,y.y*=g.y/2,y.z=0,z.copy(y),A.multiplyMatrices(d.matrixWorldInverse,h);for(let d=0;d<l;d++){if(w.fromBufferAttribute(j,d),x.fromBufferAttribute(k,d),w.w=1,x.w=1,w.applyMatrix4(A),x.applyMatrix4(A),w.z>n&&x.z>n)continue;if(w.z>n){let a=w.z-x.z,b=(w.z-n)/a;w.lerp(x,b)}else if(x.z>n){let a=x.z-w.z,b=(x.z-n)/a;x.lerp(w,b)}w.applyMatrix4(f),x.applyMatrix4(f),w.multiplyScalar(1/w.w),x.multiplyScalar(1/x.w),w.x*=g.x/2,w.y*=g.y/2,x.x*=g.x/2,x.y*=g.y/2,B.start.copy(w),B.start.z=0,B.end.copy(x),B.end.z=0;let i=B.closestPointToPointParameter(z,!0);B.at(i,C);let l=m.rA.lerp(w.z,x.z,i),o=l>=-1&&l<=1,p=z.distanceTo(C)<.5*c;if(o&&p){B.start.fromBufferAttribute(j,d),B.end.fromBufferAttribute(k,d),B.start.applyMatrix4(h),B.end.applyMatrix4(h);let c=new m.cE,f=new m.cE;b.distanceSqToSegment(B.start,B.end,f,c),e.push({point:f,pointOnLine:c,distance:b.origin.distanceTo(f),object:a,face:null,faceIndex:d,uv:null,uv1:null})}}}(this,h,d))}}onBeforeRender(a){let b=this.material.uniforms;b&&b.resolution&&(a.getViewport(t),this.material.uniforms.resolution.value.set(t.z,t.w))}}var I=a.i(79948),J=a.i(94252);function K(a,b,c,e,f,g=14){let i=document.createElement("canvas");i.width=Math.round(a*g),i.height=Math.round(b*g);let j=i.getContext("2d");j.scale(g,g),e(j);let k=new d.Nk(i);k.colorSpace=d.nj,k.anisotropy=8;let l=new d.pY(h(a,b,c),16),m=l.attributes.position,n=l.attributes.uv;for(let c=0;c<m.count;c++)n.setXY(c,m.getX(c)/a+.5,m.getY(c)/b+.5);let o=new d.kE(l,new d.p$({map:k,transparent:!0,toneMapped:!1}));return o.renderOrder=f,o}let L=(a,b,c,d,e,f,g)=>{a.fillStyle=g,a.beginPath(),a.roundRect(b,c,d,e,f),a.fill()};function M(a,b,c,d,e,f){for(let g of(a.lineWidth=.1*d,a.strokeStyle=e,a.fillStyle=f,[-1,1]))a.beginPath(),a.ellipse(b+g*d*.56,c,.44*d,.38*d,0,0,7),a.fill(),a.stroke();a.beginPath(),a.moveTo(b-.13*d,c-.1*d),a.quadraticCurveTo(b,c-.24*d,b+.13*d,c-.1*d),a.stroke()}let N=288,O=182,P=(a,b=0,c=1)=>Math.min(c,Math.max(b,a)),Q=a=>a*a*(3-2*a),R=[3112332,4168340,8369546,0xe2c06a,0xf2a154,0xee7f45,0xd9583a],S=(a,b,c,d,e,f,g=28)=>Array.from({length:g+1},(h,i)=>{let j=e+(f-e)*i/g;return[a+Math.cos(j)*c,b+Math.sin(j)*d]}),T=Math.PI/2,U=(a=4.7)=>({w:a,outer:[[0,0],[0,5],...S(a-2.5,2.5,2.5,2.5,T,-T)],holes:[[[1.1,1.1],...S(a-2.5,2.5,1.4,1.4,-T,T),[1.1,3.9]]]}),V={M:{w:5,outer:[[0,0],[0,5],[1.25,5],[2.5,2.85],[3.75,5],[5,5],[5,0],[3.9,0],[3.9,2.95],[2.5,.65],[1.1,2.95],[1.1,0]],holes:[]},D:U(),L:{w:3.5,outer:[[0,0],[0,5],[1.1,5],[1.1,1.1],[3.5,1.1],[3.5,0]],holes:[]},I:{w:1.1,outer:[[0,0],[0,5],[1.1,5],[1.1,0]],holes:[]},T:{w:4,outer:[[1.45,0],[1.45,3.9],[0,3.9],[0,5],[4,5],[4,3.9],[2.55,3.9],[2.55,0]],holes:[]},E:{w:3.6,outer:[[0,0],[0,5],[3.6,5],[3.6,3.9],[1.1,3.9],[1.1,3.05],[3.2,3.05],[3.2,1.95],[1.1,1.95],[1.1,1.1],[3.6,1.1],[3.6,0]],holes:[]},C:{w:4.5,outer:[...S(2.5,2.5,2.5,2.5,.72,2*Math.PI-.72,44),...S(2.5,2.5,1.4,1.4,2*Math.PI-.72,.72,36)],holes:[]},H:{w:4.4,outer:[[0,0],[0,5],[1.1,5],[1.1,3.05],[3.3,3.05],[3.3,5],[4.4,5],[4.4,0],[3.3,0],[3.3,1.95],[1.1,1.95],[1.1,0]],holes:[]}},W=a=>a.map(([a,b])=>new d.wq(a,b));function X(a,b){let c=new d.Ow(W(a.outer));a.holes.forEach(a=>c.holes.push(new d.pA(W(a))));let e=new d.Jy(c,{depth:b-.14,bevelThickness:.07,bevelSize:.07,bevelOffset:-.07,bevelSegments:3,curveSegments:1});return e.translate(0,0,.07),e}let Y=["x","y","z","rx","ry","rz","s"],Z=Math.PI,$=(a,b=0,c=1)=>Math.min(c,Math.max(b,a)),_=a=>a*a*a*(a*(6*a-15)+10),aa=(a,b,c)=>_($((a-b)/(c-b))),ab=(a,b,c)=>a+(b-a)*c;function ac(a){let b=[],c={t:0,x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1};for(let d of a)b.push(c={...c,...d});return a=>{let c=0;for(;c<b.length-2&&a>b[c+1].t;)c++;let d=b[c],e=b[Math.min(c+1,b.length-1)],f=_($((a-d.t)/(e.t-d.t||1))),g={...d};for(let a of Y)g[a]=ab(d[a],e[a],f);return g}}let ad=["hero","ar","models","apps","business","contact"],ae=[0xc4552d,7305786,2572412,0xe2d2b8],af=[["#0b3a42","#04161a"],["#4a1630","#1b0711"],["#24246a","#0a0a2a"],["#0f4537","#041a15"],["#1f3a5f","#081220"],["#4a2410","#190a04"]].map(a=>a.map(a=>new d.Es(a)));a.s(["FABRICS",0,ae,"World",0,class{canvas;r;scene;cam;raf;dead;paused;T;goal;vw;vh;wide;born;px;py;mx;my;spin;a;b;pa;pb;glasses;face;head;chair;house;layers;desk;camUi;mark;word;card;logo;cut;rim;slow;dpr;lastT;secs;box;gel;held;tour;off;calm;phoneA;phoneB;deskK;chairK;logoK;constructor(a,b,c,i){var m,n;let o,p,r,t,u,v,w,x,y,z,A,B,C,D,E,F,G,S,T,W,Y,_,aa,af;this.canvas=a,this.scene=new d.P6,this.cam=new d.zm(28,1,20,3e3),this.raf=0,this.dead=!1,this.paused=!1,this.T=-1,this.goal=0,this.vw=1,this.vh=1,this.wide=!0,this.born=performance.now(),this.px=0,this.py=0,this.mx=0,this.my=0,this.spin={x:0,y:0,vx:0,vy:0},this.a=j("ios"),this.b=j("android"),this.pa=new k(this.a,1),this.pb=new k(this.b,2,60),this.glasses=(0,f.f)("amber"),this.face=(o=new d.C9,(p=new d.ld).setAttribute("position",new d.ki(I.default,3)),p.setIndex(J.default),p.computeVertexNormals(),r=new d.kE(p,new d.Ox({color:0xe8c3a9,roughness:.5,clearcoat:.25,clearcoatRoughness:.35,side:d.Vs,envMapIntensity:.75})),t=new d.a1(new d.nw(p),new d.NQ({color:8004675,transparent:!0,opacity:.32})),u=new d.sy(p,new d.Nj({color:9249608,size:1.7,transparent:!0,opacity:.95})),t.scale.setScalar(1.004),u.scale.setScalar(1.006),r.renderOrder=0,t.renderOrder=1,u.renderOrder=2,o.add(r,t,u),w=[33,133,362,263].map(v=a=>new d.cE(I.default[3*a],I.default[3*a+1],I.default[3*a+2])).reduce((a,b)=>a.add(b),new d.cE).multiplyScalar(.25),{group:o,bridge:new d.cE(0,w.y-1,Math.max(v(168).z+2.2,v(105).z+1.5,v(334).z+1.5)),dots:u,net:t}),this.head=new d.C9,this.chair=function(){let a=[],b=b=>{let c=[],e=(e,f,h,i,j,k,l,m=0,n=0,o=0,p="fabric")=>{let q=new g.f(e,f,h,b,i);q.applyMatrix4(new d.nd().makeRotationFromEuler(new d.FS(m,n,o)).setPosition(j,k,l)),c.push({g:q,m:p}),2===b&&((b,c,e,f,g,h=0)=>{let i=new d.pA;i.moveTo(-b/2+e,c/2),i.lineTo(b/2-e,c/2),i.absarc(b/2-e,c/2-e,e,Math.PI/2,0,!0),i.absarc(b/2-e,-c/2+e,e,0,-Math.PI/2,!0),i.absarc(-b/2+e,-c/2+e,e,-Math.PI/2,-Math.PI,!0),i.absarc(-b/2+e,c/2-e,e,Math.PI,Math.PI/2,!0);let j=i.getPoints(8),k=Math.cos(h),l=Math.sin(h);j.forEach((b,c)=>{for(let d of[b,j[(c+1)%j.length]])a.push(f+d.x*k-d.y*l,g-46+d.x*l+d.y*k,0)})})(e,f*Math.cos(m),.9*i,j,k,o)};for(let a of(e(62,15,60,6.5,0,38,4),e(66,9,62,3.6,0,27.5,2),e(64,58,14,6.5,0,66,-28,-.2),e(40,17,11,5.4,0,74,-17.5,-.24),[-1,1]))e(9.5,30,62,4.6,37*a,43,0,0,0,-.05*a),e(8.4,3.4,58,1.6,38*a,59.6,1,0,0,0,"wood");for(let[e,f]of[[-29,26],[29,26],[-29,-24],[29,-24]]){let g=new d.o1(2.5,1.5,25,b>2?24:8);if(g.applyMatrix4(new d.nd().makeRotationFromEuler(new d.FS(-.16*Math.sign(f),0,.16*Math.sign(e))).setPosition(1.06*e,12,1.06*f)),c.push({g,m:"wood"}),2===b&&f>0){let b=Math.sign(e);for(let[c,d,f,g]of[[1.06*e-2.4-2*b,23.5,1.06*e-1.4+2*b,0],[1.06*e+2.4-2*b,23.5,1.06*e+1.4+2*b,0],[1.06*e-1.4+2*b,0,1.06*e+1.4+2*b,0]])a.push(c,d-46,0,f,g-46,0)}}return c.map(a=>({...a,g:a.g.translate(0,-46,0)}))},c={fabric:new d.Ox({color:0xc4552d,roughness:.86,sheen:1,sheenRoughness:.45,sheenColor:new d.Es(0xffc9a0),envMapIntensity:.9}),wood:new d.Ox({color:8014378,roughness:.4,clearcoat:.4}),metal:new d.aV({color:0x999999,metalness:1,roughness:.3})},e=new d.C9,f=new d.C9,h=new d.C9,i={fabric:c.fabric.clone(),wood:c.wood.clone(),metal:c.metal};for(let a of b(6))f.add(new d.kE(a.g,c[a.m])),h.add(new d.kE(a.g,i[a.m]));let j=b(2),k=new d.a1((0,l.M)(j.map(a=>{var b;let c;return b=new d.nw(a.g),(c=new d.ld).setAttribute("position",b.attributes.position),c})),new d.NQ({color:0xffb57d,transparent:!0,opacity:.5})),m=(b,c,d,e)=>{let f=b===d;for(let[g,h]of(a.push(b,c,0,d,e,0),[[b,c],[d,e]]))a.push(g-3*!!f,h-3*!f,0,g+3*!!f,h+3*!f,0)};m(-42,-56,42,-56),m(53,-46,53,48.5);let n=new H(new q().setPositions(a),new s({color:0xfff1e2,linewidth:2.4,transparent:!0}));return e.add(f,k,n),{group:e,solid:f,copy:h,wire:k,line:n,mats:c,own:i}}(),this.house=function(){let a=new d.C9,b=(a,b=.8,c={})=>new d.aV({color:a,roughness:b,...c}),c=b(0xefe7da,.9),e=b(7166540,.95),f=b(2830133,.6),h=b(0x9a5f36,.6),i=b(0xffc27a,.3,{emissive:0xffa64d,emissiveIntensity:1.1}),j=b(5209420,1),k=b(0xb9ab98,1),l=b(3107654,.9),m=b(1777186,.5),n=(b,c,e,f,h,i,j,k=0)=>{let l=new d.kE(k?new g.f(b,c,e,3,k):new d.kG(b,c,e),j);return l.position.set(f,h,i),a.add(l),l};n(62,4,62,0,-2,0,j,1.6),n(12,.6,26,8,.2,18,k),n(40,14,28,-4,7,-6,c),n(18,14.4,6,-14,7.2,8,e),n(46,1.6,34,-4,14.8,-5,f),n(28,13,24,4,22,-8,c),n(33,1.6,30,4.5,29.2,-7,f),n(10,13.2,25,-5.2,22,-8,h);let o=(a,b,c,d,e,f=!1)=>{let g=n(f?.8:a+1.2,b+1.2,f?a+1.2:.8,c,d,e,m),h=n(f?1:a,b,f?a:1,c,d,e,i);return f||n(.6,b,1.2,c,d,e,m),[g,h]};o(9,9,-1,6.6,8.1),o(7,9,11,6.6,8.1),o(11,8,10,22,4.1),o(10,8,18.1,22,-8,!0),o(12,8,16.1,7,-6,!0),n(5.4,10.4,1,-15,5.4,11.2,h),n(26,.7,7,5,16.2,6.6,f);for(let a=0;a<9;a++)n(.35,4,.35,-6.6+2.9*a,18.4,9.8,m);for(let[b,c,e]of(n(24,.5,.5,5,20.4,9.8,m),[[-25,20,1],[25,22,.8],[25,-22,1.2],[-27,-20,1.1]])){let f=new d.kE(new d.o1(.7*e,.9*e,6*e,10),h);f.position.set(b,3*e,c);let g=new d.kE(new d.Pg(5*e,2),l);g.position.set(b,9*e,c),g.scale.y=1.15,a.add(f,g)}return a}(),this.logo=new d.C9,this.cut=[new d._m(new d.cE(0,-1,0),0),new d._m(new d.cE(0,1,0),0)],this.slow=0,this.dpr=Math.min(2,devicePixelRatio),this.lastT=0,this.box=[],this.gel="",this.held=-1e6,this.tour=0,this.off=[],this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.size=()=>{let a=this.canvas.clientWidth||innerWidth,b=this.canvas.clientHeight||innerHeight;this.wide=a/b>.95,this.r.setPixelRatio(this.dpr),this.r.setSize(a,b,!1),this.cam.aspect=a/b,this.vh=this.wide?262:330,this.vw=this.vh*(a/b),this.cam.position.set(0,0,this.vh/2/Math.tan(14*Z/180)),this.cam.updateProjectionMatrix();let c=this.vw/2,d=this.vh/2,e=this.wide,f=(a,b)=>e?a:b;this.phoneA=ac([{t:0,x:c*f(.46,.02),y:d*f(-.04,-.4),rx:.05,ry:f(-.5,-.36),rz:.07,s:f(1.18,1)},{t:1,y:d*f(.04,-.34),ry:f(-.3,-.2),rz:.03},{t:2,x:c*f(-.46,0),y:d*f(0,-.55),ry:2*Z+f(.4,.22),rz:-.04,s:f(1.16,.8)},{t:3,ry:2*Z+f(.28,.1),rz:0},{t:3.95,x:1.7*c,y:d*f(.3,-.1),z:-60,ry:3*Z+.7,rz:-.24,s:1.1},{t:5.05,y:.1*d,ry:3*Z+.4},{t:5.8,x:c*f(.24,-.26),y:d*f(-.02,-.46),z:0,rx:.06,ry:4*Z-f(.46,.4),rz:.05,s:f(1.1,.82)},{t:6},{t:7,rx:.1,ry:4*Z-f(.62,.55),rz:.07},{t:8,x:c*f(.1,-.5),y:-(2.6*d),z:-120,ry:4*Z-1.4,rz:.5}]),this.phoneB=ac([{t:5,x:1.5*c,y:-(.6*d),z:-80,rx:0,ry:-2.6,rz:-.3,s:f(1.04,.78)},{t:6,x:c*f(.72,.44),y:d*f(.02,-.4),z:-46,rx:.1,ry:-.5,rz:.03},{t:7,rx:.16,ry:-.72,rz:.05},{t:8,x:1.2*c,y:-(2.6*d),z:-160,ry:.8,rz:-.5}]),this.chairK=ac([{t:3.4,x:c*f(.62,.3),y:d*f(0,-.3),z:-120,s:.02},{t:4,x:c*f(.42,0),y:d*f(-.02,-.36),z:0,s:f(1.32,1.05)},{t:5,s:f(1.38,1.08)},{t:5.16},{t:5.76,x:c*f(.24,-.26),y:d*f(-.02,-.46),z:6,s:.02}]),this.deskK=ac([{t:7.12,x:c*f(.46,0),y:-(1.9*d),z:-40,rx:.3,ry:-1.3,s:Math.min(f(.6,.46),this.vw*f(.00134,.00303))},{t:7.95,y:d*f(-.42,-.62),z:0,rx:.2,ry:f(-.38,-.22)},{t:9,ry:f(-.2,.14)},{t:9.85,y:-(2.3*d),rx:.5,ry:.9}]),this.logoK=ac([{t:9.1,x:c*f(.46,0),y:-(1.7*d),s:f(15,12)},{t:9.8,y:d*f(.12,-.2)},{t:11}]),this.box=this.secs.map(a=>[a.offsetTop,a.offsetHeight]),this.measure()},this.loop=()=>{if(this.dead||(this.raf=requestAnimationFrame(this.loop),this.paused||document.hidden))return;let a=performance.now(),b=Math.min(250,a-this.lastT);this.lastT=a,this.measure(),this.T<0&&(this.T=this.goal);let c=1-Math.exp(-b/110);this.T=this.calm||4e-4>Math.abs(this.goal-this.T)?this.goal:ab(this.T,this.goal,c),this.calm||(this.mx+=(this.px-this.mx)*c*.7,this.my+=(this.py-this.my)*c*.7),this.pose(this.T,a);let d=this.a.group.visible&&this.T<5.8;this.pa.visible=d,this.r.render(this.scene,this.cam),this.slow=b>27?this.slow+1:Math.max(0,this.slow-.5),this.slow>24&&this.dpr>1&&(this.dpr=this.dpr>1.4?1.35:1,this.slow=0,this.r.setPixelRatio(this.dpr),this.r.setSize(this.canvas.clientWidth,this.canvas.clientHeight,!1))};let ag=this.r=new e.T({canvas:a,alpha:!0,antialias:!0,stencil:!0,powerPreference:"high-performance"});ag.toneMapping=d.c2,ag.toneMappingExposure=1.05,ag.localClippingEnabled=!0,ag.setClearColor(0,0),this.scene.environment=(x=new d.P6,y=(a,b,c,e,f)=>{let g=new d.kE(new d.CQ(a,b),new d.p$({color:new d.Es(e).multiplyScalar(f),side:d.Vs}));g.position.set(...c),g.lookAt(0,0,0),x.add(g)},x.add(new d.kE(new d.Gu(50,24,16),new d.Zg({side:d.tw,vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ gl_FragColor = vec4(mix(vec3(.05,.05,.07), vec3(.26,.28,.34), smoothstep(-.4,.9,p.y)), 1.); }"}))),y(18,8,[2,17,9],0xfff1e0,8),y(5,18,[19,3,7],0xffc08a,7),y(4,20,[-19,2,3],9428208,6),y(14,4,[0,8,-18],0xffffff,3),y(9,5,[-9,7,16],0xffffff,2.4),A=(z=new e.c(ag)).fromScene(x,.014,.1,100).texture,z.dispose(),A);let ah=new d.ya(0xffd9b0,1.7);for(let a of(ah.position.set(160,260,320),this.rim=new d.ya(9428208,1.5),this.rim.position.set(-300,80,-60),this.scene.add(ah,this.rim),this.scene.add(this.a.group,this.b.group),this.pa.add(this.glasses.group),this.head.add(this.face.group),this.pa.add(this.head),this.pb.add(this.house),this.camUi=K((m=this.a).sw,m.sh,m.r,a=>{let b=m.sw,c=m.sh;a.strokeStyle="rgba(255,255,255,.9)",a.lineWidth=.7,a.lineCap="round";let d=b-9,e=c-44;for(let[b,c,f,g]of[[9,34,1,1],[d,34,-1,1],[9,e,1,-1],[d,e,-1,-1]])a.beginPath(),a.moveTo(b,c+7*g),a.quadraticCurveTo(b,c,b+7*f,c),a.stroke();a.lineWidth=.9,a.beginPath(),a.arc(b/2,c-19,6.6,0,7),a.stroke(),a.fillStyle="#fff",a.beginPath(),a.arc(b/2,c-19,5.2,0,7),a.fill(),L(a,9,c-23,8,8,2.4,"rgba(255,181,125,.95)"),a.fillStyle="rgba(255,255,255,.28)",a.beginPath(),a.arc(b-13,c-19,4,0,7),a.fill()},14),this.camUi.position.z=this.a.z+.06,this.camUi.renderOrder=17,this.a.group.add(this.camUi),this.layers=(n=this.a,B=new d.C9,C=n.sw,D=n.sh,E=(a,b,c,d,e,f,g=500,h="left")=>{a.font=((a,b=500)=>`${b} ${a}px ${i}`)(e,g),a.fillStyle=f,a.textAlign=h,a.fillText(b,c,d)},(F=K(C,D,n.r,a=>{let c=a.createLinearGradient(0,0,0,D);c.addColorStop(0,"#143f39"),c.addColorStop(1,"#081c1a"),a.fillStyle=c,a.fillRect(0,0,C,D),E(a,b.shop,6,34,7.4,"#f4f0ea",700)},30)).position.z=0,B.add(F),G=[],(S=(a,b,c,d=0)=>{a.position.set(d,b,.2),B.add(a),G.push([a,c,b])})(K(C-10,70,5,a=>{let c=a.createLinearGradient(0,0,C,70);c.addColorStop(0,"#ffb57d"),c.addColorStop(1,"#f08a5b"),a.fillStyle=c,a.fillRect(0,0,C,70),M(a,(C-10)/2,21,23,"#54200f","rgba(11,85,96,.75)"),E(a,b.item,4.5,45,5.4,"#3a1408",700),E(a,b.itemSub,4.5,51,3.7,"#5a2410")},31),D/2-74,16),S(K(C-19,11,4,a=>{a.fillStyle="#3a1408",a.fillRect(0,0,C,11),E(a,b.tryOn,(C-19)/2,6.9,4,"#fff3e6",700,"center")},34),D/2-99,34),T=b.order,W=b.orderSub,Y=D/2-119,S(K(C-10,15,4,a=>{a.fillStyle="#1f5a50",a.fillRect(0,0,C,15),L(a,3,3,9,9,2.6,"#ffb57d"),E(a,T,15,7,3.5,"#f4f0ea",600),E(a,W,15,11.6,2.8,"#a9cfc5")},32),Y,24),S(K(C-10,14,7,a=>{a.fillStyle="#f4f0ea",a.fillRect(0,0,C,14),b.tabs.forEach((b,c)=>{let d=(C-10)/3*(c+.5);L(a,d-2,2.6,4,4,c?1.2:2,c?"#a5b5b0":"#c4552d"),E(a,b,d,11.4,2.7,c?"#5b6b67":"#7a2e16",600,"center")})},32),-D/2+9.5,14),S(K(C+8,15,5,a=>{a.fillStyle="#fff",a.fillRect(0,0,C+8,15),L(a,3.2,3,9,9,2.6,"#143f39"),M(a,7.7,7.6,5,"#ffb57d","rgba(255,255,255,.25)"),E(a,b.push,15.4,9,3.8,"#10201d",600)},36),D/2-18.5,50,4),G.at(-1)[0].name="push",{group:B,items:G,base:F}),this.layers.group.position.z=this.a.z+.08,this.a.group.add(this.layers.group),this.card=this.photo(),this.scene.add(this.card,this.chair.group),Object.values(this.chair.mats)))a.clippingPlanes=[this.cut[0]];this.desk=function(a,b,c){let e=new d.C9,f=new d.C9,i=new d.aV({color:9278363,metalness:.9,roughness:.36,envMapIntensity:1.1}),j=new d.aV({color:1053205,roughness:.55}),k=(a,b,c,e)=>{let f=new d.Jy(h(a,b,e),{depth:c-1.6,bevelThickness:.8,bevelSize:.8,bevelOffset:-.8,bevelSegments:4,curveSegments:14});return f.translate(0,0,.8),f},l=new d.kE(k(304,210,9,9),i);l.rotation.x=-Math.PI/2,l.position.set(0,-9,105),e.add(l);let m=new d.kE(new d.pY(h(272,98,5)),j);m.rotation.x=-Math.PI/2,m.position.set(0,.15,66),e.add(m);let n=new d.YJ(new g.f(16.4,1.6,15.4,2,.7),new d.aV({color:2369324,roughness:.6}),70),o=new d.nd;for(let a=0;a<70;a++)n.setMatrixAt(a,o.makeTranslation(-121.5+a%14*18.7,.9,27+19.2*Math.floor(a/14)));e.add(n);let p=new d.kE(new d.pY(h(116,72,5)),new d.aV({color:8159882,metalness:.8,roughness:.28}));p.rotation.x=-Math.PI/2,p.position.set(0,.15,162),e.add(p);let q=new d.kE(k(304,200,6,9),i);q.position.set(0,100,-6);let r=new d.kE(new d.pY(h(300,196,7.5)),new d.Ox({color:328966,roughness:.12,clearcoat:1}));r.position.set(0,100,.05),f.add(q,r),e.add(f);let s=new d.C9;s.position.set(0,100,.3),f.add(s);let t=(a,c=500)=>`${c} ${a}px ${b}`,u=(a,b,c,d,e,f,g=600,h="left")=>{a.font=t(e,g),a.textAlign=h,a.fillStyle=f,a.fillText(b,c,d)},v=(a,b,c,d,e,f,g,h=600,i="left")=>{a.font=t(e,h);let j=Math.min(1,f/a.measureText(b).width);u(a,b,c,d,e*j,g,h,i)},w=[],x=a=>{let b={g:new d.C9,items:[]},c=K(N,O,5,a,40,5);return b.g.add(c),b.items.push({o:c,m:c.material,lift:0,z:0,from:0}),s.add(b.g),w.push(b),b},y=(a,b,c,d,e,f,g,h,i=0)=>{let j=K(b,c,d,h,41+Math.round(g/10),5);return j.position.set(e,f,.4),a.g.add(j),a.items.push({o:j,m:j.material,lift:g,z:.4,from:i}),j},z=(a,b)=>(b.traverse(a=>{a.material&&(a.material.transparent=!0,a.renderOrder=60)}),a.g.add(b),b),A=(a,b,c=N,d=O)=>{a.fillStyle=b,a.fillRect(0,0,c,d)},B=x(b=>{A(b,"#f1ebe1"),A(b,"#1d3557",N,26),u(b,a.shop,12,17,10.5,"#fff",700),L(b,N-34,6,22,14,7,"#ffb781"),u(b,"2",N-23,16.4,9,"#2a1208",700,"center")});[["#ffcba4",a.goods[0]],["#c9d8e6",a.goods[1]],["#cfe0c4",a.goods[2]]].forEach(([b,c],d)=>y(B,84,132,7,(d-1)*92,-13,1===d?34:18,e=>{A(e,"#fffdf9",84,132),L(e,5,5,74,74,5,b),0===d&&M(e,42,42,31,"#54200f","rgba(11,85,96,.7)"),2===d&&(e.fillStyle="#2f5b45",e.beginPath(),e.moveTo(29,38),e.lineTo(55,38),e.lineTo(49,17),e.lineTo(35,17),e.fill(),L(e,40.8,38,2.4,28,0,"#5b3a22"),L(e,31,65,22,4,2,"#5b3a22")),v(e,c,7,95,10,70,"#1f2430",700),L(e,7,104,70,20,6,"#1d3557"),v(e,a.buy,42,117,8.6,62,"#fff",600,"center")}));let C=z(B,c);C.position.set(0,20,0),B.tick=(a,b)=>{C.scale.setScalar(.3+.66*a),C.position.z=8+78*a,C.position.y=20+6*a,C.rotation.set(.14,-.35+.55*Math.sin(b/1500),0)};let D=x(b=>{A(b,"#e8edf1"),A(b,"#1b2836",66,O),u(b,a.admin,9,20,10,"#fff",700),a.menu.forEach((a,c)=>{0===c&&L(b,5,32,56,17,4,"#33506d"),v(b,a,10,43.5+21*c,8.4,48,c?"#b9c7d4":"#fff",560)}),L(b,76,12,200,96,6,"#fff"),u(b,a.sales,86,29,9.6,"#1f2a36",700)});y(D,200,52,6,32,-53,16,b=>{A(b,"#fff",200,52),[["#ffcba4",a.goods[0]],["#c9d8e6",a.goods[1]]].forEach(([c,d],e)=>{let f=5+23*e;L(b,7,f,19,19,4,c),v(b,d,33,f+12.6,9,80,"#1f2a36",600),L(b,124,f+2,66,15,5,e?"#e8edf1":"#dff1e4"),v(b,e?a.off:a.on,157,f+12.4,8,58,e?"#5b6875":"#1d6b3a",600,"center")})});let E=[.4,.55,.48,.7,.62,.82,1].map((a,b)=>{let c=z(D,new d.kE(new g.f(15,1,1,2,.05),new d.aV({color:6===b?0xff8a45:4160422,roughness:.4})));return c.position.x=-48+26.5*b,{m:c,h:a}});D.tick=(a,b)=>E.forEach(({m:c,h:d},e)=>{let f=Q(P(1.7*a-.1*e)),g=Math.max(.5,58*d*f*(1+.02*Math.sin(b/900+e)));c.scale.set(1,g,1+34*f),c.position.y=-10+g/2,c.position.z=1+17*f});let F=["#27405c","#5a3b6b","#2c6650"],G=x(b=>{A(b,"#0f1c2b"),a.columns.forEach((a,c)=>{L(b,9+91*c,9,86,122,6,"#1b2e44"),L(b,9+91*c,9,86,20,6,F[c]),v(b,a,52+91*c,22.6,9,78,"#fff",700,"center")})}),H=(a,b=78)=>c=>{A(c,"#f4f0ea",b,28),c.fillStyle=a,c.beginPath(),c.arc(15,11,4.6,0,7),c.fill(),c.beginPath(),c.ellipse(15,23,8,6.4,0,Math.PI,0),c.fill(),L(c,30,8,38,4.6,2.3,"#8796a6"),L(c,30,17,25,4,2,"#c1cad3")};for(let[a,b,c]of[[0,1,"#c4552d"],[1,0,"#27407c"],[2,0,"#6f7a3a"],[2,1,"#8d3454"]])y(G,78,28,5,(a-1)*91-1,44-34*b,10,H(c));let I=y(G,78,28,5,-92,44,46,H("#ff8a45")),J=G.items.at(-1);a.modules.forEach((a,b)=>y(G,82,28,8,(b-1)*91,-70,30,c=>{A(c,["#ffb781","#8fd6df","#e2d2b8"][b],82,28),v(c,a,41,17.6,11,72,"#22150c",700,"center")},.15*b)),G.tick=(a,b)=>{let c=P(b/1e3%5.2/3.4),d=Q(P(2.2*c)),e=Q(P(2.2*c-1.2));I.position.x=-92+91*(d+e),I.position.y=44-34*d-34*e,J.lift=30+22*Math.sin(Math.PI*P(c)),I.rotation.z=-.08*Math.sin(Math.PI*P(c))*a};let S=x(b=>{let c=b.createLinearGradient(0,0,N,O);for(let a of(c.addColorStop(0,"#27324f"),c.addColorStop(1,"#141a2c"),b.fillStyle=c,b.fillRect(0,0,N,O),A(b,"rgba(255,255,255,.08)",N,28),b.fillStyle="#8fd6df",b.beginPath(),b.arc(20,14,7.6,0,7),b.fill(),b.fillStyle="#141a2c",[-2.7,2.7]))b.beginPath(),b.arc(20+a,13.4,1.3,0,7),b.fill();u(b,a.bot,35,18,10.5,"#fff",700),L(b,12,O-30,N-24,20,8,"rgba(255,255,255,.12)")}),T=(a,b,c,d,e,f,g)=>{let h=a.split("\n"),i=12+13*h.length;y(S,b,i,9,c,d,f,a=>{A(a,e?"#ffb781":"#f4f0ea",b,i),h.forEach((c,d)=>v(a,c,10,16.4+13*d,10.4,b-20,e?"#2a1208":"#1c2436",560))},g)};T(a.chat[0],148,78,42,!0,40,0),T(a.chat[1],186,-58,5,!1,60,.3),T(a.chat[2],96,102,-32,!0,48,.6);let U=x(a=>{let b=a.createLinearGradient(0,0,0,O);b.addColorStop(0,"#5a2b5e"),b.addColorStop(1,"#e4875a"),a.fillStyle=b,a.fillRect(0,0,N,O),a.fillStyle="rgba(255,240,215,.85)",a.beginPath(),a.arc(225,62,25,0,7),a.fill(),A(a,"rgba(0,0,0,0)")});y(U,86,26,9,-88,-62,26,b=>{A(b,"#fff3e2",86,26),v(b,a.play,43,17,11.5,74,"#5a2430",700,"center")});let V=R.map((a,b)=>{let c=78-6*b,e=z(U,new d.kE(new g.f(c,15,.8*c,3,1.4),new d.aV({color:a,roughness:.42})));return e.rotation.y=.6,e});return U.tick=(a,b)=>V.forEach((c,d)=>{let e=Q(P(2.4*a-.2*d));c.position.set(28+(d%2?4:-3)+(d===R.length-1?26*Math.sin(b/520)*e:0),-78+15.2*d+(1-e)*60,34),c.scale.setScalar(Math.max(.001,e))}),{group:e,lid:f,count:w.length,update(a,b,c){f.rotation.x=Math.PI/2-a*(Math.PI/2+.24),w.forEach((d,e)=>{let f=a>.25?b[e]:0;if(d.g.visible=f>.002,d.g.visible){for(let a of(d.g.position.z=.05*e,d.items)){let b=Q(P((f-.6*a.from)/(1-.6*a.from)));a.o.position.z=a.z+a.lift*b*1.5,a.lift&&a.o.scale.setScalar(1+a.lift*b*.0022),a.m&&(a.m.opacity=P(1.8*b))}d.tick?.(f,c)}})}}}(c,i,this.chair.copy),this.scene.add(this.desk.group);let ai=new d.Ox({color:0xff8a45,emissive:0xff6a22,emissiveIntensity:.14,roughness:.34,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:.7}),aj=new d.Ox({color:0xf1e9df,roughness:.32,clearcoat:.7,envMapIntensity:.9});this.mark=(_=new d.C9,(aa=X(V.M,1.1)).translate(-2.5,-2.5,1.4),(af=X(U(5),1.1)).rotateY(Math.PI/2),af.translate(-2.5,-2.5,2.5),_.add(new d.kE(aa,ai),new d.kE(af,ai)),_),this.word=function(a,b,c=1.2){let e=new d.C9,{items:f,width:g}=function(a){let b=0,c=[];for(let d of a){if(" "===d){b+=1.9;continue}let a=V[d];c.push({l:a,x:b}),b+=a.w+.75}return{items:c,width:b-.75}}(a);for(let{l:a,x:h}of f){let f=new d.kE(X(a,c),b);f.position.set(h-g/2,-2.5,-c/2),e.add(f)}return{group:e,width:g}}("MMDLI TECH",aj),this.logo.add(this.mark,this.word.group),this.scene.add(this.logo),this.secs=ad.map(a=>document.querySelector(`[data-scene="${a}"]`));let ak=(a,b,c,d)=>{a.addEventListener(b,c,d),this.off.push(()=>a.removeEventListener(b,c))};ak(window,"resize",this.size),ak(window,"pointermove",a=>{"mouse"===a.pointerType&&(this.px=a.clientX/innerWidth*2-1,this.py=a.clientY/innerHeight*2-1)},{passive:!0}),ak(window,"deviceorientation",a=>{null!=a.gamma&&(this.px=$(a.gamma/28,-1,1),this.py=$(((a.beta??45)-45)/28,-1,1))}),ak(window,"mmdli:fabric",a=>[this.chair.mats,this.chair.own].forEach(b=>b.fabric.color.setHex(ae[a.detail]))),ak(window,"mmdli:pause",a=>{this.paused=a.detail});let al=document.querySelector("[data-logo]"),am=!1,an=0,ao=0;al&&(ak(al,"pointerdown",a=>{am=!0,an=a.clientX,ao=a.clientY,al.setPointerCapture(a.pointerId)}),ak(al,"pointerup",()=>{am=!1}),ak(al,"pointercancel",()=>{am=!1}),ak(al,"pointermove",a=>{am&&(this.held=performance.now(),this.spin.vy=(a.clientX-an)*.011,this.spin.vx=(a.clientY-ao)*.011,this.spin.y+=this.spin.vy,this.spin.x+=this.spin.vx,an=a.clientX,ao=a.clientY)}),ak(al,"keydown",a=>{let b={ArrowLeft:[0,-.3],ArrowRight:[0,.3],ArrowUp:[-.3,0],ArrowDown:[.3,0]}[a.key];b&&(a.preventDefault(),this.held=performance.now(),this.spin.x+=b[0],this.spin.y+=b[1])})),this.size(),this.loop()}photo(){let a=new d.qL(640,760,{samples:4,colorSpace:d.nj}),b=new d.P6,c=new d.zm(24,640/760,10,1e3);b.background=new d.Es(0xe9e4dc),b.environment=this.scene.environment;let e=new d.ya(0xffffff,2.4);e.position.set(80,160,200);let f=new d.kE(new d.CQ(150,60),new d.Zg({transparent:!0,vertexShader:"varying vec2 u; void main(){ u = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 u; void main(){ gl_FragColor = vec4(.16, .1, .06, .42 * smoothstep(.5, .1, length(u))); }"}));f.rotation.x=-Z/2,f.position.y=-46,b.add(e,f,this.chair.solid),c.position.set(0,12,330),c.lookAt(0,-2,0),this.r.setRenderTarget(a),this.r.render(b,c),this.r.setRenderTarget(null),this.chair.group.add(this.chair.solid);let g=new d.C9,h=new d.kE(new d.CQ(108,136),new d.p$({color:0xfaf6ef,transparent:!0,side:d.Vs,toneMapped:!1})),i=new d.kE(new d.CQ(98,116),new d.p$({map:a.texture,transparent:!0,toneMapped:!1}));return i.position.set(0,5,.2),g.add(h,i),g}size;measure(){let a=innerHeight,b=scrollY,c=0;this.secs.forEach((d,e)=>{let[f,g]=this.box[e],h=Math.max(1,g-a),i=$((b-f)/h),j=i.toFixed(3);d.dataset.p!==j&&(d.dataset.p=j,d.style.setProperty("--p",j));let k=$((b-f-h)/a).toFixed(3);d.dataset.o!==k&&(d.dataset.o=k,d.style.setProperty("--o",k));let l=$((b-f+a)/a).toFixed(3);d.dataset.e!==l&&(d.dataset.e=l,d.style.setProperty("--e",l)),b>=f?c=2*e+i:b>f-a&&(c=2*e-1+$((b-f+a)/a))}),this.goal=c;let d=$(Math.floor((c-4)/.23),0,3),e=c<3.6?"-1":String(d),f=document.documentElement;f.dataset.step!==e&&(f.dataset.step=e);let g=String($(Math.floor((c-8)*5+.02),0,4));f.dataset.biz!==g&&(f.dataset.biz=g)}pose(a,b){let c=(a,b)=>{a.position.set(b.x,b.y,b.z),a.rotation.set(b.rx,b.ry,b.rz),a.scale.setScalar(b.s)},e=this.calm?0:b/1e3,f=this.mx,g=this.my,h=this.calm?1:_($((b-this.born-250)/1700)),i=this.wide;c(this.a.group,this.phoneA(a)),c(this.b.group,this.phoneB(a)),this.a.group.rotation.y+=.1*f,this.a.group.rotation.x+=.06*g,this.a.group.position.y+=1.6*Math.sin(.9*e),this.b.group.rotation.y+=.08*f,this.b.group.rotation.x+=.05*g,this.b.group.position.y+=1.6*Math.sin(.9*e+1.4),this.b.group.visible=a>5.02&&a<7.98,this.a.group.visible=a<7.98&&(a<3.95||a>5.05);let j=this.glasses.group,k=aa(a,1.05,1.75),l=aa(a,2.3,2.72),m=aa(a,3.01,3.3),n=aa(a,0,1),o=ab(-78,22,aa(a,1.72,2.2))-100*m;this.head.position.set(0,2,o),this.head.scale.setScalar(.44*ab(.7,1,aa(a,1.72,2.2))),this.head.rotation.set(.14*g*(1-m),.4*f*(1-m)+.07*Math.sin(.7*e)-(i?.2:.08),0),this.head.visible=a>1.7&&a<3.3;let p=this.face.bridge.clone().multiplyScalar(.44).applyEuler(this.head.rotation),q=ab(ab(-52,78,h),118,n),r=ab(ab(.3,i?.8:.66,h),i?1.1:.95,n),s=new d.cE(ab(i?17:21,i?-40:14,n)*h,ab(6,16,n)+2.4*Math.sin(1.1*e),q),t=new d.cE(0,66-6*(1-l),o+p.z+14),u=new d.cE(p.x,2+p.y,o+p.z+2);j.position.copy(s).lerp(t,k).lerp(u,l),j.scale.setScalar(ab(ab(r,.5,k),.44,l));let v=-((1-h)*2.4);j.rotation.set(ab(ab(.1+.22*g,.25,k),this.head.rotation.x+.09,l),ab(ab(.34+.42*f+v+.1*Math.sin(.6*e)-.2*n,2*Z*0,k)+k*(1-l)*(.3*f+.2*Math.sin(.7*e)),this.head.rotation.y,l),ab(-.08,0,k)),j.visible=a<3.3;let w=(a,b,c)=>{a.room.uniforms.uA.value.set(b),a.room.uniforms.uB.value.set(c)};a<1.5?w(this.pa,"#ff9a5c","#5a1f12"):a<4?w(this.pa,"#8d3454","#22081a"):w(this.pa,"#1d5a4e","#081c1a"),w(this.pb,"#2f7d6b","#06231f"),this.camUi.material.opacity=1-aa(a,5,5.3),this.camUi.visible=a<5.3;let x=this.chair,y=a>3.42&&a<5.75;if(x.group.visible=y,this.card.visible=y&&a<4.36,y){let b=this.chairK(a),d=aa(a,4.12,4.3),h=aa(a,4.34,4.62),i=aa(a,4.68,4.92),j=.95*aa(a,4.3,5)+(a>4.95?.12*Math.sin(.5*e)*aa(a,4.95,5):0);c(this.card,b),this.card.scale.setScalar(.98*b.s),this.card.rotation.set(.1*g,.16*f+(1-aa(a,3.5,4))*2.2,-((1-aa(a,3.5,4))*.5)),this.card.children.forEach(a=>{a.material.opacity=1-d}),this.card.position.z+=1,c(x.group,b),x.group.scale.set(b.s,b.s,b.s*ab(.012,1,h)),x.group.rotation.set(.1*h+.08*g,-j+.2*f,0);let k=b.y+ab(-62,60,i)*b.s;this.cut[0].constant=k,this.cut[1].constant=-k,x.solid.visible=i>.001;let l=x.wire.material,m=x.line.material;l.clippingPlanes=[this.cut[1]],l.opacity=.42*h,m.opacity=aa(a,4.1,4.24)-aa(a,4.36,4.52),x.line.visible=m.opacity>0,x.wire.visible=i<.999&&h>0}let z=aa(a,5.45,5.8),A=aa(a,5.9,6.7)-aa(a,7.05,7.5);for(let[a,b,c]of(this.layers.group.visible=z>0,this.layers.base.material.opacity=z,this.layers.items))a.position.z=.2+b*A*(i?1:.8),a.position.y=c+-(g*b*.06)*A,a.material.opacity=a.name?$(3*A):z,a.visible=!a.name||A>0;let B=aa(a,5.8,6.6);this.house.visible=a>5.4&&a<7.98,this.house.position.set(0,-26,ab(-46,16,B)),this.house.scale.setScalar(ab(.7,1.22,B)),this.house.rotation.set(.22,-.5+.75*B+.3*f+.12*Math.sin(.4*e),0);let C=this.desk,D=a>7.14&&a<9.84;if(C.group.visible=D,D){let d=this.deskK(a);c(C.group,d),C.group.rotation.y+=.12*f,C.group.rotation.x+=.06*g;let e=C.count,h=Array.from({length:e},(b,c)=>(c?aa(a,8+c/e-.035,8+c/e+.045):aa(a,7.72,8.02))*(c<e-1?1-aa(a,8+(c+1)/e-.045,8+(c+1)/e+.02):1));C.update(aa(a,7.4,7.9)-aa(a,9.1,9.5),h,this.calm?0:b)}if(this.logo.visible=a>9.12,this.logo.visible){let c=this.logoK(a);this.logo.position.set(c.x,c.y,0);let d=c.s;this.calm||(this.spin.y+=this.spin.vy*=.94,this.spin.x+=this.spin.vx*=.94),this.mark.scale.setScalar(d);{let c=[[.42,-.62],[0,0],[0,-Z/2],[Z/2,0]];(a<9.9||b-this.held<5e3)&&(this.tour=b);let d=this.calm?0:Math.max(0,b-this.tour-1200)/2600,e=c[Math.floor(d)%4],h=c[(Math.floor(d)+1)%4],i=_($(d%1*2.4-1.4)),j=1-aa(a,9.2,10);b-this.held>5e3&&(this.spin.x+=(0-this.spin.x)*.05,this.spin.y+=(0-this.spin.y)*.05),this.mark.rotation.set(ab(e[0],h[0],i)+.12*g+this.spin.x,ab(e[1],h[1],i)-j*Z*1.5+.2*f+this.spin.y,0)}let e=Math.min(.24*d,this.vw*(i?.42:.8)/this.word.width);this.word.group.scale.setScalar(e),this.word.group.position.set(0,-(4.9*d),0),this.word.group.rotation.set(-.12+.1*g,.22*f,0)}let E=$(Math.floor(a/2+.25),0,5),F=Math.min(5,E+1),G=aa(a,2*E+1.1,2*E+1.9),H=document.documentElement.style,I=b=>"#"+af[E][b].clone().lerp(af[F][b],a>2*E+1?G:0).getHexString(),J=I(0),K=I(1);this.gel!==J+K&&(this.gel=J+K,H.setProperty("--gel",J),H.setProperty("--deep",K))}loop;dispose(){this.dead=!0,cancelAnimationFrame(this.raf),this.off.forEach(a=>a()),this.glasses.dispose(),this.scene.environment?.dispose(),this.r.dispose()}}],87884)},79948,(a,b,c)=>{b.exports=[0,-34.06,59.8,0,-11.27,74.76,0,-20.89,60.58,-4.64,9.55,66.34,0,-4.63,75.87,0,3.66,72.43,0,24.73,57.89,-42.53,25.78,32.8,0,40.19,52.85,0,48.86,53.85,0,82.62,44.82,0,-37.07,58.65,0,-39.18,55.69,0,-39.94,52.19,0,-45.42,54.05,0,-47.46,55.29,0,-50.2,56.01,0,-53.65,55.35,0,-61.5,50.71,0,-15.01,71.12,-4.16,-14.66,64.48,-70.88,54.35,1,-26.29,20.36,38.48,-31.98,19.86,37.97,-37.75,20.39,36.46,-44.66,24.23,31.55,-21.64,21.9,38.52,-32.08,32.24,41.16,-26.74,32.05,40.92,-37.45,31.65,39.72,-41.61,30.59,37.2,-50.62,19.34,27.76,-22.67,-74.26,43.9,-44.46,26.64,31.73,-72.15,22.63,.73,-58,23.5,22.04,-28.45,-7.21,44.33,-7.11,-33.29,58.77,-6.06,-39.25,54.45,-14.32,-35.01,54.96,-19.15,-38.03,50.29,-11.31,-39.74,51.9,-15.64,-40.83,48.42,-26.5,-50.04,41.88,-4.27,-10.94,73.61,-4.96,-4.76,74.4,-52.53,38.82,33.63,-17.19,9.75,45.58,-16.09,-9.43,58.14,-16.51,-6.11,55.81,-47.66,-7.02,35.35,-4.78,2.96,71.01,-37.35,45.08,45.5,-45.89,43.02,40.48,-62.79,66.15,14.26,-12.21,41.42,51.06,-21.93,31,40.01,-31.03,-43.53,40.96,-67.2,-47.89,-17.45,-11.94,-13.07,57.38,-7.3,-15.94,58.33,-24.56,-43.43,42.84,-22.05,-43.05,41.62,-49.86,48.02,37.52,-15.92,-12.58,54.57,-26.45,45.25,49.22,-27.6,51.01,50.16,-35.24,80.06,37.29,-56,57.15,27.24,-30.64,65.66,45.3,-57.21,42.55,28.31,-63.74,47.86,15.92,-6.73,-36.88,57.38,-12.63,-37.88,54.18,-17.33,-39.53,50.01,-10.44,-14.65,56.62,-23.21,-43.29,42.58,-20.57,-44.78,45.21,-21.53,-42.76,40.38,-9.47,-10.35,65.12,-14.69,-40.36,46.05,-10.24,-39.9,49.27,-5.33,-39.93,51.38,-7.7,-60.95,49.86,-7,-52.92,54.48,-6.7,-49.5,55.1,-6.31,-46.95,54.49,-5.83,-45.18,53.4,-15.37,-44.23,47.45,-16.16,-44.76,48.14,-17.29,-46.19,48.54,-18.39,-48.29,48.24,-23.68,-31.06,48.68,-75.42,-10.49,-24.31,0,-17.24,66.01,-18.27,-44,43.99,-19.3,-44.12,44.97,-5.97,-20.14,58.66,-14.06,-17.14,52.41,-6.62,-18.19,58.64,-23.42,5.72,42.94,-33.27,1.05,41.14,-17.26,-9.19,52.73,-51.33,74.86,26.6,-45.39,63.2,36.83,-39.87,51.09,44.66,-21.7,-54.4,44.56,-13.96,50.12,53.16,-16.19,65.99,49.21,-18.91,82.36,42.75,-41.96,22.35,33.75,-57.33,14.12,24.32,-18.6,23.56,38.43,-49.89,30.75,30.84,-13.03,14.16,48.31,-13.06,-6.73,64.16,-64.65,9.37,16.9,-52.59,9.46,29.74,-44.32,7.22,35.23,-33.01,8.62,38.73,-24.3,11.31,40.39,-18.21,14.68,42.24,-5.63,23.08,55.67,-63.38,-5.29,18.81,-55.88,32.08,26.88,-2.43,-14.63,70.71,-16.11,3.39,48.95,-77.43,23.65,-20.05,-13.91,18.51,44.49,-17.86,-9.78,48.5,-46.71,26.64,30.84,-13.34,-2.84,60.97,-72.71,-28.91,-22.52,-18.56,25.85,37.58,-9.23,.73,66.72,-50.01,-61.35,18.93,-50.85,-71.79,7.15,-71.59,-8.12,-.72,-58.43,-52.48,9.24,-68.47,36.63,7.25,-24.13,-82.59,41.19,-1.8,-16.9,65.73,-21.04,-1.64,45.66,-64.08,22.36,15.61,-36.7,23.6,36.35,-31.77,22.94,37.76,-21.96,-45.98,44.8,-62.35,-19.44,16.64,-12.93,-92.96,40.94,-32.11,-85.33,28.02,-40.69,-79.93,19.25,0,65.45,50.27,0,-94.03,42.64,-27.24,23.16,37.77,-22.88,23.99,36.98,-19.98,24.97,36.89,-61.3,33.99,20.39,-22.88,28.87,37.75,-27.24,29.62,38.72,-31.77,29.64,38.77,-36.7,29.28,37.24,-40.18,28.57,34.83,-75.56,41.07,-9.92,-40.18,24.84,34.41,0,-25.22,59.32,-17.76,-26.84,52.13,-12.22,-11.82,59.52,-7.31,-25.37,58.15,0,32.71,52.36,-41.35,-69.97,26.72,-33.12,-76.61,33.83,-13.14,-86.4,47.02,-59.41,-62.24,-6.31,-19.98,27.44,37.44,-9.01,12.37,57.54,0,-87.65,48.91,-23.09,-89.74,36.09,-69.54,-24.4,-1.31,-10.99,-44.59,51.21,-11.81,-45.8,51.9,-12.56,-47.88,52.37,-13.25,-51.07,52.05,-15.46,-58.19,47.58,-19.54,-41.84,44.32,-21.18,-41.37,45.55,-22.85,-40.51,45.82,-28.5,-36.66,44.85,-52.79,-22.39,28.61,-9.47,19.08,51.97,-13.14,31.05,42.31,-17.8,28.6,38.82,-18.45,-40.99,42.47,-54.36,-40.3,21.1,-7.66,31.82,48.61,-19.39,-66.14,45.21,0,10.59,67.75,-5.17,15.84,61.48,0,17.28,63.17,-12.47,2.3,56.81,0,-79.42,51.81,0,-69.91,51.53,-9.98,-69.31,49.8,-32.89,-53.83,37.96,-23.12,-15.66,45.9,-26.8,-61.12,40.96,-38.33,-15.37,41.38,-29.62,-22.74,44.41,-43.87,-26.83,36.44,-12.17,-78.34,49.69,-15.42,-1.37,52.01,-38.78,-60.42,33.11,-30.84,-68.1,38.14,-37.47,-45.04,37.26,-60.94,-32.06,14.73,-45.89,-47.29,29.83,-65.83,-39.41,.7,-34.93,-31.96,41.3,-12.56,8.02,53.08,-11.26,-9.34,65.39,-14.43,-11.43,59.05,-9.23,-5.29,70.03,-17.55,35.29,43.28,-26.33,37.14,43.65,-33.88,37.22,43.09,-40.76,36.75,40.76,-46.23,34.75,36.46,-51.72,25.36,26.71,-72.97,7.63,-.49,-47.07,16.51,31.1,-40.72,14.77,34.77,-32.7,14.71,37.32,-25.28,16.17,38.65,-19.71,18.59,39.62,-15.8,20.98,40.85,-76.64,6.73,-24.36,-13.97,-13.4,56.3,-8.85,6.59,62.33,-7.67,-9.68,70.78,-4.6,-13.34,67.87,-7.49,-10.68,67.98,-12.36,-15.86,54.8,-3.87,-14.1,69.58,-3.2,-16.08,65.09,-16.4,25.56,38.64,-12.56,24.67,42.04,-10.31,23.83,46.16,-42.53,27.72,33.15,-45.3,29.1,33.4,4.64,9.55,66.34,42.53,25.78,32.8,4.16,-14.66,64.48,70.88,54.35,1,26.29,20.36,38.48,31.98,19.86,37.97,37.75,20.39,36.46,44.66,24.23,31.55,21.64,21.9,38.52,32.08,32.24,41.16,26.74,32.05,40.92,37.45,31.65,39.72,41.61,30.59,37.2,50.62,19.34,27.76,22.67,-74.26,43.9,44.46,26.64,31.73,72.15,22.63,.73,58,23.5,22.04,28.45,-7.21,44.33,7.11,-33.29,58.77,6.06,-39.25,54.45,14.32,-35.01,54.96,19.15,-38.03,50.29,11.31,-39.74,51.9,15.64,-40.83,48.42,26.5,-50.04,41.88,4.27,-10.94,73.61,4.96,-4.76,74.4,52.53,38.82,33.63,17.19,9.75,45.58,16.09,-9.43,58.14,16.51,-6.11,55.81,47.66,-7.02,35.35,4.78,2.96,71.01,37.35,45.08,45.5,45.89,43.02,40.48,62.79,66.15,14.26,12.21,41.42,51.06,21.93,31,40.01,31.03,-43.53,40.96,67.2,-47.89,-17.45,11.94,-13.07,57.38,7.3,-15.94,58.33,24.56,-43.43,42.84,22.05,-43.05,41.62,49.86,48.02,37.52,15.92,-12.58,54.57,26.45,45.25,49.22,27.6,51.01,50.16,35.24,80.06,37.29,56,57.15,27.24,30.64,65.66,45.3,57.21,42.55,28.31,63.74,47.86,15.92,6.73,-36.88,57.38,12.63,-37.88,54.18,17.33,-39.53,50.01,10.44,-14.65,56.62,23.21,-43.29,42.58,20.57,-44.78,45.21,21.53,-42.76,40.38,9.47,-10.35,65.12,14.69,-40.36,46.05,10.24,-39.9,49.27,5.33,-39.93,51.38,7.7,-60.95,49.86,7,-52.92,54.48,6.7,-49.5,55.1,6.31,-46.95,54.49,5.83,-45.18,53.4,15.37,-44.23,47.45,16.16,-44.76,48.14,17.29,-46.19,48.54,18.39,-48.29,48.24,23.68,-31.06,48.68,75.42,-10.49,-24.31,18.27,-44,43.99,19.3,-44.12,44.97,5.97,-20.14,58.66,14.06,-17.14,52.41,6.62,-18.19,58.64,23.42,5.72,42.94,33.27,1.05,41.14,17.26,-9.19,52.73,51.33,74.86,26.6,45.39,63.2,36.83,39.87,51.09,44.66,21.7,-54.4,44.56,13.96,50.12,53.16,16.2,65.99,49.21,18.91,82.36,42.75,41.96,22.35,33.75,57.33,14.12,24.32,18.6,23.56,38.43,49.89,30.75,30.84,13.03,14.16,48.31,13.06,-6.73,64.16,64.65,9.37,16.9,52.59,9.46,29.74,44.32,7.22,35.23,33.01,8.62,38.73,24.3,11.31,40.39,18.21,14.68,42.24,5.63,23.08,55.67,63.38,-5.29,18.81,55.88,32.08,26.88,2.43,-14.63,70.71,16.11,3.39,48.95,77.43,23.65,-20.05,13.91,18.51,44.49,17.86,-9.78,48.5,46.71,26.64,30.84,13.34,-2.84,60.97,72.71,-28.91,-22.52,18.56,25.85,37.58,9.23,.73,66.72,50.01,-61.35,18.93,50.85,-71.79,7.15,71.59,-8.12,-.72,58.43,-52.48,9.24,68.47,36.63,7.25,24.13,-82.59,41.19,1.8,-16.9,65.73,21.04,-1.64,45.66,64.08,22.36,15.61,36.7,23.6,36.35,31.77,22.94,37.76,21.96,-45.98,44.8,62.35,-19.44,16.64,12.93,-92.96,40.94,32.11,-85.33,28.02,40.69,-79.93,19.25,27.24,23.16,37.77,22.88,23.99,36.98,19.98,24.97,36.89,61.3,33.99,20.39,22.88,28.87,37.75,27.24,29.62,38.72,31.77,29.64,38.77,36.7,29.28,37.24,40.18,28.57,34.83,75.56,41.07,-9.92,40.18,24.84,34.41,17.76,-26.84,52.13,12.22,-11.82,59.52,7.31,-25.37,58.15,41.35,-69.97,26.72,33.12,-76.61,33.83,13.14,-86.4,47.02,59.41,-62.24,-6.31,19.98,27.44,37.44,9.01,12.37,57.54,23.09,-89.74,36.09,69.54,-24.4,-1.31,10.99,-44.59,51.21,11.81,-45.8,51.9,12.56,-47.88,52.37,13.25,-51.07,52.05,15.46,-58.19,47.58,19.54,-41.84,44.32,21.18,-41.37,45.55,22.85,-40.51,45.82,28.5,-36.66,44.85,52.79,-22.39,28.61,9.47,19.08,51.97,13.14,31.05,42.31,17.8,28.6,38.82,18.45,-40.99,42.47,54.36,-40.3,21.1,7.66,31.82,48.61,19.39,-66.14,45.21,5.17,15.84,61.48,12.47,2.3,56.81,9.98,-69.31,49.8,32.89,-53.83,37.96,23.12,-15.66,45.9,26.8,-61.12,40.96,38.33,-15.37,41.38,29.62,-22.74,44.41,43.87,-26.83,36.44,12.17,-78.34,49.69,15.42,-1.37,52.01,38.78,-60.42,33.11,30.84,-68.1,38.14,37.47,-45.04,37.26,60.94,-32.06,14.73,45.89,-47.29,29.83,65.83,-39.41,.7,34.93,-31.96,41.3,12.56,8.02,53.08,11.26,-9.34,65.39,14.43,-11.43,59.05,9.23,-5.29,70.03,17.55,35.29,43.28,26.33,37.14,43.65,33.88,37.22,43.09,40.76,36.75,40.76,46.23,34.75,36.46,51.72,25.36,26.71,72.97,7.63,-.49,47.07,16.51,31.1,40.72,14.77,34.77,32.7,14.71,37.32,25.28,16.17,38.65,19.71,18.59,39.62,15.8,20.98,40.85,76.64,6.73,-24.36,13.97,-13.4,56.3,8.85,6.59,62.33,7.67,-9.68,70.78,4.6,-13.34,67.87,7.49,-10.68,67.98,12.36,-15.86,54.8,3.87,-14.1,69.58,3.2,-16.08,65.09,16.4,25.56,38.64,12.56,24.67,42.04,10.31,23.83,46.16,42.53,27.72,33.15,45.3,29.1,33.4]}]);