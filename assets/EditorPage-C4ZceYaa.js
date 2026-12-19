const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/babylon.inspector.bundle.max-DFVcli-I.js","assets/scenes-BksBspYO.js","assets/index-CZtJPykS.js","assets/index-B2X2sX4z.css","assets/errors-CWO_5znh.js","assets/flowGraphCodeExecutionBlock-DyZyzVYC.js","assets/iesTextureLoader-BG3jZAxh.js","assets/ddsTextureLoader-CZK6U1_U.js","assets/envTextureLoader-7aWGvkAW.js","assets/ktxTextureLoader-De9LLc51.js","assets/tgaTextureLoader-x3TGNide.js","assets/hdrTextureLoader--jCSXtEk.js","assets/basisTextureLoader-UtRKfhnb.js","assets/exrTextureLoader-BZf7zbPs.js","assets/mesh.vertexData.functions-BXkNVxNr.js","assets/flowGraphGLTFDataProvider-Bf-NQu2n.js"])))=>i.map(i=>d[i]);
import{u as oo,d as ao,g as D1,s as Vm,e as Lm,f as e0,h as B1,i as N1,j as F1,b as At,Q as Ue,a as Ac,k as Qd,l as V1,m as Ih,c as L1}from"./QItem-BOxfN0uD.js";import{c as Pt,g as wt,i as Bt,e as qa,l as G1,f as U1,a as I,h as oe,b as Yt,P as j1,s as ae,u as To,v as Mo,x as Kt,y as Vl,z as Ce,A as no,B as It,C as Ba,D as ha,E as W1,F as Oc,G as Gm,H as yu,T as zl,I as H1,J as K1,K as pr,L as T0,M as qn,N as ir,O as Um,R as ui,S as un,U as jm,V as et,W as Wm,Q as Bn,X as mr,Y as M0,Z as Ll,p as cs,$ as X1,a0 as Hm,a1 as Km,a2 as C0,a3 as Y1,a4 as jo,a5 as R0,a6 as Yr,a7 as A0,a8 as Xm,a9 as Q1,aa as Z1,ab as bu,ac as J1,ad as e2,ae as We,af as O0,ag as E0,ah as us,ai as t2,aj as n2,ak as Dh,al as o2,_ as $t,k as Se,o as G,w as P,m as Ne,n as w,am as L,t as we,an as se,ao as Xe,ap as ht,aq as Q,ar as go,as as Ks,q as ee,at as Dn,au as on,av as Rt,aw as lr,ax as Qs,ay as Ao,az as a2,aA as Ec,aB as s2,aC as r2,aD as Gr,aE as i2,aF as cr,aG as ma,r as nn,aH as at,aI as it,aJ as l2,aK as c2,aL as Ym,aM as u2,aN as Qr,aO as d2,aP as Bh,aQ as Lo,aR as f2,aS as Zr,aT as Tl,aU as h2}from"./index-CZtJPykS.js";import{V as pe,Q as pn,O as Mn,T as hs,C as Uo,a as ct,S as ur,P as yl,M as yn,G as La,b as t0,c as kt,U as Ia,d as Qo,e as Uc,f as Qm,L as Ml,g as Zd,h as p2,A as Jl,i as Nh,j as m2,B as v2,k as Vo,l as On,m as Cl,o as nt,p as Ur,q as g2,E as q0,r as P0,t as y2,u as n0,v as Rl,w as lo,x as $0,y as gt,z as dr,D as b2,F as ze,n as Jr,H as Vt,I as I0,J as D0,K as x2,s as Zm,N as _2,R as w2,W as S2,X as k2,Y as z2,Z as T2,_ as Fh,$ as jc,a0 as ec,a1 as Jd,a2 as Jm,a3 as Vh,a4 as ev,a5 as tv,a6 as nv,a7 as M2,a8 as C2,a9 as R2,aa as A2,ab as O2,ac as E2,ad as q2,ae as P2,af as $2,ag as I2,ah as D2,ai as B2,aj as ov,ak as qc,al as N2,am as F2,an as o0,ao as V2,ap as L2,aq as qr,ar as G2,as as U2,at as j2,au as W2}from"./scenes-BksBspYO.js";import{r as H2}from"./errors-CWO_5znh.js";const K2=Pt({name:"QPage",props:{padding:Boolean,styleFn:Function},setup(e,{slots:t}){const{proxy:{$q:n}}=wt(),o=Bt(G1,qa);if(o===qa)return console.error("QPage needs to be a deep child of QLayout"),qa;if(Bt(U1,qa)===qa)return console.error("QPage needs to be child of QPageContainer"),qa;const s=I(()=>{const i=(o.header.space===!0?o.header.size:0)+(o.footer.space===!0?o.footer.size:0);if(typeof e.styleFn=="function"){const l=o.isContainer.value===!0?o.containerHeight.value:n.screen.height;return e.styleFn(i,l)}return{minHeight:o.isContainer.value===!0?o.containerHeight.value-i+"px":n.screen.height===0?i!==0?`calc(100vh - ${i}px)`:"100vh":n.screen.height-i+"px"}}),r=I(()=>`q-page${e.padding===!0?" q-layout-padding":""}`);return()=>oe("main",{class:r.value,style:s.value},Yt(t.default))}});class Pa{constructor(){this._attachedToElement=!1,this._virtualMeshesInfo={},this._tmpVector=new pe,this._tmpQuaternion=new pn,this._dragType={NONE:0,DRAG:1,DRAG_WITH_CONTROLLER:2,NEAR_DRAG:3},this._moving=!1,this._dragging=this._dragType.NONE,this.draggableMeshes=null,this.zDragFactor=3,this.currentDraggingPointerIds=[],this.detachCameraControls=!0,this.onDragStartObservable=new Mn,this.onDragObservable=new Mn,this.onDragEndObservable=new Mn,this.allowMultiPointer=!0}get currentDraggingPointerId(){return this.currentDraggingPointerIds[0]!==void 0?this.currentDraggingPointerIds[0]:-1}set currentDraggingPointerId(t){this.currentDraggingPointerIds[0]=t}get currentDraggingPointerID(){return this.currentDraggingPointerId}set currentDraggingPointerID(t){this.currentDraggingPointerId=t}get name(){return"BaseSixDofDrag"}get isMoving(){return this._moving}init(){}get _pointerCamera(){return this._scene.cameraToUseForPointers?this._scene.cameraToUseForPointers:this._scene.activeCamera}_createVirtualMeshInfo(){const t=new hs("",Pa._VirtualScene);t.rotationQuaternion=new pn;const n=new hs("",Pa._VirtualScene);n.rotationQuaternion=new pn;const o=new hs("",Pa._VirtualScene);return o.rotationQuaternion=new pn,{dragging:!1,moving:!1,dragMesh:t,originMesh:n,pivotMesh:o,startingPivotPosition:new pe,startingPivotOrientation:new pn,startingPosition:new pe,startingOrientation:new pn,lastOriginPosition:new pe,lastDragPosition:new pe}}_resetVirtualMeshesPosition(){for(let t=0;t<this.currentDraggingPointerIds.length;t++)this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].pivotMesh.position.copyFrom(this._ownerNode.getAbsolutePivotPoint()),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].pivotMesh.rotationQuaternion.copyFrom(this._ownerNode.rotationQuaternion),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].startingPivotPosition.copyFrom(this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].pivotMesh.position),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].startingPivotOrientation.copyFrom(this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].pivotMesh.rotationQuaternion),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].startingPosition.copyFrom(this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].dragMesh.position),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].startingOrientation.copyFrom(this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].dragMesh.rotationQuaternion)}_pointerUpdate2D(t,n,o){this._pointerCamera&&this._pointerCamera.cameraRigMode==Uo.RIG_MODE_NONE&&!this._pointerCamera._isLeftCamera&&!this._pointerCamera._isRightCamera&&(t.origin.copyFrom(this._pointerCamera.globalPosition),o=0);const a=this._virtualMeshesInfo[n],s=ct.Vector3[11];t.origin.subtractToRef(a.lastOriginPosition,s),a.lastOriginPosition.copyFrom(t.origin);const r=-pe.Dot(s,t.direction);a.originMesh.addChild(a.dragMesh),a.originMesh.addChild(a.pivotMesh),this._applyZOffset(a.dragMesh,r,o),this._applyZOffset(a.pivotMesh,r,o),a.originMesh.position.copyFrom(t.origin);const i=ct.Vector3[10];t.origin.addToRef(t.direction,i),a.originMesh.lookAt(i),a.originMesh.removeChild(a.dragMesh),a.originMesh.removeChild(a.pivotMesh)}_pointerUpdateXR(t,n,o,a){const s=this._virtualMeshesInfo[o];if(s.originMesh.position.copyFrom(t.position),this._dragging===this._dragType.NEAR_DRAG&&n?s.originMesh.rotationQuaternion.copyFrom(n.rotationQuaternion):s.originMesh.rotationQuaternion.copyFrom(t.rotationQuaternion),s.pivotMesh.computeWorldMatrix(!0),s.dragMesh.computeWorldMatrix(!0),a!==0){const r=ct.Vector3[10],i=ct.Vector3[11];r.copyFrom(this._pointerCamera.getForwardRay().direction),s.originMesh.position.subtractToRef(s.lastOriginPosition,i),s.lastOriginPosition.copyFrom(s.originMesh.position);const l=i.length();i.normalize();const u=ct.Vector3[12],c=ct.Vector3[9];s.dragMesh.absolutePosition.subtractToRef(this._pointerCamera.globalPosition,u),s.dragMesh.absolutePosition.subtractToRef(s.originMesh.position,c);const d=c.length();u.normalize(),c.normalize();let f=Math.abs(pe.Dot(i,c))*pe.Dot(i,r)*a*l*d;const p=.01;f<0&&p-d>f&&(f=Math.min(p-d,0)),c.scaleInPlace(f),c.addToRef(s.pivotMesh.absolutePosition,this._tmpVector),s.pivotMesh.setAbsolutePosition(this._tmpVector),c.addToRef(s.dragMesh.absolutePosition,this._tmpVector),s.dragMesh.setAbsolutePosition(this._tmpVector)}}attach(t){this._ownerNode=t,this._scene=this._ownerNode.getScene(),Pa._VirtualScene||(Pa._VirtualScene=new ur(this._scene.getEngine(),{virtual:!0}),Pa._VirtualScene.detachControl());const n=o=>this._ownerNode===o||o.isDescendantOf(this._ownerNode)&&(!this.draggableMeshes||this.draggableMeshes.indexOf(o)!==-1);this._pointerObserver=this._scene.onPointerObservable.add(o=>{const a=o.event.pointerId;this._virtualMeshesInfo[a]||(this._virtualMeshesInfo[a]=this._createVirtualMeshInfo());const s=this._virtualMeshesInfo[a],r=o.event.pointerType==="xr-near"||o.event.pointerType==="xr",i=o.event.pointerType==="xr-near";if(o.type==yl.POINTERDOWN){if(!s.dragging&&o.pickInfo&&o.pickInfo.hit&&o.pickInfo.pickedMesh&&o.pickInfo.pickedPoint&&o.pickInfo.ray&&(!i||o.pickInfo.aimTransform)&&n(o.pickInfo.pickedMesh)){if((!this.allowMultiPointer||r)&&this.currentDraggingPointerIds.length>0)return;this._pointerCamera&&this._pointerCamera.cameraRigMode===Uo.RIG_MODE_NONE&&!this._pointerCamera._isLeftCamera&&!this._pointerCamera._isRightCamera&&o.pickInfo.ray.origin.copyFrom(this._pointerCamera.globalPosition),this._ownerNode.computeWorldMatrix(!0);const l=this._virtualMeshesInfo[a];r?(this._dragging=o.pickInfo.originMesh?this._dragType.NEAR_DRAG:this._dragType.DRAG_WITH_CONTROLLER,l.originMesh.position.copyFrom(o.pickInfo.aimTransform.position),this._dragging===this._dragType.NEAR_DRAG&&o.pickInfo.gripTransform?l.originMesh.rotationQuaternion.copyFrom(o.pickInfo.gripTransform.rotationQuaternion):l.originMesh.rotationQuaternion.copyFrom(o.pickInfo.aimTransform.rotationQuaternion)):(this._dragging=this._dragType.DRAG,l.originMesh.position.copyFrom(o.pickInfo.ray.origin)),l.lastOriginPosition.copyFrom(l.originMesh.position),l.dragMesh.position.copyFrom(o.pickInfo.pickedPoint),l.lastDragPosition.copyFrom(o.pickInfo.pickedPoint),l.pivotMesh.position.copyFrom(this._ownerNode.getAbsolutePivotPoint()),l.pivotMesh.rotationQuaternion.copyFrom(this._ownerNode.absoluteRotationQuaternion),l.startingPosition.copyFrom(l.dragMesh.position),l.startingPivotPosition.copyFrom(l.pivotMesh.position),l.startingOrientation.copyFrom(l.dragMesh.rotationQuaternion),l.startingPivotOrientation.copyFrom(l.pivotMesh.rotationQuaternion),i?(l.originMesh.addChild(l.dragMesh),l.originMesh.addChild(l.pivotMesh)):l.originMesh.lookAt(l.dragMesh.position),l.dragging=!0,this.currentDraggingPointerIds.indexOf(a)===-1&&this.currentDraggingPointerIds.push(a),this.detachCameraControls&&this._pointerCamera&&!this._pointerCamera.leftCamera&&(this._pointerCamera.inputs&&this._pointerCamera.inputs.attachedToElement?(this._pointerCamera.detachControl(),this._attachedToElement=!0):(!this.allowMultiPointer||this.currentDraggingPointerIds.length===0)&&(this._attachedToElement=!1)),this._targetDragStart(l.pivotMesh.position,l.pivotMesh.rotationQuaternion,a),this.onDragStartObservable.notifyObservers({position:l.pivotMesh.position})}}else if(o.type==yl.POINTERUP||o.type==yl.POINTERDOUBLETAP){const l=this.currentDraggingPointerIds.indexOf(a);s.dragging=!1,l!==-1&&(this.currentDraggingPointerIds.splice(l,1),this.currentDraggingPointerIds.length===0&&(this._moving=!1,this._dragging=this._dragType.NONE,this.detachCameraControls&&this._attachedToElement&&this._pointerCamera&&!this._pointerCamera.leftCamera&&(this._reattachCameraControls(),this._attachedToElement=!1)),s.originMesh.removeChild(s.dragMesh),s.originMesh.removeChild(s.pivotMesh),this._targetDragEnd(a),this.onDragEndObservable.notifyObservers({}))}else if(o.type==yl.POINTERMOVE&&this.currentDraggingPointerIds.indexOf(a)!==-1&&s.dragging&&o.pickInfo&&(o.pickInfo.ray||o.pickInfo.aimTransform)){let u=this.zDragFactor;(this.currentDraggingPointerIds.length>1||o.pickInfo.originMesh)&&(u=0),this._ownerNode.computeWorldMatrix(!0),i?this._pointerUpdateXR(o.pickInfo.aimTransform,o.pickInfo.gripTransform,a,u):this._pointerUpdate2D(o.pickInfo.ray,a,u),this._tmpQuaternion.copyFrom(s.startingPivotOrientation),this._tmpQuaternion.x=-this._tmpQuaternion.x,this._tmpQuaternion.y=-this._tmpQuaternion.y,this._tmpQuaternion.z=-this._tmpQuaternion.z,s.pivotMesh.absoluteRotationQuaternion.multiplyToRef(this._tmpQuaternion,this._tmpQuaternion),s.pivotMesh.absolutePosition.subtractToRef(s.startingPivotPosition,this._tmpVector),this.onDragObservable.notifyObservers({delta:this._tmpVector,position:s.pivotMesh.position,pickInfo:o.pickInfo}),this._targetDrag(this._tmpVector,this._tmpQuaternion,a),s.lastDragPosition.copyFrom(s.dragMesh.absolutePosition),this._moving=!0}})}_applyZOffset(t,n,o){t.position.z-=t.position.z<1?n*o:n*o*t.position.z,t.position.z<0&&(t.position.z=0)}_targetDragStart(t,n,o){}_targetDrag(t,n,o){}_targetDragEnd(t){}_reattachCameraControls(){if(this._pointerCamera)if(this._pointerCamera.getClassName()==="ArcRotateCamera"){const t=this._pointerCamera;t.attachControl(t.inputs?t.inputs.noPreventDefault:!0,t._useCtrlForPanning,t._panningMouseButton)}else this._pointerCamera.attachControl(this._pointerCamera.inputs?this._pointerCamera.inputs.noPreventDefault:!0)}detach(){this._scene&&(this.detachCameraControls&&this._attachedToElement&&this._pointerCamera&&!this._pointerCamera.leftCamera&&(this._reattachCameraControls(),this._attachedToElement=!1),this._scene.onPointerObservable.remove(this._pointerObserver));for(const t in this._virtualMeshesInfo)this._virtualMeshesInfo[t].originMesh.dispose(),this._virtualMeshesInfo[t].dragMesh.dispose();this.onDragEndObservable.clear(),this.onDragObservable.clear(),this.onDragStartObservable.clear()}}class X2 extends Pa{constructor(){super(...arguments),this._sceneRenderObserver=null,this._targetPosition=new pe(0,0,0),this._targetOrientation=new pn,this._targetScaling=new pe(1,1,1),this._startingPosition=new pe(0,0,0),this._startingOrientation=new pn,this._startingScaling=new pe(1,1,1),this.onPositionChangedObservable=new Mn,this.dragDeltaRatio=.2,this.rotateDraggedObject=!0,this.rotateAroundYOnly=!1,this.rotateWithMotionController=!0,this.disableMovement=!1,this.faceCameraOnDragStart=!1}get name(){return"SixDofDrag"}attach(t){super.attach(t),t.isNearGrabbable=!0;const n=t.getChildMeshes();for(const o of n)o.isNearGrabbable=!0;this._virtualTransformNode=new hs("virtual_sixDof",Pa._VirtualScene),this._virtualTransformNode.rotationQuaternion=pn.Identity(),this._sceneRenderObserver=t.getScene().onBeforeRenderObservable.add(()=>{if(this.currentDraggingPointerIds.length===1&&this._moving&&!this.disableMovement){const o=ct.Vector3[0];o.copyFrom(this._targetPosition).subtractInPlace(t.absolutePosition).scaleInPlace(this.dragDeltaRatio);const a=ct.Vector3[1];if(a.copyFrom(o),t.parent){const s=ct.Matrix[0];t.parent.absoluteRotationQuaternion.toRotationMatrix(s),s.invert(),pe.TransformNormalToRef(o,s,a)}if(t.position.addInPlace(a),this.onPositionChangedObservable.notifyObservers({position:t.absolutePosition}),!t.parent||t.parent.scaling&&!t.parent.scaling.isNonUniformWithinEpsilon(.001)){const s=ct.Quaternion[0];if(s.copyFrom(this._targetOrientation),t.parent){const r=ct.Quaternion[0];r.copyFrom(t.parent.absoluteRotationQuaternion),r.invertInPlace(),r.multiplyToRef(this._targetOrientation,s)}pn.SlerpToRef(t.rotationQuaternion,s,this.dragDeltaRatio,t.rotationQuaternion)}}})}_getPositionOffsetAround(t,n,o){const a=ct.Matrix[0],s=ct.Matrix[1],r=ct.Matrix[2],i=ct.Matrix[3],l=ct.Matrix[4];return yn.TranslationToRef(t.x,t.y,t.z,a),yn.TranslationToRef(-t.x,-t.y,-t.z,s),yn.FromQuaternionToRef(o,r),yn.ScalingToRef(n,n,n,i),s.multiplyToRef(r,l),l.multiplyToRef(i,l),l.multiplyToRef(a,l),l.getTranslation()}_onePointerPositionUpdated(t,n){ct.Vector3[0].setAll(0),this._dragging===this._dragType.DRAG?this.rotateDraggedObject&&(this.rotateAroundYOnly?pn.RotationYawPitchRollToRef(n.toEulerAngles().y,0,0,ct.Quaternion[0]):ct.Quaternion[0].copyFrom(n),ct.Quaternion[0].multiplyToRef(this._startingOrientation,this._targetOrientation)):(this._dragging===this._dragType.NEAR_DRAG||this._dragging===this._dragType.DRAG_WITH_CONTROLLER&&this.rotateWithMotionController)&&n.multiplyToRef(this._startingOrientation,this._targetOrientation),this._targetPosition.copyFrom(this._startingPosition).addInPlace(t)}_twoPointersPositionUpdated(){const t=this._virtualMeshesInfo[this.currentDraggingPointerIds[0]].startingPosition,n=this._virtualMeshesInfo[this.currentDraggingPointerIds[1]].startingPosition,o=ct.Vector3[0];t.addToRef(n,o),o.scaleInPlace(.5);const a=ct.Vector3[1];n.subtractToRef(t,a);const s=this._virtualMeshesInfo[this.currentDraggingPointerIds[0]].dragMesh.absolutePosition,r=this._virtualMeshesInfo[this.currentDraggingPointerIds[1]].dragMesh.absolutePosition,i=ct.Vector3[2];s.addToRef(r,i),i.scaleInPlace(.5);const l=ct.Vector3[3];r.subtractToRef(s,l);const u=l.length()/a.length(),c=i.subtract(o),d=pn.FromEulerAngles(0,pe.GetAngleBetweenVectorsOnPlane(a.normalize(),l.normalize(),pe.UpReadOnly),0),h=this._ownerNode.parent;this._ownerNode.setParent(null);const f=this._getPositionOffsetAround(o.subtract(this._virtualTransformNode.getAbsolutePivotPoint()),u,d);this._virtualTransformNode.rotationQuaternion.multiplyToRef(d,this._ownerNode.rotationQuaternion),this._virtualTransformNode.scaling.scaleToRef(u,this._ownerNode.scaling),this._virtualTransformNode.position.addToRef(c.addInPlace(f),this._ownerNode.position),this.onPositionChangedObservable.notifyObservers({position:this._ownerNode.position}),this._ownerNode.setParent(h)}_targetDragStart(){const t=this.currentDraggingPointerIds.length;this._ownerNode.rotationQuaternion||(this._ownerNode.rotationQuaternion=pn.RotationYawPitchRoll(this._ownerNode.rotation.y,this._ownerNode.rotation.x,this._ownerNode.rotation.z));const n=this._ownerNode.getAbsolutePivotPoint();if(t===1){if(this._targetPosition.copyFrom(this._ownerNode.absolutePosition),this._targetOrientation.copyFrom(this._ownerNode.rotationQuaternion),this._targetScaling.copyFrom(this._ownerNode.absoluteScaling),this.faceCameraOnDragStart&&this._scene.activeCamera){const o=ct.Vector3[0];this._scene.activeCamera.position.subtractToRef(n,o),o.normalize();const a=ct.Quaternion[0];this._scene.useRightHandedSystem?pn.FromLookDirectionRHToRef(o,new pe(0,1,0),a):pn.FromLookDirectionLHToRef(o,new pe(0,1,0),a),a.normalize(),pn.RotationYawPitchRollToRef(a.toEulerAngles().y,0,0,ct.Quaternion[0]),this._targetOrientation.copyFrom(ct.Quaternion[0])}this._startingPosition.copyFrom(this._targetPosition),this._startingOrientation.copyFrom(this._targetOrientation),this._startingScaling.copyFrom(this._targetScaling)}else t===2&&(this._virtualTransformNode.setPivotPoint(new pe(0,0,0),0),this._virtualTransformNode.position.copyFrom(this._ownerNode.absolutePosition),this._virtualTransformNode.scaling.copyFrom(this._ownerNode.absoluteScaling),this._virtualTransformNode.rotationQuaternion.copyFrom(this._ownerNode.absoluteRotationQuaternion),this._virtualTransformNode.setPivotPoint(n,1),this._resetVirtualMeshesPosition())}_targetDrag(t,n){this.currentDraggingPointerIds.length===1?this._onePointerPositionUpdated(t,n):this.currentDraggingPointerIds.length===2&&this._twoPointersPositionUpdated()}_targetDragEnd(){if(this.currentDraggingPointerIds.length===1){this._resetVirtualMeshesPosition();const t=this.faceCameraOnDragStart;this.faceCameraOnDragStart=!1,this._targetDragStart(),this.faceCameraOnDragStart=t}}detach(){super.detach(),this._ownerNode&&this._ownerNode.getScene().onBeforeRenderObservable.remove(this._sceneRenderObserver),this._virtualTransformNode&&this._virtualTransformNode.dispose()}}class ei extends La{get coloredMaterial(){return this._coloredMaterial}get hoverMaterial(){return this._hoverMaterial}get disableMaterial(){return this._disableMaterial}static _CreateArrow(t,n,o=1,a=!1){const s=new hs("arrow",t),r=t0("cylinder",{diameterTop:0,height:.075,diameterBottom:.0375*(1+(o-1)/4),tessellation:96},t),i=t0("cylinder",{diameterTop:.005*o,height:.275,diameterBottom:.005*o,tessellation:96},t);return r.parent=s,r.material=n,r.rotation.x=Math.PI/2,r.position.z+=.3,i.parent=s,i.material=n,i.position.z+=.275/2,i.rotation.x=Math.PI/2,a&&(i.visibility=0,r.visibility=0),s}static _CreateArrowInstance(t,n){const o=new hs("arrow",t);for(const a of n.getChildMeshes()){const s=a.createInstance(a.name);s.parent=o}return o}constructor(t,n=kt.Gray(),o=Ia.DefaultUtilityLayer,a=null,s=1,r=kt.Yellow(),i=kt.Gray()){super(o),this._pointerObserver=null,this.snapDistance=0,this.onSnapObservable=new Mn,this._isEnabled=!0,this._parent=null,this._dragging=!1,this._parent=a,this._coloredMaterial=new Qo("",o.utilityLayerScene),this._coloredMaterial.diffuseColor=n,this._coloredMaterial.specularColor=n.subtract(new kt(.1,.1,.1)),this._hoverMaterial=new Qo("",o.utilityLayerScene),this._hoverMaterial.diffuseColor=r,this._disableMaterial=new Qo("",o.utilityLayerScene),this._disableMaterial.diffuseColor=i,this._disableMaterial.alpha=.4;const l=ei._CreateArrow(o.utilityLayerScene,this._coloredMaterial,s),u=ei._CreateArrow(o.utilityLayerScene,this._coloredMaterial,s+4,!0);this._gizmoMesh=new Uc("",o.utilityLayerScene),this._gizmoMesh.addChild(l),this._gizmoMesh.addChild(u),this._gizmoMesh.lookAt(this._rootMesh.position.add(t)),this._gizmoMesh.scaling.scaleInPlace(1/3),this._gizmoMesh.parent=this._rootMesh;let c=0;const d={snapDistance:0};this.dragBehavior=new Qm({dragAxis:t}),this.dragBehavior.moveAttached=!1,this.dragBehavior.updateDragPlane=!1,this._rootMesh.addBehavior(this.dragBehavior),this.dragBehavior.onDragObservable.add(p=>{if(this.attachedNode){let v=!1;if(this.snapDistance==0)this.attachedNode.getWorldMatrix().getTranslationToRef(ct.Vector3[2]),ct.Vector3[2].addInPlace(p.delta),this.dragBehavior.validateDrag(ct.Vector3[2])&&(this.attachedNode.position&&this.attachedNode.position.addInPlaceFromFloats(p.delta.x,p.delta.y,p.delta.z),this.attachedNode.getWorldMatrix().addTranslationFromFloats(p.delta.x,p.delta.y,p.delta.z),this.attachedNode.updateCache(),v=!0);else if(c+=p.dragDistance,Math.abs(c)>this.snapDistance){const m=Math.floor(Math.abs(c)/this.snapDistance);c=c%this.snapDistance,p.delta.normalizeToRef(ct.Vector3[1]),ct.Vector3[1].scaleInPlace(this.snapDistance*m),this.attachedNode.getWorldMatrix().getTranslationToRef(ct.Vector3[2]),ct.Vector3[2].addInPlace(ct.Vector3[1]),this.dragBehavior.validateDrag(ct.Vector3[2])&&(this.attachedNode.getWorldMatrix().addTranslationFromFloats(ct.Vector3[1].x,ct.Vector3[1].y,ct.Vector3[1].z),this.attachedNode.updateCache(),d.snapDistance=this.snapDistance*m*Math.sign(c),this.onSnapObservable.notifyObservers(d),v=!0)}v&&this._matrixChanged()}}),this.dragBehavior.onDragStartObservable.add(()=>{this._dragging=!0}),this.dragBehavior.onDragEndObservable.add(()=>{this._dragging=!1});const h=o._getSharedGizmoLight();h.includedOnlyMeshes=h.includedOnlyMeshes.concat(this._rootMesh.getChildMeshes(!1));const f={gizmoMeshes:l.getChildMeshes(),colliderMeshes:u.getChildMeshes(),material:this._coloredMaterial,hoverMaterial:this._hoverMaterial,disableMaterial:this._disableMaterial,active:!1,dragBehavior:this.dragBehavior};this._parent?.addToAxisCache(u,f),this._pointerObserver=o.utilityLayerScene.onPointerObservable.add(p=>{if(!this._customMeshSet&&(this._isHovered=f.colliderMeshes.indexOf(p?.pickInfo?.pickedMesh)!=-1,!this._parent)){const v=this.dragBehavior.enabled?this._isHovered||this._dragging?this._hoverMaterial:this._coloredMaterial:this._disableMaterial;this._setGizmoMeshMaterial(f.gizmoMeshes,v)}}),this.dragBehavior.onEnabledObservable.add(p=>{this._setGizmoMeshMaterial(f.gizmoMeshes,p?f.material:f.disableMaterial)})}_attachedNodeChanged(t){this.dragBehavior&&(this.dragBehavior.enabled=!!t)}set isEnabled(t){this._isEnabled=t,t?this._parent&&(this.attachedMesh=this._parent.attachedMesh,this.attachedNode=this._parent.attachedNode):(this.attachedMesh=null,this.attachedNode=null)}get isEnabled(){return this._isEnabled}dispose(){this.onSnapObservable.clear(),this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(this._pointerObserver),this.dragBehavior.detach(),this._gizmoMesh&&this._gizmoMesh.dispose();const t=[this._coloredMaterial,this._hoverMaterial,this._disableMaterial];for(const n of t)n&&n.dispose();super.dispose()}}class Y2 extends La{get attachedMesh(){return this._meshAttached}set attachedMesh(t){this._meshAttached=t,this._nodeAttached=t,this._checkBillboardTransform();const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.isEnabled?o.attachedMesh=t:o.attachedMesh=null}get attachedNode(){return this._nodeAttached}set attachedNode(t){this._meshAttached=null,this._nodeAttached=t,this._checkBillboardTransform();const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.isEnabled?o.attachedNode=t:o.attachedNode=null}_checkBillboardTransform(){this._nodeAttached&&this._nodeAttached.billboardMode&&Ml.Log("Rotation Gizmo will not work with transforms in billboard mode.")}set sensitivity(t){this._sensitivity=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o&&(o.sensitivity=t)}get sensitivity(){return this._sensitivity}get isHovered(){return this.xGizmo.isHovered||this.yGizmo.isHovered||this.zGizmo.isHovered}get isDragging(){return this.xGizmo.dragBehavior.dragging||this.yGizmo.dragBehavior.dragging||this.zGizmo.dragBehavior.dragging}get additionalTransformNode(){return this._additionalTransformNode}set additionalTransformNode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.additionalTransformNode=t}constructor(t=Ia.DefaultUtilityLayer,n=32,o=!1,a=1,s,r){super(t),this.onDragStartObservable=new Mn,this.onDragObservable=new Mn,this.onDragEndObservable=new Mn,this._observables=[],this._sensitivity=1,this._gizmoAxisCache=new Map;const i=r&&r.xOptions&&r.xOptions.color?r.xOptions.color:kt.Red().scale(.5),l=r&&r.yOptions&&r.yOptions.color?r.yOptions.color:kt.Green().scale(.5),u=r&&r.zOptions&&r.zOptions.color?r.zOptions.color:kt.Blue().scale(.5);this.xGizmo=new Zd(new pe(1,0,0),i,t,n,this,o,a),this.yGizmo=new Zd(new pe(0,1,0),l,t,n,this,o,a),this.zGizmo=new Zd(new pe(0,0,1),u,t,n,this,o,a),this.additionalTransformNode=r?.additionalTransformNode;const c=[this.xGizmo,this.yGizmo,this.zGizmo];for(const d of c)r&&r.updateScale!=null&&(d.updateScale=r.updateScale),d.dragBehavior.onDragStartObservable.add(()=>{this.onDragStartObservable.notifyObservers({})}),d.dragBehavior.onDragObservable.add(()=>{this.onDragObservable.notifyObservers({})}),d.dragBehavior.onDragEndObservable.add(()=>{this.onDragEndObservable.notifyObservers({})});this.attachedMesh=null,this.attachedNode=null,s?s.addToAxisCache(this._gizmoAxisCache):La.GizmoAxisPointerObserver(t,this._gizmoAxisCache)}set updateGizmoRotationToMatchAttachedMesh(t){this.xGizmo&&(this.xGizmo.updateGizmoRotationToMatchAttachedMesh=t,this.yGizmo.updateGizmoRotationToMatchAttachedMesh=t,this.zGizmo.updateGizmoRotationToMatchAttachedMesh=t)}get updateGizmoRotationToMatchAttachedMesh(){return this.xGizmo.updateGizmoRotationToMatchAttachedMesh}set updateGizmoPositionToMatchAttachedMesh(t){this.xGizmo&&(this.xGizmo.updateGizmoPositionToMatchAttachedMesh=t,this.yGizmo.updateGizmoPositionToMatchAttachedMesh=t,this.zGizmo.updateGizmoPositionToMatchAttachedMesh=t)}get updateGizmoPositionToMatchAttachedMesh(){return this.xGizmo.updateGizmoPositionToMatchAttachedMesh}set anchorPoint(t){this._anchorPoint=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.anchorPoint=t}get anchorPoint(){return this._anchorPoint}set coordinatesMode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.coordinatesMode=t}set updateScale(t){this.xGizmo&&(this.xGizmo.updateScale=t,this.yGizmo.updateScale=t,this.zGizmo.updateScale=t)}get updateScale(){return this.xGizmo.updateScale}set snapDistance(t){this.xGizmo&&(this.xGizmo.snapDistance=t,this.yGizmo.snapDistance=t,this.zGizmo.snapDistance=t)}get snapDistance(){return this.xGizmo.snapDistance}set scaleRatio(t){this.xGizmo&&(this.xGizmo.scaleRatio=t,this.yGizmo.scaleRatio=t,this.zGizmo.scaleRatio=t)}get scaleRatio(){return this.xGizmo.scaleRatio}get customRotationQuaternion(){return this._customRotationQuaternion}set customRotationQuaternion(t){this._customRotationQuaternion=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o&&(o.customRotationQuaternion=t)}addToAxisCache(t,n){this._gizmoAxisCache.set(t,n)}releaseDrag(){this.xGizmo.dragBehavior.releaseDrag(),this.yGizmo.dragBehavior.releaseDrag(),this.zGizmo.dragBehavior.releaseDrag()}dispose(){this.xGizmo.dispose(),this.yGizmo.dispose(),this.zGizmo.dispose(),this.onDragStartObservable.clear(),this.onDragObservable.clear(),this.onDragEndObservable.clear();for(const t of this._observables)this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(t);super.dispose()}setCustomMesh(){Ml.Error("Custom meshes are not supported on this gizmo, please set the custom meshes on the gizmos contained within this one (gizmo.xGizmo, gizmo.yGizmo, gizmo.zGizmo)")}}class wl extends La{get coloredMaterial(){return this._coloredMaterial}get hoverMaterial(){return this._hoverMaterial}get disableMaterial(){return this._disableMaterial}static _CreatePlane(t,n){const o=new hs("plane",t),a=p2("dragPlane",{width:.1375,height:.1375,sideOrientation:2},t);return a.material=n,a.parent=o,o}constructor(t,n=kt.Gray(),o=Ia.DefaultUtilityLayer,a=null,s=kt.Yellow(),r=kt.Gray()){super(o),this._pointerObserver=null,this.snapDistance=0,this.onSnapObservable=new Mn,this._isEnabled=!1,this._parent=null,this._dragging=!1,this._parent=a,this._coloredMaterial=new Qo("",o.utilityLayerScene),this._coloredMaterial.diffuseColor=n,this._coloredMaterial.specularColor=n.subtract(new kt(.1,.1,.1)),this._hoverMaterial=new Qo("",o.utilityLayerScene),this._hoverMaterial.diffuseColor=s,this._disableMaterial=new Qo("",o.utilityLayerScene),this._disableMaterial.diffuseColor=r,this._disableMaterial.alpha=.4,this._gizmoMesh=wl._CreatePlane(o.utilityLayerScene,this._coloredMaterial),this._gizmoMesh.lookAt(this._rootMesh.position.add(t)),this._gizmoMesh.scaling.scaleInPlace(1/3),this._gizmoMesh.parent=this._rootMesh;let i=0;const l=new pe,u={snapDistance:0};this.dragBehavior=new Qm({dragPlaneNormal:t}),this.dragBehavior.moveAttached=!1,this._rootMesh.addBehavior(this.dragBehavior),this.dragBehavior.onDragObservable.add(h=>{if(this.attachedNode){if(this.snapDistance==0)this.attachedNode.getWorldMatrix().getTranslationToRef(ct.Vector3[0]),ct.Vector3[0].addToRef(h.delta,ct.Vector3[0]),this.dragBehavior.validateDrag(ct.Vector3[0])&&this.attachedNode.getWorldMatrix().addTranslationFromFloats(h.delta.x,h.delta.y,h.delta.z);else if(i+=h.dragDistance,Math.abs(i)>this.snapDistance){const f=Math.floor(Math.abs(i)/this.snapDistance);i=i%this.snapDistance,h.delta.normalizeToRef(l),l.scaleInPlace(this.snapDistance*f),this.attachedNode.getWorldMatrix().getTranslationToRef(ct.Vector3[0]),ct.Vector3[0].addToRef(l,ct.Vector3[0]),this.dragBehavior.validateDrag(ct.Vector3[0])&&(this.attachedNode.getWorldMatrix().addTranslationFromFloats(l.x,l.y,l.z),u.snapDistance=this.snapDistance*f,this.onSnapObservable.notifyObservers(u))}this._matrixChanged()}}),this.dragBehavior.onDragStartObservable.add(()=>{this._dragging=!0}),this.dragBehavior.onDragEndObservable.add(()=>{this._dragging=!1});const c=o._getSharedGizmoLight();c.includedOnlyMeshes=c.includedOnlyMeshes.concat(this._rootMesh.getChildMeshes(!1));const d={gizmoMeshes:this._gizmoMesh.getChildMeshes(),colliderMeshes:this._gizmoMesh.getChildMeshes(),material:this._coloredMaterial,hoverMaterial:this._hoverMaterial,disableMaterial:this._disableMaterial,active:!1,dragBehavior:this.dragBehavior};this._parent?.addToAxisCache(this._gizmoMesh,d),this._pointerObserver=o.utilityLayerScene.onPointerObservable.add(h=>{if(!this._customMeshSet&&(this._isHovered=d.colliderMeshes.indexOf(h?.pickInfo?.pickedMesh)!=-1,!this._parent)){const f=d.dragBehavior.enabled?this._isHovered||this._dragging?this._hoverMaterial:this._coloredMaterial:this._disableMaterial;this._setGizmoMeshMaterial(d.gizmoMeshes,f)}}),this.dragBehavior.onEnabledObservable.add(h=>{this._setGizmoMeshMaterial(d.gizmoMeshes,h?this._coloredMaterial:this._disableMaterial)})}_attachedNodeChanged(t){this.dragBehavior&&(this.dragBehavior.enabled=!!t)}set isEnabled(t){this._isEnabled=t,t?this._parent&&(this.attachedNode=this._parent.attachedNode):this.attachedNode=null}get isEnabled(){return this._isEnabled}dispose(){this.onSnapObservable.clear(),this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(this._pointerObserver),this.dragBehavior.detach(),super.dispose(),this._gizmoMesh&&this._gizmoMesh.dispose();const t=[this._coloredMaterial,this._hoverMaterial,this._disableMaterial];for(const n of t)n&&n.dispose()}}class Q2 extends La{get attachedMesh(){return this._meshAttached}set attachedMesh(t){this._meshAttached=t,this._nodeAttached=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.isEnabled?o.attachedMesh=t:o.attachedMesh=null}get attachedNode(){return this._nodeAttached}set attachedNode(t){this._meshAttached=null,this._nodeAttached=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.isEnabled?o.attachedNode=t:o.attachedNode=null}get isHovered(){return this.xGizmo.isHovered||this.yGizmo.isHovered||this.zGizmo.isHovered||this.xPlaneGizmo.isHovered||this.yPlaneGizmo.isHovered||this.zPlaneGizmo.isHovered}get isDragging(){return this.xGizmo.dragBehavior.dragging||this.yGizmo.dragBehavior.dragging||this.zGizmo.dragBehavior.dragging||this.xPlaneGizmo.dragBehavior.dragging||this.yPlaneGizmo.dragBehavior.dragging||this.zPlaneGizmo.dragBehavior.dragging}get additionalTransformNode(){return this._additionalTransformNode}set additionalTransformNode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.additionalTransformNode=t}constructor(t=Ia.DefaultUtilityLayer,n=1,o,a){super(t),this._meshAttached=null,this._nodeAttached=null,this._observables=[],this._gizmoAxisCache=new Map,this.onDragStartObservable=new Mn,this.onDragObservable=new Mn,this.onDragEndObservable=new Mn,this._planarGizmoEnabled=!1,this.xGizmo=new ei(new pe(1,0,0),kt.Red().scale(.5),t,this,n),this.yGizmo=new ei(new pe(0,1,0),kt.Green().scale(.5),t,this,n),this.zGizmo=new ei(new pe(0,0,1),kt.Blue().scale(.5),t,this,n),this.xPlaneGizmo=new wl(new pe(1,0,0),kt.Red().scale(.5),this.gizmoLayer,this),this.yPlaneGizmo=new wl(new pe(0,1,0),kt.Green().scale(.5),this.gizmoLayer,this),this.zPlaneGizmo=new wl(new pe(0,0,1),kt.Blue().scale(.5),this.gizmoLayer,this),this.additionalTransformNode=a?.additionalTransformNode;const s=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const r of s)r.dragBehavior.onDragStartObservable.add(()=>{this.onDragStartObservable.notifyObservers({})}),r.dragBehavior.onDragObservable.add(()=>{this.onDragObservable.notifyObservers({})}),r.dragBehavior.onDragEndObservable.add(()=>{this.onDragEndObservable.notifyObservers({})});this.attachedMesh=null,o?o.addToAxisCache(this._gizmoAxisCache):La.GizmoAxisPointerObserver(t,this._gizmoAxisCache)}set planarGizmoEnabled(t){this._planarGizmoEnabled=t;const n=[this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.isEnabled=t,t&&(o.attachedMesh?o.attachedMesh=this.attachedMesh:o.attachedNode=this.attachedNode))}get planarGizmoEnabled(){return this._planarGizmoEnabled}get customRotationQuaternion(){return this._customRotationQuaternion}set customRotationQuaternion(t){this._customRotationQuaternion=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.customRotationQuaternion=t)}set updateGizmoRotationToMatchAttachedMesh(t){this._updateGizmoRotationToMatchAttachedMesh=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.updateGizmoRotationToMatchAttachedMesh=t)}get updateGizmoRotationToMatchAttachedMesh(){return this._updateGizmoRotationToMatchAttachedMesh}set updateGizmoPositionToMatchAttachedMesh(t){this._updateGizmoPositionToMatchAttachedMesh=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.updateGizmoPositionToMatchAttachedMesh=t)}get updateGizmoPositionToMatchAttachedMesh(){return this._updateGizmoPositionToMatchAttachedMesh}set anchorPoint(t){this._anchorPoint=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.anchorPoint=t}get anchorPoint(){return this._anchorPoint}set coordinatesMode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.coordinatesMode=t}set updateScale(t){this.xGizmo&&(this.xGizmo.updateScale=t,this.yGizmo.updateScale=t,this.zGizmo.updateScale=t)}get updateScale(){return this.xGizmo.updateScale}set snapDistance(t){this._snapDistance=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.snapDistance=t)}get snapDistance(){return this._snapDistance}set scaleRatio(t){this._scaleRatio=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.scaleRatio=t)}get scaleRatio(){return this._scaleRatio}addToAxisCache(t,n){this._gizmoAxisCache.set(t,n)}releaseDrag(){this.xGizmo.dragBehavior.releaseDrag(),this.yGizmo.dragBehavior.releaseDrag(),this.zGizmo.dragBehavior.releaseDrag(),this.xPlaneGizmo.dragBehavior.releaseDrag(),this.yPlaneGizmo.dragBehavior.releaseDrag(),this.zPlaneGizmo.dragBehavior.releaseDrag()}dispose(){const t=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const n of t)n&&n.dispose();for(const n of this._observables)this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(n);this.onDragStartObservable.clear(),this.onDragObservable.clear(),this.onDragEndObservable.clear(),super.dispose()}setCustomMesh(){Ml.Error("Custom meshes are not supported on this gizmo, please set the custom meshes on the gizmos contained within this one (gizmo.xGizmo, gizmo.yGizmo, gizmo.zGizmo,gizmo.xPlaneGizmo, gizmo.yPlaneGizmo, gizmo.zPlaneGizmo)")}}class Z2 extends La{get coloredMaterial(){return this._coloredMaterial}get hoverMaterial(){return this._hoverMaterial}get disableMaterial(){return this._disableMaterial}get attachedMesh(){return this._meshAttached}set attachedMesh(t){this._meshAttached=t,this._nodeAttached=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o.isEnabled?o.attachedMesh=t:o.attachedMesh=null}get attachedNode(){return this._nodeAttached}set attachedNode(t){this._meshAttached=null,this._nodeAttached=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o.isEnabled?o.attachedNode=t:o.attachedNode=null}set updateScale(t){this.xGizmo&&(this.xGizmo.updateScale=t,this.yGizmo.updateScale=t,this.zGizmo.updateScale=t)}get updateScale(){return this.xGizmo.updateScale}get isHovered(){return this.xGizmo.isHovered||this.yGizmo.isHovered||this.zGizmo.isHovered||this.uniformScaleGizmo.isHovered}get isDragging(){return this.xGizmo.dragBehavior.dragging||this.yGizmo.dragBehavior.dragging||this.zGizmo.dragBehavior.dragging||this.uniformScaleGizmo.dragBehavior.dragging}get additionalTransformNode(){return this._additionalTransformNode}set additionalTransformNode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o.additionalTransformNode=t}constructor(t=Ia.DefaultUtilityLayer,n=1,o,a){super(t),this._meshAttached=null,this._nodeAttached=null,this._incrementalSnap=!1,this._sensitivity=1,this._observables=[],this._gizmoAxisCache=new Map,this.onDragStartObservable=new Mn,this.onDragObservable=new Mn,this.onDragEndObservable=new Mn,this.uniformScaleGizmo=this._createUniformScaleMesh(),this.xGizmo=new Jl(new pe(1,0,0),kt.Red().scale(.5),t,this,n),this.yGizmo=new Jl(new pe(0,1,0),kt.Green().scale(.5),t,this,n),this.zGizmo=new Jl(new pe(0,0,1),kt.Blue().scale(.5),t,this,n),this.additionalTransformNode=a?.additionalTransformNode;const s=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const r of s)r.dragBehavior.onDragStartObservable.add(()=>{this.onDragStartObservable.notifyObservers({})}),r.dragBehavior.onDragObservable.add(()=>{this.onDragObservable.notifyObservers({})}),r.dragBehavior.onDragEndObservable.add(()=>{this.onDragEndObservable.notifyObservers({})});this.attachedMesh=null,this.attachedNode=null,o?o.addToAxisCache(this._gizmoAxisCache):La.GizmoAxisPointerObserver(t,this._gizmoAxisCache)}_createUniformScaleMesh(){this._coloredMaterial=new Qo("",this.gizmoLayer.utilityLayerScene),this._coloredMaterial.diffuseColor=kt.Gray(),this._hoverMaterial=new Qo("",this.gizmoLayer.utilityLayerScene),this._hoverMaterial.diffuseColor=kt.Yellow(),this._disableMaterial=new Qo("",this.gizmoLayer.utilityLayerScene),this._disableMaterial.diffuseColor=kt.Gray(),this._disableMaterial.alpha=.4;const t=new Jl(new pe(0,1,0),kt.Gray().scale(.5),this.gizmoLayer,this);t.updateGizmoRotationToMatchAttachedMesh=!1,t.uniformScaling=!0,this._uniformScalingMesh=Nh("uniform",{type:1},t.gizmoLayer.utilityLayerScene),this._uniformScalingMesh.scaling.scaleInPlace(.01),this._uniformScalingMesh.visibility=0,this._octahedron=Nh("",{type:1},t.gizmoLayer.utilityLayerScene),this._octahedron.scaling.scaleInPlace(.007),this._uniformScalingMesh.addChild(this._octahedron),t.setCustomMesh(this._uniformScalingMesh,!0);const n=this.gizmoLayer._getSharedGizmoLight();n.includedOnlyMeshes=n.includedOnlyMeshes.concat(this._octahedron);const o={gizmoMeshes:[this._octahedron,this._uniformScalingMesh],colliderMeshes:[this._octahedron,this._uniformScalingMesh],material:this._coloredMaterial,hoverMaterial:this._hoverMaterial,disableMaterial:this._disableMaterial,active:!1,dragBehavior:t.dragBehavior};return this.addToAxisCache(t._rootMesh,o),t}set updateGizmoRotationToMatchAttachedMesh(t){if(!t)Ml.Warn("Setting updateGizmoRotationToMatchAttachedMesh = false on scaling gizmo is not supported.");else{this._updateGizmoRotationToMatchAttachedMesh=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.updateGizmoRotationToMatchAttachedMesh=t)}}get updateGizmoRotationToMatchAttachedMesh(){return this._updateGizmoRotationToMatchAttachedMesh}set anchorPoint(t){this._anchorPoint=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.anchorPoint=t)}get anchorPoint(){return this._anchorPoint}get customRotationQuaternion(){return this._customRotationQuaternion}set customRotationQuaternion(t){this._customRotationQuaternion=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.customRotationQuaternion=t)}set coordinatesMode(t){t==0&&Ml.Warn("Setting coordinates Mode to world on scaling gizmo is not supported.");const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o.coordinatesMode=1}set snapDistance(t){this._snapDistance=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.snapDistance=t)}get snapDistance(){return this._snapDistance}set incrementalSnap(t){this._incrementalSnap=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.incrementalSnap=t)}get incrementalSnap(){return this._incrementalSnap}set scaleRatio(t){this._scaleRatio=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.scaleRatio=t)}get scaleRatio(){return this._scaleRatio}set sensitivity(t){this._sensitivity=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.sensitivity=t)}get sensitivity(){return this._sensitivity}addToAxisCache(t,n){this._gizmoAxisCache.set(t,n)}getAxisCache(t){return this._gizmoAxisCache.get(t)}releaseDrag(){this.xGizmo.dragBehavior.releaseDrag(),this.yGizmo.dragBehavior.releaseDrag(),this.zGizmo.dragBehavior.releaseDrag(),this.uniformScaleGizmo.dragBehavior.releaseDrag()}dispose(){const t=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const a of t)a&&a.dispose();for(const a of this._observables)this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(a);this.onDragStartObservable.clear(),this.onDragObservable.clear(),this.onDragEndObservable.clear();const n=[this._uniformScalingMesh,this._octahedron];for(const a of n)a&&a.dispose();const o=[this._coloredMaterial,this._hoverMaterial,this._disableMaterial];for(const a of o)a&&a.dispose()}}class J2{get keepDepthUtilityLayer(){return this._defaultKeepDepthUtilityLayer}get utilityLayer(){return this._defaultUtilityLayer}get isHovered(){let t=!1;for(const n in this.gizmos){const o=this.gizmos[n];if(o&&o.isHovered){t=!0;break}}return t}get isDragging(){let t=!1;const n=[this.gizmos.positionGizmo,this.gizmos.rotationGizmo,this.gizmos.scaleGizmo,this.gizmos.boundingBoxGizmo];for(const o of n)o&&o.isDragging&&(t=!0);return t}set scaleRatio(t){this._scaleRatio=t;const n=[this.gizmos.positionGizmo,this.gizmos.rotationGizmo,this.gizmos.scaleGizmo];for(const o of n)o&&(o.scaleRatio=t)}get scaleRatio(){return this._scaleRatio}set coordinatesMode(t){this._coordinatesMode=t;const n=[this.gizmos.positionGizmo,this.gizmos.rotationGizmo,this.gizmos.scaleGizmo];for(const o of n)o&&(o.coordinatesMode=t)}get coordinatesMode(){return this._coordinatesMode}get attachedMesh(){return this._attachedMesh}get attachedNode(){return this._attachedNode}get additionalTransformNode(){return this._additionalTransformNode}constructor(t,n=1,o=Ia.DefaultUtilityLayer,a=Ia.DefaultKeepDepthUtilityLayer){this._scene=t,this.clearGizmoOnEmptyPointerEvent=!1,this.enableAutoPicking=!0,this.onAttachedToMeshObservable=new Mn,this.onAttachedToNodeObservable=new Mn,this._gizmosEnabled={positionGizmo:!1,rotationGizmo:!1,scaleGizmo:!1,boundingBoxGizmo:!1},this._pointerObservers=[],this._attachedMesh=null,this._attachedNode=null,this._boundingBoxColor=kt.FromHexString("#0984e3"),this._thickness=1,this._scaleRatio=1,this._coordinatesMode=1,this._gizmoAxisCache=new Map,this.boundingBoxDragBehavior=new X2,this.attachableMeshes=null,this.attachableNodes=null,this.usePointerToAttachGizmos=!0,this._defaultUtilityLayer=o,this._defaultKeepDepthUtilityLayer=a,this._defaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil=!1,this._thickness=n,this.gizmos={positionGizmo:null,rotationGizmo:null,scaleGizmo:null,boundingBoxGizmo:null};const s=this._attachToMeshPointerObserver(t),r=La.GizmoAxisPointerObserver(this._defaultUtilityLayer,this._gizmoAxisCache);this._pointerObservers=[s,r]}_attachToMeshPointerObserver(t){return t.onPointerObservable.add(o=>{if(this.usePointerToAttachGizmos&&o.type==yl.POINTERDOWN)if(o.pickInfo&&o.pickInfo.pickedMesh){if(this.enableAutoPicking){let a=o.pickInfo.pickedMesh;if(this.attachableMeshes==null)for(;a&&a.parent!=null;)a=a.parent;else{let s=!1;for(const r of this.attachableMeshes)a&&(a==r||a.isDescendantOf(r))&&(a=r,s=!0);s||(a=null)}a instanceof m2?this._attachedMesh!=a&&this.attachToMesh(a):this.clearGizmoOnEmptyPointerEvent&&this.attachToMesh(null)}}else this.clearGizmoOnEmptyPointerEvent&&this.attachToMesh(null)})}attachToMesh(t){this._attachedMesh&&this._attachedMesh.removeBehavior(this.boundingBoxDragBehavior),this._attachedNode&&this._attachedNode.removeBehavior(this.boundingBoxDragBehavior),this._attachedMesh=t,this._attachedNode=null;for(const n in this.gizmos){const o=this.gizmos[n];o&&this._gizmosEnabled[n]&&(o.attachedMesh=t)}this.boundingBoxGizmoEnabled&&this._attachedMesh&&this._attachedMesh.addBehavior(this.boundingBoxDragBehavior),this.onAttachedToMeshObservable.notifyObservers(t)}attachToNode(t){this._attachedMesh&&this._attachedMesh.removeBehavior(this.boundingBoxDragBehavior),this._attachedNode&&this._attachedNode.removeBehavior(this.boundingBoxDragBehavior),this._attachedMesh=null,this._attachedNode=t;for(const n in this.gizmos){const o=this.gizmos[n];o&&this._gizmosEnabled[n]&&(o.attachedNode=t)}this.boundingBoxGizmoEnabled&&this._attachedNode&&this._attachedNode.addBehavior(this.boundingBoxDragBehavior),this.onAttachedToNodeObservable.notifyObservers(t)}set positionGizmoEnabled(t){t?(this.gizmos.positionGizmo||(this.gizmos.positionGizmo=new Q2(this._defaultUtilityLayer,this._thickness,this)),this._attachedNode?this.gizmos.positionGizmo.attachedNode=this._attachedNode:this.gizmos.positionGizmo.attachedMesh=this._attachedMesh):this.gizmos.positionGizmo&&(this.gizmos.positionGizmo.attachedNode=null),this._gizmosEnabled.positionGizmo=t,this._setAdditionalTransformNode()}get positionGizmoEnabled(){return this._gizmosEnabled.positionGizmo}set rotationGizmoEnabled(t){t?(this.gizmos.rotationGizmo||(this.gizmos.rotationGizmo=new Y2(this._defaultUtilityLayer,32,!1,this._thickness,this)),this._attachedNode?this.gizmos.rotationGizmo.attachedNode=this._attachedNode:this.gizmos.rotationGizmo.attachedMesh=this._attachedMesh):this.gizmos.rotationGizmo&&(this.gizmos.rotationGizmo.attachedNode=null),this._gizmosEnabled.rotationGizmo=t,this._setAdditionalTransformNode()}get rotationGizmoEnabled(){return this._gizmosEnabled.rotationGizmo}set scaleGizmoEnabled(t){t?(this.gizmos.scaleGizmo=this.gizmos.scaleGizmo||new Z2(this._defaultUtilityLayer,this._thickness,this),this._attachedNode?this.gizmos.scaleGizmo.attachedNode=this._attachedNode:this.gizmos.scaleGizmo.attachedMesh=this._attachedMesh):this.gizmos.scaleGizmo&&(this.gizmos.scaleGizmo.attachedNode=null),this._gizmosEnabled.scaleGizmo=t,this._setAdditionalTransformNode()}get scaleGizmoEnabled(){return this._gizmosEnabled.scaleGizmo}set boundingBoxGizmoEnabled(t){t?(this.gizmos.boundingBoxGizmo=this.gizmos.boundingBoxGizmo||new v2(this._boundingBoxColor,this._defaultKeepDepthUtilityLayer),this._attachedMesh?this.gizmos.boundingBoxGizmo.attachedMesh=this._attachedMesh:this.gizmos.boundingBoxGizmo.attachedNode=this._attachedNode,this._attachedMesh?(this._attachedMesh.removeBehavior(this.boundingBoxDragBehavior),this._attachedMesh.addBehavior(this.boundingBoxDragBehavior)):this._attachedNode&&(this._attachedNode.removeBehavior(this.boundingBoxDragBehavior),this._attachedNode.addBehavior(this.boundingBoxDragBehavior))):this.gizmos.boundingBoxGizmo&&(this._attachedMesh?this._attachedMesh.removeBehavior(this.boundingBoxDragBehavior):this._attachedNode&&this._attachedNode.removeBehavior(this.boundingBoxDragBehavior),this.gizmos.boundingBoxGizmo.attachedNode=null),this._gizmosEnabled.boundingBoxGizmo=t,this._setAdditionalTransformNode()}get boundingBoxGizmoEnabled(){return this._gizmosEnabled.boundingBoxGizmo}set additionalTransformNode(t){this._additionalTransformNode=t,this._setAdditionalTransformNode()}_setAdditionalTransformNode(){for(const t in this.gizmos){const n=this.gizmos[t];n&&this._gizmosEnabled[t]&&(n.additionalTransformNode=this._additionalTransformNode)}}addToAxisCache(t){t.size>0&&t.forEach((n,o)=>{this._gizmoAxisCache.set(o,n)})}releaseDrag(){const t=[this.gizmos.positionGizmo,this.gizmos.rotationGizmo,this.gizmos.scaleGizmo,this.gizmos.boundingBoxGizmo];for(const n of t)n?.releaseDrag()}dispose(){for(const t of this._pointerObservers)this._scene.onPointerObservable.remove(t);for(const t in this.gizmos){const n=this.gizmos[t];n&&n.dispose()}this._defaultKeepDepthUtilityLayer!==Ia._DefaultKeepDepthUtilityLayer&&this._defaultKeepDepthUtilityLayer?.dispose(),this._defaultUtilityLayer!==Ia._DefaultUtilityLayer&&this._defaultUtilityLayer?.dispose(),this.boundingBoxDragBehavior.detach(),this.onAttachedToMeshObservable.clear()}}class ey{get gpuFrameTimeCounter(){return this.engine.getGPUFrameTimeCounter()}get captureGPUFrameTime(){return this._captureGPUFrameTime}set captureGPUFrameTime(t){t!==this._captureGPUFrameTime&&(this._captureGPUFrameTime=t,this.engine.captureGPUFrameTime(t))}get shaderCompilationTimeCounter(){return this._shaderCompilationTime}get captureShaderCompilationTime(){return this._captureShaderCompilationTime}set captureShaderCompilationTime(t){t!==this._captureShaderCompilationTime&&(this._captureShaderCompilationTime=t,t?(this._onBeforeShaderCompilationObserver=this.engine.onBeforeShaderCompilationObservable.add(()=>{this._shaderCompilationTime.fetchNewFrame(),this._shaderCompilationTime.beginMonitoring()}),this._onAfterShaderCompilationObserver=this.engine.onAfterShaderCompilationObservable.add(()=>{this._shaderCompilationTime.endMonitoring()})):(this.engine.onBeforeShaderCompilationObservable.remove(this._onBeforeShaderCompilationObserver),this._onBeforeShaderCompilationObserver=null,this.engine.onAfterShaderCompilationObservable.remove(this._onAfterShaderCompilationObserver),this._onAfterShaderCompilationObserver=null))}constructor(t){this.engine=t,this._captureGPUFrameTime=!1,this._captureShaderCompilationTime=!1,this._shaderCompilationTime=new Vo,this._onBeginFrameObserver=null,this._onEndFrameObserver=null,this._onBeforeShaderCompilationObserver=null,this._onAfterShaderCompilationObserver=null}dispose(){this.engine.onBeginFrameObservable.remove(this._onBeginFrameObserver),this._onBeginFrameObserver=null,this.engine.onEndFrameObservable.remove(this._onEndFrameObserver),this._onEndFrameObserver=null,this.engine.onBeforeShaderCompilationObservable.remove(this._onBeforeShaderCompilationObserver),this._onBeforeShaderCompilationObserver=null,this.engine.onAfterShaderCompilationObservable.remove(this._onAfterShaderCompilationObserver),this._onAfterShaderCompilationObserver=null,this.engine=null}}class ty{get activeMeshesEvaluationTimeCounter(){return this._activeMeshesEvaluationTime}get captureActiveMeshesEvaluationTime(){return this._captureActiveMeshesEvaluationTime}set captureActiveMeshesEvaluationTime(t){t!==this._captureActiveMeshesEvaluationTime&&(this._captureActiveMeshesEvaluationTime=t,t?(this._onBeforeActiveMeshesEvaluationObserver=this.scene.onBeforeActiveMeshesEvaluationObservable.add(()=>{On.StartPerformanceCounter("Active meshes evaluation"),this._activeMeshesEvaluationTime.beginMonitoring()}),this._onAfterActiveMeshesEvaluationObserver=this.scene.onAfterActiveMeshesEvaluationObservable.add(()=>{On.EndPerformanceCounter("Active meshes evaluation"),this._activeMeshesEvaluationTime.endMonitoring(!1)})):(this.scene.onBeforeActiveMeshesEvaluationObservable.remove(this._onBeforeActiveMeshesEvaluationObserver),this._onBeforeActiveMeshesEvaluationObserver=null,this.scene.onAfterActiveMeshesEvaluationObservable.remove(this._onAfterActiveMeshesEvaluationObserver),this._onAfterActiveMeshesEvaluationObserver=null))}get renderTargetsRenderTimeCounter(){return this._renderTargetsRenderTime}get captureRenderTargetsRenderTime(){return this._captureRenderTargetsRenderTime}set captureRenderTargetsRenderTime(t){t!==this._captureRenderTargetsRenderTime&&(this._captureRenderTargetsRenderTime=t,t?(this._onBeforeRenderTargetsRenderObserver=this.scene.onBeforeRenderTargetsRenderObservable.add(()=>{On.StartPerformanceCounter("Render targets rendering"),this._renderTargetsRenderTime.beginMonitoring()}),this._onAfterRenderTargetsRenderObserver=this.scene.onAfterRenderTargetsRenderObservable.add(()=>{On.EndPerformanceCounter("Render targets rendering"),this._renderTargetsRenderTime.endMonitoring(!1)})):(this.scene.onBeforeRenderTargetsRenderObservable.remove(this._onBeforeRenderTargetsRenderObserver),this._onBeforeRenderTargetsRenderObserver=null,this.scene.onAfterRenderTargetsRenderObservable.remove(this._onAfterRenderTargetsRenderObserver),this._onAfterRenderTargetsRenderObserver=null))}get particlesRenderTimeCounter(){return this._particlesRenderTime}get captureParticlesRenderTime(){return this._captureParticlesRenderTime}set captureParticlesRenderTime(t){t!==this._captureParticlesRenderTime&&(this._captureParticlesRenderTime=t,t?(this._onBeforeParticlesRenderingObserver=this.scene.onBeforeParticlesRenderingObservable.add(()=>{On.StartPerformanceCounter("Particles"),this._particlesRenderTime.beginMonitoring()}),this._onAfterParticlesRenderingObserver=this.scene.onAfterParticlesRenderingObservable.add(()=>{On.EndPerformanceCounter("Particles"),this._particlesRenderTime.endMonitoring(!1)})):(this.scene.onBeforeParticlesRenderingObservable.remove(this._onBeforeParticlesRenderingObserver),this._onBeforeParticlesRenderingObserver=null,this.scene.onAfterParticlesRenderingObservable.remove(this._onAfterParticlesRenderingObserver),this._onAfterParticlesRenderingObserver=null))}get spritesRenderTimeCounter(){return this._spritesRenderTime}get captureSpritesRenderTime(){return this._captureSpritesRenderTime}set captureSpritesRenderTime(t){t!==this._captureSpritesRenderTime&&(this._captureSpritesRenderTime=t,this.scene.spriteManagers&&(t?(this._onBeforeSpritesRenderingObserver=this.scene.onBeforeSpritesRenderingObservable.add(()=>{On.StartPerformanceCounter("Sprites"),this._spritesRenderTime.beginMonitoring()}),this._onAfterSpritesRenderingObserver=this.scene.onAfterSpritesRenderingObservable.add(()=>{On.EndPerformanceCounter("Sprites"),this._spritesRenderTime.endMonitoring(!1)})):(this.scene.onBeforeSpritesRenderingObservable.remove(this._onBeforeSpritesRenderingObserver),this._onBeforeSpritesRenderingObserver=null,this.scene.onAfterSpritesRenderingObservable.remove(this._onAfterSpritesRenderingObserver),this._onAfterSpritesRenderingObserver=null)))}get physicsTimeCounter(){return this._physicsTime}get capturePhysicsTime(){return this._capturePhysicsTime}set capturePhysicsTime(t){t!==this._capturePhysicsTime&&this.scene.onBeforePhysicsObservable&&(this._capturePhysicsTime=t,t?(this._onBeforePhysicsObserver=this.scene.onBeforePhysicsObservable.add(()=>{On.StartPerformanceCounter("Physics"),this._physicsTime.beginMonitoring()}),this._onAfterPhysicsObserver=this.scene.onAfterPhysicsObservable.add(()=>{On.EndPerformanceCounter("Physics"),this._physicsTime.endMonitoring()})):(this.scene.onBeforePhysicsObservable.remove(this._onBeforePhysicsObserver),this._onBeforePhysicsObserver=null,this.scene.onAfterPhysicsObservable.remove(this._onAfterPhysicsObserver),this._onAfterPhysicsObserver=null))}get animationsTimeCounter(){return this._animationsTime}get captureAnimationsTime(){return this._captureAnimationsTime}set captureAnimationsTime(t){t!==this._captureAnimationsTime&&(this._captureAnimationsTime=t,t?this._onAfterAnimationsObserver=this.scene.onAfterAnimationsObservable.add(()=>{this._animationsTime.endMonitoring()}):(this.scene.onAfterAnimationsObservable.remove(this._onAfterAnimationsObserver),this._onAfterAnimationsObserver=null))}get frameTimeCounter(){return this._frameTime}get captureFrameTime(){return this._captureFrameTime}set captureFrameTime(t){this._captureFrameTime=t}get interFrameTimeCounter(){return this._interFrameTime}get captureInterFrameTime(){return this._captureInterFrameTime}set captureInterFrameTime(t){this._captureInterFrameTime=t}get renderTimeCounter(){return this._renderTime}get captureRenderTime(){return this._captureRenderTime}set captureRenderTime(t){t!==this._captureRenderTime&&(this._captureRenderTime=t,t?(this._onBeforeDrawPhaseObserver=this.scene.onBeforeDrawPhaseObservable.add(()=>{this._renderTime.beginMonitoring(),On.StartPerformanceCounter("Main render")}),this._onAfterDrawPhaseObserver=this.scene.onAfterDrawPhaseObservable.add(()=>{this._renderTime.endMonitoring(!1),On.EndPerformanceCounter("Main render")})):(this.scene.onBeforeDrawPhaseObservable.remove(this._onBeforeDrawPhaseObserver),this._onBeforeDrawPhaseObserver=null,this.scene.onAfterDrawPhaseObservable.remove(this._onAfterDrawPhaseObserver),this._onAfterDrawPhaseObserver=null))}get cameraRenderTimeCounter(){return this._cameraRenderTime}get captureCameraRenderTime(){return this._captureCameraRenderTime}set captureCameraRenderTime(t){t!==this._captureCameraRenderTime&&(this._captureCameraRenderTime=t,t?(this._onBeforeCameraRenderObserver=this.scene.onBeforeCameraRenderObservable.add(n=>{this._cameraRenderTime.beginMonitoring(),On.StartPerformanceCounter(`Rendering camera ${n.name}`)}),this._onAfterCameraRenderObserver=this.scene.onAfterCameraRenderObservable.add(n=>{this._cameraRenderTime.endMonitoring(!1),On.EndPerformanceCounter(`Rendering camera ${n.name}`)})):(this.scene.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver),this._onBeforeCameraRenderObserver=null,this.scene.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver),this._onAfterCameraRenderObserver=null))}get drawCallsCounter(){return this.scene.getEngine()._drawCalls}constructor(t){this.scene=t,this._captureActiveMeshesEvaluationTime=!1,this._activeMeshesEvaluationTime=new Vo,this._captureRenderTargetsRenderTime=!1,this._renderTargetsRenderTime=new Vo,this._captureFrameTime=!1,this._frameTime=new Vo,this._captureRenderTime=!1,this._renderTime=new Vo,this._captureInterFrameTime=!1,this._interFrameTime=new Vo,this._captureParticlesRenderTime=!1,this._particlesRenderTime=new Vo,this._captureSpritesRenderTime=!1,this._spritesRenderTime=new Vo,this._capturePhysicsTime=!1,this._physicsTime=new Vo,this._captureAnimationsTime=!1,this._animationsTime=new Vo,this._captureCameraRenderTime=!1,this._cameraRenderTime=new Vo,this._onBeforeActiveMeshesEvaluationObserver=null,this._onAfterActiveMeshesEvaluationObserver=null,this._onBeforeRenderTargetsRenderObserver=null,this._onAfterRenderTargetsRenderObserver=null,this._onAfterRenderObserver=null,this._onBeforeDrawPhaseObserver=null,this._onAfterDrawPhaseObserver=null,this._onBeforeAnimationsObserver=null,this._onBeforeParticlesRenderingObserver=null,this._onAfterParticlesRenderingObserver=null,this._onBeforeSpritesRenderingObserver=null,this._onAfterSpritesRenderingObserver=null,this._onBeforePhysicsObserver=null,this._onAfterPhysicsObserver=null,this._onAfterAnimationsObserver=null,this._onBeforeCameraRenderObserver=null,this._onAfterCameraRenderObserver=null,this._onBeforeAnimationsObserver=t.onBeforeAnimationsObservable.add(()=>{this._captureActiveMeshesEvaluationTime&&this._activeMeshesEvaluationTime.fetchNewFrame(),this._captureRenderTargetsRenderTime&&this._renderTargetsRenderTime.fetchNewFrame(),this._captureFrameTime&&(On.StartPerformanceCounter("Scene rendering"),this._frameTime.beginMonitoring()),this._captureInterFrameTime&&this._interFrameTime.endMonitoring(),this._captureParticlesRenderTime&&this._particlesRenderTime.fetchNewFrame(),this._captureSpritesRenderTime&&this._spritesRenderTime.fetchNewFrame(),this._captureAnimationsTime&&this._animationsTime.beginMonitoring(),this._captureRenderTime&&this._renderTime.fetchNewFrame(),this._captureCameraRenderTime&&this._cameraRenderTime.fetchNewFrame(),this.scene.getEngine()._drawCalls.fetchNewFrame()}),this._onAfterRenderObserver=t.onAfterRenderObservable.add(()=>{this._captureFrameTime&&(On.EndPerformanceCounter("Scene rendering"),this._frameTime.endMonitoring()),this._captureRenderTime&&this._renderTime.endMonitoring(!1),this._captureInterFrameTime&&this._interFrameTime.beginMonitoring(),this._captureActiveMeshesEvaluationTime&&this._activeMeshesEvaluationTime.endFrame(),this._captureRenderTargetsRenderTime&&this._renderTargetsRenderTime.endFrame(),this._captureParticlesRenderTime&&this._particlesRenderTime.endFrame(),this._captureSpritesRenderTime&&this._spritesRenderTime.endFrame(),this._captureRenderTime&&this._renderTime.endFrame(),this._captureCameraRenderTime&&this._cameraRenderTime.endFrame()})}dispose(){this.scene.onAfterRenderObservable.remove(this._onAfterRenderObserver),this._onAfterRenderObserver=null,this.scene.onBeforeActiveMeshesEvaluationObservable.remove(this._onBeforeActiveMeshesEvaluationObserver),this._onBeforeActiveMeshesEvaluationObserver=null,this.scene.onAfterActiveMeshesEvaluationObservable.remove(this._onAfterActiveMeshesEvaluationObserver),this._onAfterActiveMeshesEvaluationObserver=null,this.scene.onBeforeRenderTargetsRenderObservable.remove(this._onBeforeRenderTargetsRenderObserver),this._onBeforeRenderTargetsRenderObserver=null,this.scene.onAfterRenderTargetsRenderObservable.remove(this._onAfterRenderTargetsRenderObserver),this._onAfterRenderTargetsRenderObserver=null,this.scene.onBeforeAnimationsObservable.remove(this._onBeforeAnimationsObserver),this._onBeforeAnimationsObserver=null,this.scene.onBeforeParticlesRenderingObservable.remove(this._onBeforeParticlesRenderingObserver),this._onBeforeParticlesRenderingObserver=null,this.scene.onAfterParticlesRenderingObservable.remove(this._onAfterParticlesRenderingObserver),this._onAfterParticlesRenderingObserver=null,this._onBeforeSpritesRenderingObserver&&(this.scene.onBeforeSpritesRenderingObservable.remove(this._onBeforeSpritesRenderingObserver),this._onBeforeSpritesRenderingObserver=null),this._onAfterSpritesRenderingObserver&&(this.scene.onAfterSpritesRenderingObservable.remove(this._onAfterSpritesRenderingObserver),this._onAfterSpritesRenderingObserver=null),this.scene.onBeforeDrawPhaseObservable.remove(this._onBeforeDrawPhaseObserver),this._onBeforeDrawPhaseObserver=null,this.scene.onAfterDrawPhaseObservable.remove(this._onAfterDrawPhaseObserver),this._onAfterDrawPhaseObserver=null,this._onBeforePhysicsObserver&&(this.scene.onBeforePhysicsObservable.remove(this._onBeforePhysicsObserver),this._onBeforePhysicsObserver=null),this._onAfterPhysicsObserver&&(this.scene.onAfterPhysicsObservable.remove(this._onAfterPhysicsObserver),this._onAfterPhysicsObserver=null),this.scene.onAfterAnimationsObservable.remove(this._onAfterAnimationsObserver),this._onAfterAnimationsObserver=null,this.scene.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver),this._onBeforeCameraRenderObserver=null,this.scene.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver),this._onAfterCameraRenderObserver=null,this.scene=null}}const ny={true:"inset",item:"item-inset","item-thumbnail":"item-thumbnail-inset"},ef={xs:2,sm:4,md:8,lg:16,xl:24},Ga=Pt({name:"QSeparator",props:{...oo,spaced:[Boolean,String],inset:[Boolean,String],vertical:Boolean,color:String,size:String},setup(e){const t=wt(),n=ao(e,t.proxy.$q),o=I(()=>e.vertical===!0?"vertical":"horizontal"),a=I(()=>` q-separator--${o.value}`),s=I(()=>e.inset!==!1?`${a.value}-${ny[e.inset]}`:""),r=I(()=>`q-separator${a.value}${s.value}`+(e.color!==void 0?` bg-${e.color}`:"")+(n.value===!0?" q-separator--dark":"")),i=I(()=>{const l={};if(e.size!==void 0&&(l[e.vertical===!0?"width":"height"]=e.size),e.spaced!==!1){const u=e.spaced===!0?`${ef.md}px`:e.spaced in ef?`${ef[e.spaced]}px`:e.spaced,c=e.vertical===!0?["Left","Right"]:["Top","Bottom"];l[`margin${c[0]}`]=l[`margin${c[1]}`]=u}return l});return()=>oe("hr",{class:r.value,style:i.value,"aria-orientation":o.value})}});function Al(){if(window.getSelection!==void 0){const e=window.getSelection();e.empty!==void 0?e.empty():e.removeAllRanges!==void 0&&(e.removeAllRanges(),j1.is.mobile!==!0&&e.addRange(document.createRange()))}else document.selection!==void 0&&document.selection.empty()}const av={target:{type:[Boolean,String,Element],default:!0},noParentEvent:Boolean},oy={...av,contextMenu:Boolean};function sv({showing:e,avoidEmit:t,configureAnchorEl:n}){const{props:o,proxy:a,emit:s}=wt(),r=ae(null);let i=null;function l(f){return r.value===null?!1:f===void 0||f.touches===void 0||f.touches.length<=1}const u={};n===void 0&&(Object.assign(u,{hide(f){a.hide(f)},toggle(f){a.toggle(f),f.qAnchorHandled=!0},toggleKey(f){Vl(f,13)===!0&&u.toggle(f)},contextClick(f){a.hide(f),To(f),Kt(()=>{a.show(f),f.qAnchorHandled=!0})},prevent:To,mobileTouch(f){if(u.mobileCleanup(f),l(f)!==!0)return;a.hide(f),r.value.classList.add("non-selectable");const p=f.target;Mo(u,"anchor",[[p,"touchmove","mobileCleanup","passive"],[p,"touchend","mobileCleanup","passive"],[p,"touchcancel","mobileCleanup","passive"],[r.value,"contextmenu","prevent","notPassive"]]),i=setTimeout(()=>{i=null,a.show(f),f.qAnchorHandled=!0},300)},mobileCleanup(f){r.value.classList.remove("non-selectable"),i!==null&&(clearTimeout(i),i=null),e.value===!0&&f!==void 0&&Al()}}),n=function(f=o.contextMenu){if(o.noParentEvent===!0||r.value===null)return;let p;f===!0?a.$q.platform.is.mobile===!0?p=[[r.value,"touchstart","mobileTouch","passive"]]:p=[[r.value,"mousedown","hide","passive"],[r.value,"contextmenu","contextClick","notPassive"]]:p=[[r.value,"click","toggle","passive"],[r.value,"keyup","toggleKey","passive"]],Mo(u,"anchor",p)});function c(){Ba(u,"anchor")}function d(f){for(r.value=f;r.value.classList.contains("q-anchor--skip");)r.value=r.value.parentNode;n()}function h(){if(o.target===!1||o.target===""||a.$el.parentNode===null)r.value=null;else if(o.target===!0)d(a.$el.parentNode);else{let f=o.target;if(typeof o.target=="string")try{f=document.querySelector(o.target)}catch{f=void 0}f!=null?(r.value=f.$el||f,n()):(r.value=null,console.error(`Anchor: target "${o.target}" not found`))}}return Ce(()=>o.contextMenu,f=>{r.value!==null&&(c(),n(f))}),Ce(()=>o.target,()=>{r.value!==null&&c(),h()}),Ce(()=>o.noParentEvent,f=>{r.value!==null&&(f===!0?c():n())}),no(()=>{h(),t!==!0&&o.modelValue===!0&&r.value===null&&s("update:modelValue",!1)}),It(()=>{i!==null&&clearTimeout(i),c()}),{anchorEl:r,canShow:l,anchorEvents:u}}function rv(e,t){const n=ae(null);let o;function a(i,l){const u=`${l!==void 0?"add":"remove"}EventListener`,c=l!==void 0?l:o;i!==window&&i[u]("scroll",c,ha.passive),window[u]("scroll",c,ha.passive),o=l}function s(){n.value!==null&&(a(n.value),n.value=null)}const r=Ce(()=>e.noParentEvent,()=>{n.value!==null&&(s(),t())});return It(r),{localScrollTarget:n,unconfigureScrollTarget:s,changeScrollEvent:a}}const B0={modelValue:{type:Boolean,default:null},"onUpdate:modelValue":[Function,Array]},N0=["beforeShow","show","beforeHide","hide"];function F0({showing:e,canShow:t,hideOnRouteChange:n,handleShow:o,handleHide:a,processOnMount:s}){const r=wt(),{props:i,emit:l,proxy:u}=r;let c;function d(x){e.value===!0?p(x):h(x)}function h(x){if(i.disable===!0||x?.qAnchorHandled===!0||t!==void 0&&t(x)!==!0)return;const _=i["onUpdate:modelValue"]!==void 0;_===!0&&(l("update:modelValue",!0),c=x,Kt(()=>{c===x&&(c=void 0)})),(i.modelValue===null||_===!1)&&f(x)}function f(x){e.value!==!0&&(e.value=!0,l("beforeShow",x),o!==void 0?o(x):l("show",x))}function p(x){if(i.disable===!0)return;const _=i["onUpdate:modelValue"]!==void 0;_===!0&&(l("update:modelValue",!1),c=x,Kt(()=>{c===x&&(c=void 0)})),(i.modelValue===null||_===!1)&&v(x)}function v(x){e.value!==!1&&(e.value=!1,l("beforeHide",x),a!==void 0?a(x):l("hide",x))}function m(x){i.disable===!0&&x===!0?i["onUpdate:modelValue"]!==void 0&&l("update:modelValue",!1):x===!0!==e.value&&(x===!0?f:v)(c)}Ce(()=>i.modelValue,m),n!==void 0&&W1(r)===!0&&Ce(()=>u.$route.fullPath,()=>{n.value===!0&&e.value===!0&&p()}),no(()=>{m(i.modelValue)});const g={show:h,hide:p,toggle:d};return Object.assign(u,g),g}let Xs=[],Ol=[];function iv(e){Ol=Ol.filter(t=>t!==e)}function ay(e){iv(e),Ol.push(e)}function Lh(e){iv(e),Ol.length===0&&Xs.length!==0&&(Xs[Xs.length-1](),Xs=[])}function Gl(e){Ol.length===0?e():Xs.push(e)}function sy(e){Xs=Xs.filter(t=>t!==e)}const ti=[];function ry(e){return ti.find(t=>t.contentEl!==null&&t.contentEl.contains(e))}function lv(e,t){do{if(e.$options.name==="QMenu"){if(e.hide(t),e.$props.separateClosePopup===!0)return Oc(e)}else if(e.__qPortal===!0){const n=Oc(e);return n?.$options.name==="QPopupProxy"?(e.hide(t),n):e}e=Oc(e)}while(e!=null)}function iy(e,t,n){for(;n!==0&&e!==void 0&&e!==null;){if(e.__qPortal===!0){if(n--,e.$options.name==="QMenu"){e=lv(e,t);continue}e.hide(t)}e=Oc(e)}}const ly=Pt({name:"QPortal",setup(e,{slots:t}){return()=>t.default()}});function cy(e){for(e=e.parent;e!=null;){if(e.type.name==="QGlobalDialog")return!0;if(e.type.name==="QDialog"||e.type.name==="QMenu")return!1;e=e.parent}return!1}function V0(e,t,n,o){const a=ae(!1),s=ae(!1);let r=null;const i={},l=o==="dialog"&&cy(e);function u(d){if(d===!0){Lh(i),s.value=!0;return}s.value=!1,a.value===!1&&(l===!1&&r===null&&(r=H1(!1,o)),a.value=!0,ti.push(e.proxy),ay(i))}function c(d){if(s.value=!1,d!==!0)return;Lh(i),a.value=!1;const h=ti.indexOf(e.proxy);h!==-1&&ti.splice(h,1),r!==null&&(K1(r),r=null)}return Gm(()=>{c(!0)}),e.proxy.__qPortal=!0,yu(e.proxy,"contentEl",()=>t.value),{showPortal:u,hidePortal:c,portalIsActive:a,portalIsAccessible:s,renderPortal:()=>l===!0?n():a.value===!0?[oe(zl,{to:r},oe(ly,n))]:void 0}}const Sl={transitionShow:{type:String,default:"fade"},transitionHide:{type:String,default:"fade"},transitionDuration:{type:[String,Number],default:300}};function L0(e,t=()=>{},n=()=>{}){return{transitionProps:I(()=>{const o=`q-transition--${e.transitionShow||t()}`,a=`q-transition--${e.transitionHide||n()}`;return{appear:!0,enterFromClass:`${o}-enter-from`,enterActiveClass:`${o}-enter-active`,enterToClass:`${o}-enter-to`,leaveFromClass:`${a}-leave-from`,leaveActiveClass:`${a}-leave-active`,leaveToClass:`${a}-leave-to`}}),transitionStyle:I(()=>`--q-transition-duration: ${e.transitionDuration}ms`)}}function ni(){let e;const t=wt();function n(){e=void 0}return pr(n),It(n),{removeTick:n,registerTick(o){e=o,Kt(()=>{e===o&&(T0(t)===!1&&e(),e=void 0)})}}}function di(){let e=null;const t=wt();function n(){e!==null&&(clearTimeout(e),e=null)}return pr(n),It(n),{removeTimeout:n,registerTimeout(o,a){n(),T0(t)===!1&&(e=setTimeout(()=>{e=null,o()},a))}}}const Zs=[];let fi;function uy(e){fi=e.keyCode===27}function dy(){fi===!0&&(fi=!1)}function fy(e){fi===!0&&(fi=!1,Vl(e,27)===!0&&Zs[Zs.length-1](e))}function cv(e){window[e]("keydown",uy),window[e]("blur",dy),window[e]("keyup",fy),fi=!1}function uv(e){qn.is.desktop===!0&&(Zs.push(e),Zs.length===1&&cv("addEventListener"))}function Wc(e){const t=Zs.indexOf(e);t!==-1&&(Zs.splice(t,1),Zs.length===0&&cv("removeEventListener"))}const Js=[];function dv(e){Js[Js.length-1](e)}function G0(e){qn.is.desktop===!0&&(Js.push(e),Js.length===1&&document.body.addEventListener("focusin",dv))}function Hc(e){const t=Js.indexOf(e);t!==-1&&(Js.splice(t,1),Js.length===0&&document.body.removeEventListener("focusin",dv))}const{notPassiveCapture:Kc}=ha,er=[];function Xc(e){const t=e.target;if(t===void 0||t.nodeType===8||t.classList.contains("no-pointer-events")===!0)return;let n=ti.length-1;for(;n>=0;){const o=ti[n].$;if(o.type.name==="QTooltip"){n--;continue}if(o.type.name!=="QDialog")break;if(o.props.seamless!==!0)return;n--}for(let o=er.length-1;o>=0;o--){const a=er[o];if((a.anchorEl.value===null||a.anchorEl.value.contains(t)===!1)&&(t===document.body||a.innerRef.value!==null&&a.innerRef.value.contains(t)===!1))e.qClickOutside=!0,a.onClickOutside(e);else return}}function fv(e){er.push(e),er.length===1&&(document.addEventListener("mousedown",Xc,Kc),document.addEventListener("touchstart",Xc,Kc))}function Yc(e){const t=er.findIndex(n=>n===e);t!==-1&&(er.splice(t,1),er.length===0&&(document.removeEventListener("mousedown",Xc,Kc),document.removeEventListener("touchstart",Xc,Kc)))}let Gh,Uh;function Qc(e){const t=e.split(" ");return t.length!==2?!1:["top","center","bottom"].includes(t[0])!==!0?(console.error("Anchor/Self position must start with one of top/center/bottom"),!1):["left","middle","right","start","end"].includes(t[1])!==!0?(console.error("Anchor/Self position must end with one of left/middle/right/start/end"),!1):!0}function hv(e){return e?!(e.length!==2||typeof e[0]!="number"||typeof e[1]!="number"):!0}const a0={"start#ltr":"left","start#rtl":"right","end#ltr":"right","end#rtl":"left"};["left","middle","right"].forEach(e=>{a0[`${e}#ltr`]=e,a0[`${e}#rtl`]=e});function Zc(e,t){const n=e.split(" ");return{vertical:n[0],horizontal:a0[`${n[1]}#${t===!0?"rtl":"ltr"}`]}}function hy(e,t){let{top:n,left:o,right:a,bottom:s,width:r,height:i}=e.getBoundingClientRect();return t!==void 0&&(n-=t[1],o-=t[0],s+=t[1],a+=t[0],r+=t[0],i+=t[1]),{top:n,bottom:s,height:i,left:o,right:a,width:r,middle:o+(a-o)/2,center:n+(s-n)/2}}function py(e,t,n){let{top:o,left:a}=e.getBoundingClientRect();return o+=t.top,a+=t.left,n!==void 0&&(o+=n[1],a+=n[0]),{top:o,bottom:o+1,height:1,left:a,right:a+1,width:1,middle:a,center:o}}function my(e,t){return{top:0,center:t/2,bottom:t,left:0,middle:e/2,right:e}}function jh(e,t,n,o){return{top:e[n.vertical]-t[o.vertical],left:e[n.horizontal]-t[o.horizontal]}}function U0(e,t=0){if(e.targetEl===null||e.anchorEl===null||t>5)return;if(e.targetEl.offsetHeight===0||e.targetEl.offsetWidth===0){setTimeout(()=>{U0(e,t+1)},10);return}const{targetEl:n,offset:o,anchorEl:a,anchorOrigin:s,selfOrigin:r,absoluteOffset:i,fit:l,cover:u,maxHeight:c,maxWidth:d}=e;if(qn.is.ios===!0&&window.visualViewport!==void 0){const z=document.body.style,{offsetLeft:O,offsetTop:D}=window.visualViewport;O!==Gh&&(z.setProperty("--q-pe-left",O+"px"),Gh=O),D!==Uh&&(z.setProperty("--q-pe-top",D+"px"),Uh=D)}const{scrollLeft:h,scrollTop:f}=n,p=i===void 0?hy(a,u===!0?[0,0]:o):py(a,i,o);Object.assign(n.style,{top:0,left:0,minWidth:null,minHeight:null,maxWidth:d,maxHeight:c,visibility:"visible"});const{offsetWidth:v,offsetHeight:m}=n,{elWidth:g,elHeight:x}=l===!0||u===!0?{elWidth:Math.max(p.width,v),elHeight:u===!0?Math.max(p.height,m):m}:{elWidth:v,elHeight:m};let _={maxWidth:d,maxHeight:c};(l===!0||u===!0)&&(_.minWidth=p.width+"px",u===!0&&(_.minHeight=p.height+"px")),Object.assign(n.style,_);const k=my(g,x);let b=jh(p,k,s,r);if(i===void 0||o===void 0)tf(b,p,k,s,r);else{const{top:z,left:O}=b;tf(b,p,k,s,r);let D=!1;if(b.top!==z){D=!0;const S=2*o[1];p.center=p.top-=S,p.bottom-=S+2}if(b.left!==O){D=!0;const S=2*o[0];p.middle=p.left-=S,p.right-=S+2}D===!0&&(b=jh(p,k,s,r),tf(b,p,k,s,r))}_={top:b.top+"px",left:b.left+"px"},b.maxHeight!==void 0&&(_.maxHeight=b.maxHeight+"px",p.height>b.maxHeight&&(_.minHeight=_.maxHeight)),b.maxWidth!==void 0&&(_.maxWidth=b.maxWidth+"px",p.width>b.maxWidth&&(_.minWidth=_.maxWidth)),Object.assign(n.style,_),n.scrollTop!==f&&(n.scrollTop=f),n.scrollLeft!==h&&(n.scrollLeft=h)}function tf(e,t,n,o,a){const s=n.bottom,r=n.right,i=D1(),l=window.innerHeight-i,u=document.body.clientWidth;if(e.top<0||e.top+s>l)if(a.vertical==="center")e.top=t[o.vertical]>l/2?Math.max(0,l-s):0,e.maxHeight=Math.min(s,l);else if(t[o.vertical]>l/2){const c=Math.min(l,o.vertical==="center"?t.center:o.vertical===a.vertical?t.bottom:t.top);e.maxHeight=Math.min(s,c),e.top=Math.max(0,c-s)}else e.top=Math.max(0,o.vertical==="center"?t.center:o.vertical===a.vertical?t.top:t.bottom),e.maxHeight=Math.min(s,l-e.top);if(e.left<0||e.left+r>u)if(e.maxWidth=Math.min(r,u),a.horizontal==="middle")e.left=t[o.horizontal]>u/2?Math.max(0,u-r):0;else if(t[o.horizontal]>u/2){const c=Math.min(u,o.horizontal==="middle"?t.middle:o.horizontal===a.horizontal?t.right:t.left);e.maxWidth=Math.min(r,c),e.left=Math.max(0,c-e.maxWidth)}else e.left=Math.max(0,o.horizontal==="middle"?t.middle:o.horizontal===a.horizontal?t.left:t.right),e.maxWidth=Math.min(r,u-e.left)}const Zo=Pt({name:"QMenu",inheritAttrs:!1,props:{...oy,...B0,...oo,...Sl,persistent:Boolean,autoClose:Boolean,separateClosePopup:Boolean,noEscDismiss:Boolean,noRouteDismiss:Boolean,noRefocus:Boolean,noFocus:Boolean,fit:Boolean,cover:Boolean,square:Boolean,anchor:{type:String,validator:Qc},self:{type:String,validator:Qc},offset:{type:Array,validator:hv},scrollTarget:Vm,touchPosition:Boolean,maxHeight:{type:String,default:null},maxWidth:{type:String,default:null}},emits:[...N0,"click","escapeKey"],setup(e,{slots:t,emit:n,attrs:o}){let a=null,s,r,i;const l=wt(),{proxy:u}=l,{$q:c}=u,d=ae(null),h=ae(!1),f=I(()=>e.persistent!==!0&&e.noRouteDismiss!==!0),p=ao(e,c),{registerTick:v,removeTick:m}=ni(),{registerTimeout:g}=di(),{transitionProps:x,transitionStyle:_}=L0(e),{localScrollTarget:k,changeScrollEvent:b,unconfigureScrollTarget:z}=rv(e,H),{anchorEl:O,canShow:D}=sv({showing:h}),{hide:S}=F0({showing:h,canShow:D,handleShow:V,handleHide:q,hideOnRouteChange:f,processOnMount:!0}),{showPortal:E,hidePortal:C,renderPortal:y}=V0(l,d,ie,"menu"),A={anchorEl:O,innerRef:d,onClickOutside(te){if(e.persistent!==!0&&h.value===!0)return S(te),(te.type==="touchstart"||te.target.classList.contains("q-dialog__backdrop"))&&un(te),!0}},M=I(()=>Zc(e.anchor||(e.cover===!0?"center middle":"bottom start"),c.lang.rtl)),F=I(()=>e.cover===!0?M.value:Zc(e.self||"top start",c.lang.rtl)),$=I(()=>(e.square===!0?" q-menu--square":"")+(p.value===!0?" q-menu--dark q-dark":"")),W=I(()=>e.autoClose===!0?{onClick:J}:{}),B=I(()=>h.value===!0&&e.persistent!==!0);Ce(B,te=>{te===!0?(uv(Z),fv(A)):(Wc(Z),Yc(A))});function T(){Gl(()=>{let te=d.value;te&&te.contains(document.activeElement)!==!0&&(te=te.querySelector("[autofocus][tabindex], [data-autofocus][tabindex]")||te.querySelector("[autofocus] [tabindex], [data-autofocus] [tabindex]")||te.querySelector("[autofocus], [data-autofocus]")||te,te.focus({preventScroll:!0}))})}function V(te){if(a=e.noRefocus===!1?document.activeElement:null,G0(re),E(),H(),s=void 0,te!==void 0&&(e.touchPosition||e.contextMenu)){const de=ir(te);if(de.left!==void 0){const{top:ke,left:Ie}=O.value.getBoundingClientRect();s={left:de.left-Ie,top:de.top-ke}}}r===void 0&&(r=Ce(()=>c.screen.width+"|"+c.screen.height+"|"+e.self+"|"+e.anchor+"|"+c.lang.rtl,ue)),e.noFocus!==!0&&document.activeElement.blur(),v(()=>{ue(),e.noFocus!==!0&&T()}),g(()=>{c.platform.is.ios===!0&&(i=e.autoClose,d.value.click()),ue(),E(!0),n("show",te)},e.transitionDuration)}function q(te){m(),C(),N(!0),a!==null&&(te===void 0||te.qClickOutside!==!0)&&(((te?.type.indexOf("key")===0?a.closest('[tabindex]:not([tabindex^="-"])'):void 0)||a).focus(),a=null),g(()=>{C(!0),n("hide",te)},e.transitionDuration)}function N(te){s=void 0,r!==void 0&&(r(),r=void 0),(te===!0||h.value===!0)&&(Hc(re),z(),Yc(A),Wc(Z)),te!==!0&&(a=null)}function H(){(O.value!==null||e.scrollTarget!==void 0)&&(k.value=Lm(O.value,e.scrollTarget),b(k.value,ue))}function J(te){i!==!0?(lv(u,te),n("click",te)):i=!1}function re(te){B.value===!0&&e.noFocus!==!0&&Um(d.value,te.target)!==!0&&T()}function Z(te){e.noEscDismiss!==!0&&(n("escapeKey"),S(te))}function ue(){U0({targetEl:d.value,offset:e.offset,anchorEl:O.value,anchorOrigin:M.value,selfOrigin:F.value,absoluteOffset:s,fit:e.fit,cover:e.cover,maxHeight:e.maxHeight,maxWidth:e.maxWidth})}function ie(){return oe(ui,x.value,()=>h.value===!0?oe("div",{role:"menu",...o,ref:d,tabindex:-1,class:["q-menu q-position-engine scroll"+$.value,o.class],style:[o.style,_.value],...W.value},Yt(t.default)):null)}return It(N),Object.assign(u,{focus:T,updatePosition:ue}),y}}),El=Pt({name:"QSpace",setup(){const e=oe("div",{class:"q-space"});return()=>e}}),Wh=Pt({name:"QBar",props:{...oo,dense:Boolean},setup(e,{slots:t}){const{proxy:{$q:n}}=wt(),o=ao(e,n),a=I(()=>`q-bar row no-wrap items-center q-bar--${e.dense===!0?"dense":"standard"}  q-bar--${o.value===!0?"dark":"light"}`);return()=>oe("div",{class:a.value,role:"toolbar"},Yt(t.default))}}),Ge=Pt({name:"QTooltip",inheritAttrs:!1,props:{...av,...B0,...Sl,maxHeight:{type:String,default:null},maxWidth:{type:String,default:null},transitionShow:{...Sl.transitionShow,default:"jump-down"},transitionHide:{...Sl.transitionHide,default:"jump-up"},anchor:{type:String,default:"bottom middle",validator:Qc},self:{type:String,default:"top middle",validator:Qc},offset:{type:Array,default:()=>[14,14],validator:hv},scrollTarget:Vm,delay:{type:Number,default:0},hideDelay:{type:Number,default:0},persistent:Boolean},emits:[...N0],setup(e,{slots:t,emit:n,attrs:o}){let a,s;const r=wt(),{proxy:{$q:i}}=r,l=ae(null),u=ae(!1),c=I(()=>Zc(e.anchor,i.lang.rtl)),d=I(()=>Zc(e.self,i.lang.rtl)),h=I(()=>e.persistent!==!0),{registerTick:f,removeTick:p}=ni(),{registerTimeout:v}=di(),{transitionProps:m,transitionStyle:g}=L0(e),{localScrollTarget:x,changeScrollEvent:_,unconfigureScrollTarget:k}=rv(e,V),{anchorEl:b,canShow:z,anchorEvents:O}=sv({showing:u,configureAnchorEl:T}),{show:D,hide:S}=F0({showing:u,canShow:z,handleShow:A,handleHide:M,hideOnRouteChange:h,processOnMount:!0});Object.assign(O,{delayShow:W,delayHide:B});const{showPortal:E,hidePortal:C,renderPortal:y}=V0(r,l,N,"tooltip");if(i.platform.is.mobile===!0){const H={anchorEl:b,innerRef:l,onClickOutside(re){return S(re),re.target.classList.contains("q-dialog__backdrop")&&un(re),!0}},J=I(()=>e.modelValue===null&&e.persistent!==!0&&u.value===!0);Ce(J,re=>{(re===!0?fv:Yc)(H)}),It(()=>{Yc(H)})}function A(H){E(),f(()=>{s=new MutationObserver(()=>$()),s.observe(l.value,{attributes:!1,childList:!0,characterData:!0,subtree:!0}),$(),V()}),a===void 0&&(a=Ce(()=>i.screen.width+"|"+i.screen.height+"|"+e.self+"|"+e.anchor+"|"+i.lang.rtl,$)),v(()=>{E(!0),n("show",H)},e.transitionDuration)}function M(H){p(),C(),F(),v(()=>{C(!0),n("hide",H)},e.transitionDuration)}function F(){s!==void 0&&(s.disconnect(),s=void 0),a!==void 0&&(a(),a=void 0),k(),Ba(O,"tooltipTemp")}function $(){U0({targetEl:l.value,offset:e.offset,anchorEl:b.value,anchorOrigin:c.value,selfOrigin:d.value,maxHeight:e.maxHeight,maxWidth:e.maxWidth})}function W(H){if(i.platform.is.mobile===!0){Al(),document.body.classList.add("non-selectable");const J=b.value,re=["touchmove","touchcancel","touchend","click"].map(Z=>[J,Z,"delayHide","passiveCapture"]);Mo(O,"tooltipTemp",re)}v(()=>{D(H)},e.delay)}function B(H){i.platform.is.mobile===!0&&(Ba(O,"tooltipTemp"),Al(),setTimeout(()=>{document.body.classList.remove("non-selectable")},10)),v(()=>{S(H)},e.hideDelay)}function T(){if(e.noParentEvent===!0||b.value===null)return;const H=i.platform.is.mobile===!0?[[b.value,"touchstart","delayShow","passive"]]:[[b.value,"mouseenter","delayShow","passive"],[b.value,"mouseleave","delayHide","passive"]];Mo(O,"anchor",H)}function V(){if(b.value!==null||e.scrollTarget!==void 0){x.value=Lm(b.value,e.scrollTarget);const H=e.noParentEvent===!0?$:S;_(x.value,H)}}function q(){return u.value===!0?oe("div",{...o,ref:l,class:["q-tooltip q-tooltip--style q-position-engine no-pointer-events",o.class],style:[o.style,g.value],role:"tooltip"},Yt(t.default)):null}function N(){return oe(ui,m.value,q)}return It(F),Object.assign(r.proxy,{updatePosition:$}),y}});let nf,tc=0;const jn=new Array(256);for(let e=0;e<256;e++)jn[e]=(e+256).toString(16).substring(1);const vy=(()=>{const e=typeof crypto<"u"?crypto:typeof window<"u"?window.crypto||window.msCrypto:void 0;if(e!==void 0){if(e.randomBytes!==void 0)return e.randomBytes;if(e.getRandomValues!==void 0)return t=>{const n=new Uint8Array(t);return e.getRandomValues(n),n}}return t=>{const n=[];for(let o=t;o>0;o--)n.push(Math.floor(Math.random()*256));return n}})(),Hh=4096;function s0(){(nf===void 0||tc+16>Hh)&&(tc=0,nf=vy(Hh));const e=Array.prototype.slice.call(nf,tc,tc+=16);return e[6]=e[6]&15|64,e[8]=e[8]&63|128,jn[e[0]]+jn[e[1]]+jn[e[2]]+jn[e[3]]+"-"+jn[e[4]]+jn[e[5]]+"-"+jn[e[6]]+jn[e[7]]+"-"+jn[e[8]]+jn[e[9]]+"-"+jn[e[10]]+jn[e[11]]+jn[e[12]]+jn[e[13]]+jn[e[14]]+jn[e[15]]}let gy=0;const yy=["click","keydown"],by={icon:String,label:[Number,String],alert:[Boolean,String],alertIcon:String,name:{type:[Number,String],default:()=>`t_${gy++}`},noCaps:Boolean,tabindex:[String,Number],disable:Boolean,contentClass:String,ripple:{type:[Boolean,Object],default:!0}};function xy(e,t,n,o){const a=Bt(jm,qa);if(a===qa)return console.error("QTab/QRouteTab component needs to be child of QTabs"),qa;const{proxy:s}=wt(),r=ae(null),i=ae(null),l=ae(null),u=I(()=>e.disable===!0||e.ripple===!1?!1:Object.assign({keyCodes:[13,32],early:!0},e.ripple===!0?{}:e.ripple)),c=I(()=>a.currentModel.value===e.name),d=I(()=>"q-tab relative-position self-stretch flex flex-center text-center"+(c.value===!0?" q-tab--active"+(a.tabProps.value.activeClass?" "+a.tabProps.value.activeClass:"")+(a.tabProps.value.activeColor?` text-${a.tabProps.value.activeColor}`:"")+(a.tabProps.value.activeBgColor?` bg-${a.tabProps.value.activeBgColor}`:""):" q-tab--inactive")+(e.icon&&e.label&&a.tabProps.value.inlineLabel===!1?" q-tab--full":"")+(e.noCaps===!0||a.tabProps.value.noCaps===!0?" q-tab--no-caps":"")+(e.disable===!0?" disabled":" q-focusable q-hoverable cursor-pointer")),h=I(()=>"q-tab__content self-stretch flex-center relative-position q-anchor--skip non-selectable "+(a.tabProps.value.inlineLabel===!0?"row no-wrap q-tab__content--inline":"column")+(e.contentClass!==void 0?` ${e.contentClass}`:"")),f=I(()=>e.disable===!0||a.hasFocus.value===!0||c.value===!1&&a.hasActiveTab.value===!0?-1:e.tabindex||0);function p(_,k){if(k!==!0&&_?.qAvoidFocus!==!0&&r.value?.focus(),e.disable!==!0){a.updateModel({name:e.name}),n("click",_);return}}function v(_){Vl(_,[13,32])?p(_,!0):M0(_)!==!0&&_.keyCode>=35&&_.keyCode<=40&&_.altKey!==!0&&_.metaKey!==!0&&a.onKbdNavigate(_.keyCode,s.$el)===!0&&un(_),n("keydown",_)}function m(){const _=a.tabProps.value.narrowIndicator,k=[],b=oe("div",{ref:l,class:["q-tab__indicator",a.tabProps.value.indicatorClass]});e.icon!==void 0&&k.push(oe(Bn,{class:"q-tab__icon",name:e.icon})),e.label!==void 0&&k.push(oe("div",{class:"q-tab__label"},e.label)),e.alert!==!1&&k.push(e.alertIcon!==void 0?oe(Bn,{class:"q-tab__alert-icon",color:e.alert!==!0?e.alert:void 0,name:e.alertIcon}):oe("div",{class:"q-tab__alert"+(e.alert!==!0?` text-${e.alert}`:"")})),_===!0&&k.push(b);const z=[oe("div",{class:"q-focus-helper",tabindex:-1,ref:r}),oe("div",{class:h.value},mr(t.default,k))];return _===!1&&z.push(b),z}const g={name:I(()=>e.name),rootRef:i,tabIndicatorRef:l,routeData:o};It(()=>{a.unregisterTab(g)}),no(()=>{a.registerTab(g)});function x(_,k){const b={ref:i,class:d.value,tabindex:f.value,role:"tab","aria-selected":c.value===!0?"true":"false","aria-disabled":e.disable===!0?"true":void 0,onClick:p,onKeydown:v,...k};return et(oe(_,b,m()),[[Wm,u.value]])}return{renderTab:x,$tabs:a}}const tr=Pt({name:"QTab",props:by,emits:yy,setup(e,{slots:t,emit:n}){const{renderTab:o}=xy(e,t,n);return()=>o("div")}});let ql=!1;{const e=document.createElement("div");e.setAttribute("dir","rtl"),Object.assign(e.style,{width:"1px",height:"1px",overflow:"auto"});const t=document.createElement("div");Object.assign(t.style,{width:"1000px",height:"1px"}),document.body.appendChild(e),e.appendChild(t),e.scrollLeft=-1e3,ql=e.scrollLeft>=0,e.remove()}function _y(e,t,n){const o=n===!0?["left","right"]:["top","bottom"];return`absolute-${t===!0?o[0]:o[1]}${e?` text-${e}`:""}`}const wy=["left","center","right","justify"],j0=Pt({name:"QTabs",props:{modelValue:[Number,String],align:{type:String,default:"center",validator:e=>wy.includes(e)},breakpoint:{type:[String,Number],default:600},vertical:Boolean,shrink:Boolean,stretch:Boolean,activeClass:String,activeColor:String,activeBgColor:String,indicatorColor:String,leftIcon:String,rightIcon:String,outsideArrows:Boolean,mobileArrows:Boolean,switchIndicator:Boolean,narrowIndicator:Boolean,inlineLabel:Boolean,noCaps:Boolean,dense:Boolean,contentClass:String,"onUpdate:modelValue":[Function,Array]},setup(e,{slots:t,emit:n}){const{proxy:o}=wt(),{$q:a}=o,{registerTick:s}=ni(),{registerTick:r}=ni(),{registerTick:i}=ni(),{registerTimeout:l,removeTimeout:u}=di(),{registerTimeout:c,removeTimeout:d}=di(),h=ae(null),f=ae(null),p=ae(e.modelValue),v=ae(!1),m=ae(!0),g=ae(!1),x=ae(!1),_=[],k=ae(0),b=ae(!1);let z=null,O=null,D;const S=I(()=>({activeClass:e.activeClass,activeColor:e.activeColor,activeBgColor:e.activeBgColor,indicatorClass:_y(e.indicatorColor,e.switchIndicator,e.vertical),narrowIndicator:e.narrowIndicator,inlineLabel:e.inlineLabel,noCaps:e.noCaps})),E=I(()=>{const he=k.value,xe=p.value;for(let ye=0;ye<he;ye++)if(_[ye].name.value===xe)return!0;return!1}),C=I(()=>`q-tabs__content--align-${v.value===!0?"left":x.value===!0?"justify":e.align}`),y=I(()=>`q-tabs row no-wrap items-center q-tabs--${v.value===!0?"":"not-"}scrollable q-tabs--${e.vertical===!0?"vertical":"horizontal"} q-tabs__arrows--${e.outsideArrows===!0?"outside":"inside"} q-tabs--mobile-with${e.mobileArrows===!0?"":"out"}-arrows`+(e.dense===!0?" q-tabs--dense":"")+(e.shrink===!0?" col-shrink":"")+(e.stretch===!0?" self-stretch":"")),A=I(()=>"q-tabs__content scroll--mobile row no-wrap items-center self-stretch hide-scrollbar relative-position "+C.value+(e.contentClass!==void 0?` ${e.contentClass}`:"")),M=I(()=>e.vertical===!0?{container:"height",content:"offsetHeight",scroll:"scrollHeight"}:{container:"width",content:"offsetWidth",scroll:"scrollWidth"}),F=I(()=>e.vertical!==!0&&a.lang.rtl===!0),$=I(()=>ql===!1&&F.value===!0);Ce(F,N),Ce(()=>e.modelValue,he=>{W({name:he,setCurrent:!0,skipEmit:!0})}),Ce(()=>e.outsideArrows,B);function W({name:he,setCurrent:xe,skipEmit:ye}){p.value!==he&&(ye!==!0&&e["onUpdate:modelValue"]!==void 0&&n("update:modelValue",he),(xe===!0||e["onUpdate:modelValue"]===void 0)&&(V(p.value,he),p.value=he))}function B(){s(()=>{h.value&&T({width:h.value.offsetWidth,height:h.value.offsetHeight})})}function T(he){if(M.value===void 0||f.value===null)return;const xe=he[M.value.container],ye=Math.min(f.value[M.value.scroll],Array.prototype.reduce.call(f.value.children,(be,Ae)=>be+(Ae[M.value.content]||0),0)),Re=xe>0&&ye>xe;v.value=Re,Re===!0&&r(N),x.value=xe<parseInt(e.breakpoint,10)}function V(he,xe){const ye=he!=null&&he!==""?_.find(be=>be.name.value===he):null,Re=xe!=null&&xe!==""?_.find(be=>be.name.value===xe):null;if(Pe===!0)Pe=!1;else if(ye&&Re){const be=ye.tabIndicatorRef.value,Ae=Re.tabIndicatorRef.value;z!==null&&(clearTimeout(z),z=null),be.style.transition="none",be.style.transform="none",Ae.style.transition="none",Ae.style.transform="none";const Le=be.getBoundingClientRect(),ot=Ae.getBoundingClientRect();Ae.style.transform=e.vertical===!0?`translate3d(0,${Le.top-ot.top}px,0) scale3d(1,${ot.height?Le.height/ot.height:1},1)`:`translate3d(${Le.left-ot.left}px,0,0) scale3d(${ot.width?Le.width/ot.width:1},1,1)`,i(()=>{z=setTimeout(()=>{z=null,Ae.style.transition="transform .25s cubic-bezier(.4, 0, .2, 1)",Ae.style.transform="none"},70)})}Re&&v.value===!0&&q(Re.rootRef.value)}function q(he){const{left:xe,width:ye,top:Re,height:be}=f.value.getBoundingClientRect(),Ae=he.getBoundingClientRect();let Le=e.vertical===!0?Ae.top-Re:Ae.left-xe;if(Le<0){f.value[e.vertical===!0?"scrollTop":"scrollLeft"]+=Math.floor(Le),N();return}Le+=e.vertical===!0?Ae.height-be:Ae.width-ye,Le>0&&(f.value[e.vertical===!0?"scrollTop":"scrollLeft"]+=Math.ceil(Le),N())}function N(){const he=f.value;if(he===null)return;const xe=he.getBoundingClientRect(),ye=e.vertical===!0?he.scrollTop:Math.abs(he.scrollLeft);F.value===!0?(m.value=Math.ceil(ye+xe.width)<he.scrollWidth-1,g.value=ye>0):(m.value=ye>0,g.value=e.vertical===!0?Math.ceil(ye+xe.height)<he.scrollHeight:Math.ceil(ye+xe.width)<he.scrollWidth)}function H(he){O!==null&&clearInterval(O),O=setInterval(()=>{te(he)===!0&&Z()},5)}function J(){H($.value===!0?Number.MAX_SAFE_INTEGER:0)}function re(){H($.value===!0?0:Number.MAX_SAFE_INTEGER)}function Z(){O!==null&&(clearInterval(O),O=null)}function ue(he,xe){const ye=Array.prototype.filter.call(f.value.children,ot=>ot===xe||ot.matches&&ot.matches(".q-tab.q-focusable")===!0),Re=ye.length;if(Re===0)return;if(he===36)return q(ye[0]),ye[0].focus(),!0;if(he===35)return q(ye[Re-1]),ye[Re-1].focus(),!0;const be=he===(e.vertical===!0?38:37),Ae=he===(e.vertical===!0?40:39),Le=be===!0?-1:Ae===!0?1:void 0;if(Le!==void 0){const ot=F.value===!0?-1:1,ut=ye.indexOf(xe)+Le*ot;return ut>=0&&ut<Re&&(q(ye[ut]),ye[ut].focus({preventScroll:!0})),!0}}const ie=I(()=>$.value===!0?{get:he=>Math.abs(he.scrollLeft),set:(he,xe)=>{he.scrollLeft=-xe}}:e.vertical===!0?{get:he=>he.scrollTop,set:(he,xe)=>{he.scrollTop=xe}}:{get:he=>he.scrollLeft,set:(he,xe)=>{he.scrollLeft=xe}});function te(he){const xe=f.value,{get:ye,set:Re}=ie.value;let be=!1,Ae=ye(xe);const Le=he<Ae?-1:1;return Ae+=Le*5,Ae<0?(be=!0,Ae=0):(Le===-1&&Ae<=he||Le===1&&Ae>=he)&&(be=!0,Ae=he),Re(xe,Ae),N(),be}function de(he,xe){for(const ye in he)if(he[ye]!==xe[ye])return!1;return!0}function ke(){let he=null,xe={matchedLen:0,queryDiff:9999,hrefLen:0};const ye=_.filter(Le=>Le.routeData?.hasRouterLink.value===!0),{hash:Re,query:be}=o.$route,Ae=Object.keys(be).length;for(const Le of ye){const ot=Le.routeData.exact.value===!0;if(Le.routeData[ot===!0?"linkIsExactActive":"linkIsActive"].value!==!0)continue;const{hash:ut,query:dt,matched:ft,href:ve}=Le.routeData.resolvedLink.value,Be=Object.keys(dt).length;if(ot===!0){if(ut!==Re||Be!==Ae||de(be,dt)===!1)continue;he=Le.name.value;break}if(ut!==""&&ut!==Re||Be!==0&&de(dt,be)===!1)continue;const je={matchedLen:ft.length,queryDiff:Ae-Be,hrefLen:ve.length-ut.length};if(je.matchedLen>xe.matchedLen){he=Le.name.value,xe=je;continue}else if(je.matchedLen!==xe.matchedLen)continue;if(je.queryDiff<xe.queryDiff)he=Le.name.value,xe=je;else if(je.queryDiff!==xe.queryDiff)continue;je.hrefLen>xe.hrefLen&&(he=Le.name.value,xe=je)}if(he===null&&_.some(Le=>Le.routeData===void 0&&Le.name.value===p.value)===!0){Pe=!1;return}W({name:he,setCurrent:!0})}function Ie(he){if(u(),b.value!==!0&&h.value!==null&&he.target&&typeof he.target.closest=="function"){const xe=he.target.closest(".q-tab");xe&&h.value.contains(xe)===!0&&(b.value=!0,v.value===!0&&q(xe))}}function $e(){l(()=>{b.value=!1},30)}function De(){me.avoidRouteWatcher===!1?c(ke):d()}function Oe(){if(D===void 0){const he=Ce(()=>o.$route.fullPath,De);D=()=>{he(),D=void 0}}}function K(he){_.push(he),k.value++,B(),he.routeData===void 0||o.$route===void 0?c(()=>{if(v.value===!0){const xe=p.value,ye=xe!=null&&xe!==""?_.find(Re=>Re.name.value===xe):null;ye&&q(ye.rootRef.value)}}):(Oe(),he.routeData.hasRouterLink.value===!0&&De())}function le(he){_.splice(_.indexOf(he),1),k.value--,B(),D!==void 0&&he.routeData!==void 0&&(_.every(xe=>xe.routeData===void 0)===!0&&D(),De())}const me={currentModel:p,tabProps:S,hasFocus:b,hasActiveTab:E,registerTab:K,unregisterTab:le,verifyRouteModel:De,updateModel:W,onKbdNavigate:ue,avoidRouteWatcher:!1};cs(jm,me);function _e(){z!==null&&clearTimeout(z),Z(),D?.()}let He,Pe;return It(_e),pr(()=>{He=D!==void 0,_e()}),Ll(()=>{He===!0&&(Oe(),Pe=!0,De()),B()}),()=>oe("div",{ref:h,class:y.value,role:"tablist",onFocusin:Ie,onFocusout:$e},[oe(e0,{onResize:T}),oe("div",{ref:f,class:A.value,onScroll:N},Yt(t.default)),oe(Bn,{class:"q-tabs__arrow q-tabs__arrow--left absolute q-tab__icon"+(m.value===!0?"":" q-tabs__arrow--faded"),name:e.leftIcon||a.iconSet.tabs[e.vertical===!0?"up":"left"],onMousedownPassive:J,onTouchstartPassive:J,onMouseupPassive:Z,onMouseleavePassive:Z,onTouchendPassive:Z}),oe(Bn,{class:"q-tabs__arrow q-tabs__arrow--right absolute q-tab__icon"+(g.value===!0?"":" q-tabs__arrow--faded"),name:e.rightIcon||a.iconSet.tabs[e.vertical===!0?"down":"right"],onMousedownPassive:re,onTouchstartPassive:re,onMouseupPassive:Z,onMouseleavePassive:Z,onTouchendPassive:Z})])}});function Sy(e){return e??null}function Kh(e,t){return e??(t===!0?`f_${s0()}`:null)}function ky({getValue:e,required:t=!0}={}){if(X1.value===!0){const n=e!==void 0?ae(Sy(e())):ae(null);return t===!0&&n.value===null&&no(()=>{n.value=`f_${s0()}`}),e!==void 0&&Ce(e,o=>{n.value=Kh(o,t)}),n}return e!==void 0?I(()=>Kh(e(),t)):ae(`f_${s0()}`)}const Xh=/^on[A-Z]/;function zy(){const{attrs:e,vnode:t}=wt(),n={listeners:ae({}),attributes:ae({})};function o(){const a={},s={};for(const r in e)r!=="class"&&r!=="style"&&Xh.test(r)===!1&&(a[r]=e[r]);for(const r in t.props)Xh.test(r)===!0&&(s[r]=t.props[r]);n.attributes.value=a,n.listeners.value=s}return Hm(o),o(),n}function Ty({validate:e,resetValidation:t,requiresQForm:n}){const o=Bt(Km,!1);if(o!==!1){const{props:a,proxy:s}=wt();Object.assign(s,{validate:e,resetValidation:t}),Ce(()=>a.disable,r=>{r===!0?(typeof t=="function"&&t(),o.unbindComponent(s)):o.bindComponent(s)}),no(()=>{a.disable!==!0&&o.bindComponent(s)}),It(()=>{a.disable!==!0&&o.unbindComponent(s)})}else n===!0&&console.error("Parent QForm not found on useFormChild()!")}const Yh=/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/,Qh=/^#[0-9a-fA-F]{4}([0-9a-fA-F]{4})?$/,Zh=/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,nc=/^rgb\(((0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),){2}(0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5])\)$/,oc=/^rgba\(((0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),){2}(0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),(0|0\.[0-9]+[1-9]|0\.[1-9]+|1)\)$/,of={date:e=>/^-?[\d]+\/[0-1]\d\/[0-3]\d$/.test(e),time:e=>/^([0-1]?\d|2[0-3]):[0-5]\d$/.test(e),fulltime:e=>/^([0-1]?\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(e),timeOrFulltime:e=>/^([0-1]?\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(e),email:e=>/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e),hexColor:e=>Yh.test(e),hexaColor:e=>Qh.test(e),hexOrHexaColor:e=>Zh.test(e),rgbColor:e=>nc.test(e),rgbaColor:e=>oc.test(e),rgbOrRgbaColor:e=>nc.test(e)||oc.test(e),hexOrRgbColor:e=>Yh.test(e)||nc.test(e),hexaOrRgbaColor:e=>Qh.test(e)||oc.test(e),anyColor:e=>Zh.test(e)||nc.test(e)||oc.test(e)},My=[!0,!1,"ondemand"],Cy={modelValue:{},error:{type:Boolean,default:null},errorMessage:String,noErrorIcon:Boolean,rules:Array,reactiveRules:Boolean,lazyRules:{type:[Boolean,String],default:!1,validator:e=>My.includes(e)}};function Ry(e,t){const{props:n,proxy:o}=wt(),a=ae(!1),s=ae(null),r=ae(!1);Ty({validate:v,resetValidation:p});let i=0,l;const u=I(()=>n.rules!==void 0&&n.rules!==null&&n.rules.length!==0),c=I(()=>n.disable!==!0&&u.value===!0&&t.value===!1),d=I(()=>n.error===!0||a.value===!0),h=I(()=>typeof n.errorMessage=="string"&&n.errorMessage.length!==0?n.errorMessage:s.value);Ce(()=>n.modelValue,()=>{r.value=!0,c.value===!0&&n.lazyRules===!1&&m()});function f(){n.lazyRules!=="ondemand"&&c.value===!0&&r.value===!0&&m()}Ce(()=>n.reactiveRules,g=>{g===!0?l===void 0&&(l=Ce(()=>n.rules,f,{immediate:!0,deep:!0})):l!==void 0&&(l(),l=void 0)},{immediate:!0}),Ce(()=>n.lazyRules,f),Ce(e,g=>{g===!0?r.value=!0:c.value===!0&&n.lazyRules!=="ondemand"&&m()});function p(){i++,t.value=!1,r.value=!1,a.value=!1,s.value=null,m.cancel()}function v(g=n.modelValue){if(n.disable===!0||u.value===!1)return!0;const x=++i,_=t.value!==!0?()=>{r.value=!0}:()=>{},k=(z,O)=>{z===!0&&_(),a.value=z,s.value=O||null,t.value=!1},b=[];for(let z=0;z<n.rules.length;z++){const O=n.rules[z];let D;if(typeof O=="function"?D=O(g,of):typeof O=="string"&&of[O]!==void 0&&(D=of[O](g)),D===!1||typeof D=="string")return k(!0,D),!1;D!==!0&&D!==void 0&&b.push(D)}return b.length===0?(k(!1),!0):(t.value=!0,Promise.all(b).then(z=>{if(z===void 0||Array.isArray(z)===!1||z.length===0)return x===i&&k(!1),!0;const O=z.find(D=>D===!1||typeof D=="string");return x===i&&k(O!==void 0,O),O===void 0},z=>(x===i&&(console.error(z),k(!0)),!1)))}const m=C0(v,0);return It(()=>{l?.(),m.cancel()}),Object.assign(o,{resetValidation:p,validate:v}),yu(o,"hasError",()=>d.value),{isDirtyModel:r,hasRules:u,hasError:d,errorMessage:h,validate:v,resetValidation:p}}function Pl(e){return e!=null&&(""+e).length!==0}const Ay={...oo,...Cy,label:String,stackLabel:Boolean,hint:String,hideHint:Boolean,prefix:String,suffix:String,labelColor:String,color:String,bgColor:String,filled:Boolean,outlined:Boolean,borderless:Boolean,standout:[Boolean,String],square:Boolean,loading:Boolean,labelSlot:Boolean,bottomSlots:Boolean,hideBottomSpace:Boolean,rounded:Boolean,dense:Boolean,itemAligned:Boolean,counter:Boolean,clearable:Boolean,clearIcon:String,disable:Boolean,readonly:Boolean,autofocus:Boolean,for:String},xu={...Ay,maxlength:[Number,String]},W0=["update:modelValue","clear","focus","blur"];function H0({requiredForAttr:e=!0,tagProp:t,changeEvent:n=!1}={}){const{props:o,proxy:a}=wt(),s=ao(o,a.$q),r=ky({required:e,getValue:()=>o.for});return{requiredForAttr:e,changeEvent:n,tag:t===!0?I(()=>o.tag):{value:"label"},isDark:s,editable:I(()=>o.disable!==!0&&o.readonly!==!0),innerLoading:ae(!1),focused:ae(!1),hasPopupOpen:!1,splitAttrs:zy(),targetUid:r,rootRef:ae(null),targetRef:ae(null),controlRef:ae(null)}}function K0(e){const{props:t,emit:n,slots:o,attrs:a,proxy:s}=wt(),{$q:r}=s;let i=null;e.hasValue===void 0&&(e.hasValue=I(()=>Pl(t.modelValue))),e.emitValue===void 0&&(e.emitValue=B=>{n("update:modelValue",B)}),e.controlEvents===void 0&&(e.controlEvents={onFocusin:S,onFocusout:E}),Object.assign(e,{clearValue:C,onControlFocusin:S,onControlFocusout:E,focus:O}),e.computedCounter===void 0&&(e.computedCounter=I(()=>{if(t.counter!==!1){const B=typeof t.modelValue=="string"||typeof t.modelValue=="number"?(""+t.modelValue).length:Array.isArray(t.modelValue)===!0?t.modelValue.length:0,T=t.maxlength!==void 0?t.maxlength:t.maxValues;return B+(T!==void 0?" / "+T:"")}}));const{isDirtyModel:l,hasRules:u,hasError:c,errorMessage:d,resetValidation:h}=Ry(e.focused,e.innerLoading),f=e.floatingLabel!==void 0?I(()=>t.stackLabel===!0||e.focused.value===!0||e.floatingLabel.value===!0):I(()=>t.stackLabel===!0||e.focused.value===!0||e.hasValue.value===!0),p=I(()=>t.bottomSlots===!0||t.hint!==void 0||u.value===!0||t.counter===!0||t.error!==null),v=I(()=>t.filled===!0?"filled":t.outlined===!0?"outlined":t.borderless===!0?"borderless":t.standout?"standout":"standard"),m=I(()=>`q-field row no-wrap items-start q-field--${v.value}`+(e.fieldClass!==void 0?` ${e.fieldClass.value}`:"")+(t.rounded===!0?" q-field--rounded":"")+(t.square===!0?" q-field--square":"")+(f.value===!0?" q-field--float":"")+(x.value===!0?" q-field--labeled":"")+(t.dense===!0?" q-field--dense":"")+(t.itemAligned===!0?" q-field--item-aligned q-item-type":"")+(e.isDark.value===!0?" q-field--dark":"")+(e.getControl===void 0?" q-field--auto-height":"")+(e.focused.value===!0?" q-field--focused":"")+(c.value===!0?" q-field--error":"")+(c.value===!0||e.focused.value===!0?" q-field--highlighted":"")+(t.hideBottomSpace!==!0&&p.value===!0?" q-field--with-bottom":"")+(t.disable===!0?" q-field--disabled":t.readonly===!0?" q-field--readonly":"")),g=I(()=>"q-field__control relative-position row no-wrap"+(t.bgColor!==void 0?` bg-${t.bgColor}`:"")+(c.value===!0?" text-negative":typeof t.standout=="string"&&t.standout.length!==0&&e.focused.value===!0?` ${t.standout}`:t.color!==void 0?` text-${t.color}`:"")),x=I(()=>t.labelSlot===!0||t.label!==void 0),_=I(()=>"q-field__label no-pointer-events absolute ellipsis"+(t.labelColor!==void 0&&c.value!==!0?` text-${t.labelColor}`:"")),k=I(()=>({id:e.targetUid.value,editable:e.editable.value,focused:e.focused.value,floatingLabel:f.value,modelValue:t.modelValue,emitValue:e.emitValue})),b=I(()=>{const B={};return e.targetUid.value&&(B.for=e.targetUid.value),t.disable===!0&&(B["aria-disabled"]="true"),B});function z(){const B=document.activeElement;let T=e.targetRef?.value;T&&(B===null||B.id!==e.targetUid.value)&&(T.hasAttribute("tabindex")===!0||(T=T.querySelector("[tabindex]")),T!==B&&T?.focus({preventScroll:!0}))}function O(){Gl(z)}function D(){sy(z);const B=document.activeElement;B!==null&&e.rootRef.value.contains(B)&&B.blur()}function S(B){i!==null&&(clearTimeout(i),i=null),e.editable.value===!0&&e.focused.value===!1&&(e.focused.value=!0,n("focus",B))}function E(B,T){i!==null&&clearTimeout(i),i=setTimeout(()=>{i=null,!(document.hasFocus()===!0&&(e.hasPopupOpen===!0||e.controlRef===void 0||e.controlRef.value===null||e.controlRef.value.contains(document.activeElement)!==!1))&&(e.focused.value===!0&&(e.focused.value=!1,n("blur",B)),T?.())})}function C(B){un(B),r.platform.is.mobile!==!0?(e.targetRef?.value||e.rootRef.value).focus():e.rootRef.value.contains(document.activeElement)===!0&&document.activeElement.blur(),t.type==="file"&&(e.inputRef.value.value=null),n("update:modelValue",null),e.changeEvent===!0&&n("change",null),n("clear",t.modelValue),Kt(()=>{const T=l.value;h(),l.value=T})}function y(B){[13,32].includes(B.keyCode)&&C(B)}function A(){const B=[];return o.prepend!==void 0&&B.push(oe("div",{class:"q-field__prepend q-field__marginal row no-wrap items-center",key:"prepend",onClick:To},o.prepend())),B.push(oe("div",{class:"q-field__control-container col relative-position row no-wrap q-anchor--skip"},M())),c.value===!0&&t.noErrorIcon===!1&&B.push($("error",[oe(Bn,{name:r.iconSet.field.error,color:"negative"})])),t.loading===!0||e.innerLoading.value===!0?B.push($("inner-loading-append",o.loading!==void 0?o.loading():[oe(Y1,{color:t.color})])):t.clearable===!0&&e.hasValue.value===!0&&e.editable.value===!0&&B.push($("inner-clearable-append",[oe(Bn,{class:"q-field__focusable-action",name:t.clearIcon||r.iconSet.field.clear,tabindex:0,role:"button","aria-hidden":"false","aria-label":r.lang.label.clear,onKeyup:y,onClick:C})])),o.append!==void 0&&B.push(oe("div",{class:"q-field__append q-field__marginal row no-wrap items-center",key:"append",onClick:To},o.append())),e.getInnerAppend!==void 0&&B.push($("inner-append",e.getInnerAppend())),e.getControlChild!==void 0&&B.push(e.getControlChild()),B}function M(){const B=[];return t.prefix!==void 0&&t.prefix!==null&&B.push(oe("div",{class:"q-field__prefix no-pointer-events row items-center"},t.prefix)),e.getShadowControl!==void 0&&e.hasShadow.value===!0&&B.push(e.getShadowControl()),e.getControl!==void 0?B.push(e.getControl()):o.rawControl!==void 0?B.push(o.rawControl()):o.control!==void 0&&B.push(oe("div",{ref:e.targetRef,class:"q-field__native row",tabindex:-1,...e.splitAttrs.attributes.value,"data-autofocus":t.autofocus===!0||void 0},o.control(k.value))),x.value===!0&&B.push(oe("div",{class:_.value},Yt(o.label,t.label))),t.suffix!==void 0&&t.suffix!==null&&B.push(oe("div",{class:"q-field__suffix no-pointer-events row items-center"},t.suffix)),B.concat(Yt(o.default))}function F(){let B,T;c.value===!0?d.value!==null?(B=[oe("div",{role:"alert"},d.value)],T=`q--slot-error-${d.value}`):(B=Yt(o.error),T="q--slot-error"):(t.hideHint!==!0||e.focused.value===!0)&&(t.hint!==void 0?(B=[oe("div",t.hint)],T=`q--slot-hint-${t.hint}`):(B=Yt(o.hint),T="q--slot-hint"));const V=t.counter===!0||o.counter!==void 0;if(t.hideBottomSpace===!0&&V===!1&&B===void 0)return;const q=oe("div",{key:T,class:"q-field__messages col"},B);return oe("div",{class:"q-field__bottom row items-start q-field__bottom--"+(t.hideBottomSpace!==!0?"animated":"stale"),onClick:To},[t.hideBottomSpace===!0?q:oe(ui,{name:"q-transition--field-message"},()=>q),V===!0?oe("div",{class:"q-field__counter"},o.counter!==void 0?o.counter():e.computedCounter.value):null])}function $(B,T){return T===null?null:oe("div",{key:B,class:"q-field__append q-field__marginal row no-wrap items-center q-anchor--skip"},T)}let W=!1;return pr(()=>{W=!0}),Ll(()=>{W===!0&&t.autofocus===!0&&s.focus()}),t.autofocus===!0&&no(()=>{s.focus()}),It(()=>{i!==null&&clearTimeout(i)}),Object.assign(s,{focus:O,blur:D}),function(){const T=e.getControl===void 0&&o.control===void 0?{...e.splitAttrs.attributes.value,"data-autofocus":t.autofocus===!0||void 0,...b.value}:b.value;return oe(e.tag.value,{ref:e.rootRef,class:[m.value,a.class],style:a.style,...T},[o.before!==void 0?oe("div",{class:"q-field__before q-field__marginal row no-wrap items-center",onClick:To},o.before()):null,oe("div",{class:"q-field__inner relative-position col self-stretch"},[oe("div",{ref:e.controlRef,class:g.value,tabindex:-1,...e.controlEvents},A()),p.value===!0?F():null]),o.after!==void 0?oe("div",{class:"q-field__after q-field__marginal row no-wrap items-center",onClick:To},o.after()):null])}}const Jh={date:"####/##/##",datetime:"####/##/## ##:##",time:"##:##",fulltime:"##:##:##",phone:"(###) ### - ####",card:"#### #### #### ####"},Jc={"#":{pattern:"[\\d]",negate:"[^\\d]"},S:{pattern:"[a-zA-Z]",negate:"[^a-zA-Z]"},N:{pattern:"[0-9a-zA-Z]",negate:"[^0-9a-zA-Z]"},A:{pattern:"[a-zA-Z]",negate:"[^a-zA-Z]",transform:e=>e.toLocaleUpperCase()},a:{pattern:"[a-zA-Z]",negate:"[^a-zA-Z]",transform:e=>e.toLocaleLowerCase()},X:{pattern:"[0-9a-zA-Z]",negate:"[^0-9a-zA-Z]",transform:e=>e.toLocaleUpperCase()},x:{pattern:"[0-9a-zA-Z]",negate:"[^0-9a-zA-Z]",transform:e=>e.toLocaleLowerCase()}},pv=Object.keys(Jc);pv.forEach(e=>{Jc[e].regex=new RegExp(Jc[e].pattern)});const Oy=new RegExp("\\\\([^.*+?^${}()|([\\]])|([.*+?^${}()|[\\]])|(["+pv.join("")+"])|(.)","g"),ep=/[.*+?^${}()|[\]\\]/g,An="",Ey={mask:String,reverseFillMask:Boolean,fillMask:[Boolean,String],unmaskedValue:Boolean};function qy(e,t,n,o){let a,s,r,i,l,u;const c=ae(null),d=ae(f());function h(){return e.autogrow===!0||["textarea","text","search","url","tel","password"].includes(e.type)}Ce(()=>e.type+e.autogrow,v),Ce(()=>e.mask,S=>{if(S!==void 0)m(d.value,!0);else{const E=O(d.value);v(),e.modelValue!==E&&t("update:modelValue",E)}}),Ce(()=>e.fillMask+e.reverseFillMask,()=>{c.value===!0&&m(d.value,!0)}),Ce(()=>e.unmaskedValue,()=>{c.value===!0&&m(d.value)});function f(){if(v(),c.value===!0){const S=b(O(e.modelValue));return e.fillMask!==!1?D(S):S}return e.modelValue}function p(S){if(S<a.length)return a.slice(-S);let E="",C=a;const y=C.indexOf(An);if(y!==-1){for(let A=S-C.length;A>0;A--)E+=An;C=C.slice(0,y)+E+C.slice(y)}return C}function v(){if(c.value=e.mask!==void 0&&e.mask.length!==0&&h(),c.value===!1){i=void 0,a="",s="";return}const S=Jh[e.mask]===void 0?e.mask:Jh[e.mask],E=typeof e.fillMask=="string"&&e.fillMask.length!==0?e.fillMask.slice(0,1):"_",C=E.replace(ep,"\\$&"),y=[],A=[],M=[];let F=e.reverseFillMask===!0,$="",W="";S.replace(Oy,(q,N,H,J,re)=>{if(J!==void 0){const Z=Jc[J];M.push(Z),W=Z.negate,F===!0&&(A.push("(?:"+W+"+)?("+Z.pattern+"+)?(?:"+W+"+)?("+Z.pattern+"+)?"),F=!1),A.push("(?:"+W+"+)?("+Z.pattern+")?")}else if(H!==void 0)$="\\"+(H==="\\"?"":H),M.push(H),y.push("([^"+$+"]+)?"+$+"?");else{const Z=N!==void 0?N:re;$=Z==="\\"?"\\\\\\\\":Z.replace(ep,"\\\\$&"),M.push(Z),y.push("([^"+$+"]+)?"+$+"?")}});const B=new RegExp("^"+y.join("")+"("+($===""?".":"[^"+$+"]")+"+)?"+($===""?"":"["+$+"]*")+"$"),T=A.length-1,V=A.map((q,N)=>N===0&&e.reverseFillMask===!0?new RegExp("^"+C+"*"+q):N===T?new RegExp("^"+q+"("+(W===""?".":W)+"+)?"+(e.reverseFillMask===!0?"$":C+"*")):new RegExp("^"+q));r=M,i=q=>{const N=B.exec(e.reverseFillMask===!0?q:q.slice(0,M.length+1));N!==null&&(q=N.slice(1).join(""));const H=[],J=V.length;for(let re=0,Z=q;re<J;re++){const ue=V[re].exec(Z);if(ue===null)break;Z=Z.slice(ue.shift().length),H.push(...ue)}return H.length!==0?H.join(""):q},a=M.map(q=>typeof q=="string"?q:An).join(""),s=a.split(An).join(E)}function m(S,E,C){const y=o.value,A=y.selectionEnd,M=y.value.length-A,F=O(S);E===!0&&v();const $=b(F),W=e.fillMask!==!1?D($):$,B=d.value!==W;y.value!==W&&(y.value=W),B===!0&&(d.value=W),document.activeElement===y&&Kt(()=>{if(W===s){const V=e.reverseFillMask===!0?s.length:0;y.setSelectionRange(V,V,"forward");return}if(C==="insertFromPaste"&&e.reverseFillMask!==!0){const V=y.selectionEnd;let q=A-1;for(let N=l;N<=q&&N<V;N++)a[N]!==An&&q++;x.right(y,q);return}if(["deleteContentBackward","deleteContentForward"].indexOf(C)!==-1){const V=e.reverseFillMask===!0?A===0?W.length>$.length?1:0:Math.max(0,W.length-(W===s?0:Math.min($.length,M)+1))+1:A;y.setSelectionRange(V,V,"forward");return}if(e.reverseFillMask===!0)if(B===!0){const V=Math.max(0,W.length-(W===s?0:Math.min($.length,M+1)));V===1&&A===1?y.setSelectionRange(V,V,"forward"):x.rightReverse(y,V)}else{const V=W.length-M;y.setSelectionRange(V,V,"backward")}else if(B===!0){const V=Math.max(0,a.indexOf(An),Math.min($.length,A)-1);x.right(y,V)}else{const V=A-1;x.right(y,V)}});const T=e.unmaskedValue===!0?O(W):W;String(e.modelValue)!==T&&(e.modelValue!==null||T!=="")&&n(T,!0)}function g(S,E,C){const y=b(O(S.value));E=Math.max(0,a.indexOf(An),Math.min(y.length,E)),l=E,S.setSelectionRange(E,C,"forward")}const x={left(S,E){const C=a.slice(E-1).indexOf(An)===-1;let y=Math.max(0,E-1);for(;y>=0;y--)if(a[y]===An){E=y,C===!0&&E++;break}if(y<0&&a[E]!==void 0&&a[E]!==An)return x.right(S,0);E>=0&&S.setSelectionRange(E,E,"backward")},right(S,E){const C=S.value.length;let y=Math.min(C,E+1);for(;y<=C;y++)if(a[y]===An){E=y;break}else a[y-1]===An&&(E=y);if(y>C&&a[E-1]!==void 0&&a[E-1]!==An)return x.left(S,C);S.setSelectionRange(E,E,"forward")},leftReverse(S,E){const C=p(S.value.length);let y=Math.max(0,E-1);for(;y>=0;y--)if(C[y-1]===An){E=y;break}else if(C[y]===An&&(E=y,y===0))break;if(y<0&&C[E]!==void 0&&C[E]!==An)return x.rightReverse(S,0);E>=0&&S.setSelectionRange(E,E,"backward")},rightReverse(S,E){const C=S.value.length,y=p(C),A=y.slice(0,E+1).indexOf(An)===-1;let M=Math.min(C,E+1);for(;M<=C;M++)if(y[M-1]===An){E=M,E>0&&A===!0&&E--;break}if(M>C&&y[E-1]!==void 0&&y[E-1]!==An)return x.leftReverse(S,C);S.setSelectionRange(E,E,"forward")}};function _(S){t("click",S),u=void 0}function k(S){if(t("keydown",S),M0(S)===!0||S.altKey===!0)return;const E=o.value,C=E.selectionStart,y=E.selectionEnd;if(S.shiftKey||(u=void 0),S.keyCode===37||S.keyCode===39){S.shiftKey&&u===void 0&&(u=E.selectionDirection==="forward"?C:y);const A=x[(S.keyCode===39?"right":"left")+(e.reverseFillMask===!0?"Reverse":"")];if(S.preventDefault(),A(E,u===C?y:C),S.shiftKey){const M=E.selectionStart;E.setSelectionRange(Math.min(u,M),Math.max(u,M),"forward")}}else S.keyCode===8&&e.reverseFillMask!==!0&&C===y?(x.left(E,C),E.setSelectionRange(E.selectionStart,y,"backward")):S.keyCode===46&&e.reverseFillMask===!0&&C===y&&(x.rightReverse(E,y),E.setSelectionRange(C,E.selectionEnd,"forward"))}function b(S){if(S==null||S==="")return"";if(e.reverseFillMask===!0)return z(S);const E=r;let C=0,y="";for(let A=0;A<E.length;A++){const M=S[C],F=E[A];if(typeof F=="string")y+=F,M===F&&C++;else if(M!==void 0&&F.regex.test(M))y+=F.transform!==void 0?F.transform(M):M,C++;else return y}return y}function z(S){const E=r,C=a.indexOf(An);let y=S.length-1,A="";for(let M=E.length-1;M>=0&&y!==-1;M--){const F=E[M];let $=S[y];if(typeof F=="string")A=F+A,$===F&&y--;else if($!==void 0&&F.regex.test($))do A=(F.transform!==void 0?F.transform($):$)+A,y--,$=S[y];while(C===M&&$!==void 0&&F.regex.test($));else return A}return A}function O(S){return typeof S!="string"||i===void 0?typeof S=="number"?i(""+S):S:i(S)}function D(S){return s.length-S.length<=0?S:e.reverseFillMask===!0&&S.length!==0?s.slice(0,-S.length)+S:S+s.slice(S.length)}return{innerValue:d,hasMask:c,moveCursorForPaste:g,updateMaskValue:m,onMaskedKeydown:k,onMaskedClick:_}}const mi={name:String};function Py(e){return I(()=>({type:"hidden",name:e.name,value:e.modelValue}))}function _u(e={}){return(t,n,o)=>{t[n](oe("input",{class:"hidden"+(o||""),...e.value}))}}function mv(e){return I(()=>e.name||e.for)}function $y(e,t){function n(){const o=e.modelValue;try{const a="DataTransfer"in window?new DataTransfer:"ClipboardEvent"in window?new ClipboardEvent("").clipboardData:void 0;return Object(o)===o&&("length"in o?Array.from(o):[o]).forEach(s=>{a.items.add(s)}),{files:a.files}}catch{return{files:void 0}}}return I(()=>{if(e.type==="file")return n()})}const Iy=/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uff9f\u4e00-\u9faf\u3400-\u4dbf]/,Dy=/[\u4e00-\u9fff\u3400-\u4dbf\u{20000}-\u{2a6df}\u{2a700}-\u{2b73f}\u{2b740}-\u{2b81f}\u{2b820}-\u{2ceaf}\uf900-\ufaff\u3300-\u33ff\ufe30-\ufe4f\uf900-\ufaff\u{2f800}-\u{2fa1f}]/u,By=/[\u3131-\u314e\u314f-\u3163\uac00-\ud7a3]/,Ny=/[a-z0-9_ -]$/i;function vv(e){return function(n){if(n.type==="compositionend"||n.type==="change"){if(n.target.qComposing!==!0)return;n.target.qComposing=!1,e(n)}else n.type==="compositionupdate"&&n.target.qComposing!==!0&&typeof n.data=="string"&&(qn.is.firefox===!0?Ny.test(n.data)===!1:Iy.test(n.data)===!0||Dy.test(n.data)===!0||By.test(n.data)===!0)===!0&&(n.target.qComposing=!0)}}const fr=Pt({name:"QInput",inheritAttrs:!1,props:{...xu,...Ey,...mi,modelValue:[String,Number,FileList],shadowText:String,type:{type:String,default:"text"},debounce:[String,Number],autogrow:Boolean,inputClass:[Array,String,Object],inputStyle:[Array,String,Object]},emits:[...W0,"paste","change","keydown","click","animationend"],setup(e,{emit:t,attrs:n}){const{proxy:o}=wt(),{$q:a}=o,s={};let r=NaN,i,l,u=null,c;const d=ae(null),h=mv(e),{innerValue:f,hasMask:p,moveCursorForPaste:v,updateMaskValue:m,onMaskedKeydown:g,onMaskedClick:x}=qy(e,t,$,d),_=$y(e),k=I(()=>Pl(f.value)),b=vv(M),z=H0({changeEvent:!0}),O=I(()=>e.type==="textarea"||e.autogrow===!0),D=I(()=>O.value===!0||["text","search","url","tel","password"].includes(e.type)),S=I(()=>{const N={...z.splitAttrs.listeners.value,onInput:M,onPaste:A,onChange:B,onBlur:T,onFocus:jo};return N.onCompositionstart=N.onCompositionupdate=N.onCompositionend=b,p.value===!0&&(N.onKeydown=g,N.onClick=x),e.autogrow===!0&&(N.onAnimationend=F),N}),E=I(()=>{const N={tabindex:0,"data-autofocus":e.autofocus===!0||void 0,rows:e.type==="textarea"?6:void 0,"aria-label":e.label,name:h.value,...z.splitAttrs.attributes.value,id:z.targetUid.value,maxlength:e.maxlength,disabled:e.disable===!0,readonly:e.readonly===!0};return O.value===!1&&(N.type=e.type),e.autogrow===!0&&(N.rows=1),N});Ce(()=>e.type,()=>{d.value&&(d.value.value=e.modelValue)}),Ce(()=>e.modelValue,N=>{if(p.value===!0){if(l===!0&&(l=!1,String(N)===r))return;m(N)}else f.value!==N&&(f.value=N,e.type==="number"&&s.hasOwnProperty("value")===!0&&(i===!0?i=!1:delete s.value));e.autogrow===!0&&Kt(W)}),Ce(()=>e.autogrow,N=>{N===!0?Kt(W):d.value!==null&&n.rows>0&&(d.value.style.height="auto")}),Ce(()=>e.dense,()=>{e.autogrow===!0&&Kt(W)});function C(){Gl(()=>{const N=document.activeElement;d.value!==null&&d.value!==N&&(N===null||N.id!==z.targetUid.value)&&d.value.focus({preventScroll:!0})})}function y(){d.value?.select()}function A(N){if(p.value===!0&&e.reverseFillMask!==!0){const H=N.target;v(H,H.selectionStart,H.selectionEnd)}t("paste",N)}function M(N){if(!N||!N.target)return;if(e.type==="file"){t("update:modelValue",N.target.files);return}const H=N.target.value;if(N.target.qComposing===!0){s.value=H;return}if(p.value===!0)m(H,!1,N.inputType);else if($(H),D.value===!0&&N.target===document.activeElement){const{selectionStart:J,selectionEnd:re}=N.target;J!==void 0&&re!==void 0&&Kt(()=>{N.target===document.activeElement&&H.indexOf(N.target.value)===0&&N.target.setSelectionRange(J,re)})}e.autogrow===!0&&W()}function F(N){t("animationend",N),W()}function $(N,H){c=()=>{u=null,e.type!=="number"&&s.hasOwnProperty("value")===!0&&delete s.value,e.modelValue!==N&&r!==N&&(r=N,H===!0&&(l=!0),t("update:modelValue",N),Kt(()=>{r===N&&(r=NaN)})),c=void 0},e.type==="number"&&(i=!0,s.value=N),e.debounce!==void 0?(u!==null&&clearTimeout(u),s.value=N,u=setTimeout(c,e.debounce)):c()}function W(){requestAnimationFrame(()=>{const N=d.value;if(N!==null){const H=N.parentNode.style,{scrollTop:J}=N,{overflowY:re,maxHeight:Z}=a.platform.is.firefox===!0?{}:window.getComputedStyle(N),ue=re!==void 0&&re!=="scroll";ue===!0&&(N.style.overflowY="hidden"),H.marginBottom=N.scrollHeight-1+"px",N.style.height="1px",N.style.height=N.scrollHeight+"px",ue===!0&&(N.style.overflowY=parseInt(Z,10)<N.scrollHeight?"auto":"hidden"),H.marginBottom="",N.scrollTop=J}})}function B(N){b(N),u!==null&&(clearTimeout(u),u=null),c?.(),t("change",N.target.value)}function T(N){N!==void 0&&jo(N),u!==null&&(clearTimeout(u),u=null),c?.(),i=!1,l=!1,delete s.value,e.type!=="file"&&setTimeout(()=>{d.value!==null&&(d.value.value=f.value!==void 0?f.value:"")})}function V(){return s.hasOwnProperty("value")===!0?s.value:f.value!==void 0?f.value:""}It(()=>{T()}),no(()=>{e.autogrow===!0&&W()}),Object.assign(z,{innerValue:f,fieldClass:I(()=>`q-${O.value===!0?"textarea":"input"}`+(e.autogrow===!0?" q-textarea--autogrow":"")),hasShadow:I(()=>e.type!=="file"&&typeof e.shadowText=="string"&&e.shadowText.length!==0),inputRef:d,emitValue:$,hasValue:k,floatingLabel:I(()=>k.value===!0&&(e.type!=="number"||isNaN(f.value)===!1)||Pl(e.displayValue)),getControl:()=>oe(O.value===!0?"textarea":"input",{ref:d,class:["q-field__native q-placeholder",e.inputClass],style:e.inputStyle,...E.value,...S.value,...e.type!=="file"?{value:V()}:_.value}),getShadowControl:()=>oe("div",{class:"q-field__native q-field__shadow absolute-bottom no-pointer-events"+(O.value===!0?"":" text-no-wrap")},[oe("span",{class:"invisible"},V()),oe("span",e.shadowText)])});const q=K0(z);return Object.assign(o,{focus:C,select:y,getNativeElement:()=>d.value}),yu(o,"nativeEl",()=>d.value),q}}),Fy=Pt({name:"QForm",props:{autofocus:Boolean,noErrorFocus:Boolean,noResetFocus:Boolean,greedy:Boolean,onSubmit:Function},emits:["reset","validationSuccess","validationError"],setup(e,{slots:t,emit:n}){const o=wt(),a=ae(null);let s=0;const r=[];function i(f){const p=typeof f=="boolean"?f:e.noErrorFocus!==!0,v=++s,m=(_,k)=>{n(`validation${_===!0?"Success":"Error"}`,k)},g=_=>{const k=_.validate();return typeof k.then=="function"?k.then(b=>({valid:b,comp:_}),b=>({valid:!1,comp:_,err:b})):Promise.resolve({valid:k,comp:_})};return(e.greedy===!0?Promise.all(r.map(g)).then(_=>_.filter(k=>k.valid!==!0)):r.reduce((_,k)=>_.then(()=>g(k).then(b=>{if(b.valid===!1)return Promise.reject(b)})),Promise.resolve()).catch(_=>[_])).then(_=>{if(_===void 0||_.length===0)return v===s&&m(!0),!0;if(v===s){const{comp:k,err:b}=_[0];if(b!==void 0&&console.error(b),m(!1,k),p===!0){const z=_.find(({comp:O})=>typeof O.focus=="function"&&T0(O.$)===!1);z!==void 0&&z.comp.focus()}}return!1})}function l(){s++,r.forEach(f=>{typeof f.resetValidation=="function"&&f.resetValidation()})}function u(f){f!==void 0&&un(f);const p=s+1;i().then(v=>{p===s&&v===!0&&(e.onSubmit!==void 0?n("submit",f):f?.target!==void 0&&typeof f.target.submit=="function"&&f.target.submit())})}function c(f){f!==void 0&&un(f),n("reset"),Kt(()=>{l(),e.autofocus===!0&&e.noResetFocus!==!0&&d()})}function d(){Gl(()=>{if(a.value===null)return;(a.value.querySelector("[autofocus][tabindex], [data-autofocus][tabindex]")||a.value.querySelector("[autofocus] [tabindex], [data-autofocus] [tabindex]")||a.value.querySelector("[autofocus], [data-autofocus]")||Array.prototype.find.call(a.value.querySelectorAll("[tabindex]"),p=>p.tabIndex!==-1))?.focus({preventScroll:!0})})}cs(Km,{bindComponent(f){r.push(f)},unbindComponent(f){const p=r.indexOf(f);p!==-1&&r.splice(p,1)}});let h=!1;return pr(()=>{h=!0}),Ll(()=>{h===!0&&e.autofocus===!0&&d()}),no(()=>{e.autofocus===!0&&d()}),Object.assign(o.proxy,{validate:i,resetValidation:l,submit:u,reset:c,focus:d,getValidationComponents:()=>r}),()=>oe("form",{class:"q-form",ref:a,onSubmit:u,onReset:c},Yt(t.default))}}),X0={left:!0,right:!0,up:!0,down:!0,horizontal:!0,vertical:!0},Vy=Object.keys(X0);X0.all=!0;function eu(e){const t={};for(const n of Vy)e[n]===!0&&(t[n]=!0);return Object.keys(t).length===0?X0:(t.horizontal===!0?t.left=t.right=!0:t.left===!0&&t.right===!0&&(t.horizontal=!0),t.vertical===!0?t.up=t.down=!0:t.up===!0&&t.down===!0&&(t.vertical=!0),t.horizontal===!0&&t.vertical===!0&&(t.all=!0),t)}const Ly=["INPUT","TEXTAREA"];function tu(e,t){return t.event===void 0&&e.target!==void 0&&e.target.draggable!==!0&&typeof t.handler=="function"&&Ly.includes(e.target.nodeName.toUpperCase())===!1&&(e.qClonedBy===void 0||e.qClonedBy.indexOf(t.uid)===-1)}function Gy(e){const t=[.06,6,50];return typeof e=="string"&&e.length&&e.split(":").forEach((n,o)=>{const a=parseFloat(n);a&&(t[o]=a)}),t}const Uy=R0({name:"touch-swipe",beforeMount(e,{value:t,arg:n,modifiers:o}){if(o.mouse!==!0&&qn.has.touch!==!0)return;const a=o.mouseCapture===!0?"Capture":"",s={handler:t,sensitivity:Gy(n),direction:eu(o),noop:A0,mouseStart(r){tu(r,s)&&Xm(r)&&(Mo(s,"temp",[[document,"mousemove","move",`notPassive${a}`],[document,"mouseup","end","notPassiveCapture"]]),s.start(r,!0))},touchStart(r){if(tu(r,s)){const i=r.target;Mo(s,"temp",[[i,"touchmove","move","notPassiveCapture"],[i,"touchcancel","end","notPassiveCapture"],[i,"touchend","end","notPassiveCapture"]]),s.start(r)}},start(r,i){qn.is.firefox===!0&&Yr(e,!0);const l=ir(r);s.event={x:l.left,y:l.top,time:Date.now(),mouse:i===!0,dir:!1}},move(r){if(s.event===void 0)return;if(s.event.dir!==!1){un(r);return}const i=Date.now()-s.event.time;if(i===0)return;const l=ir(r),u=l.left-s.event.x,c=Math.abs(u),d=l.top-s.event.y,h=Math.abs(d);if(s.event.mouse!==!0){if(c<s.sensitivity[1]&&h<s.sensitivity[1]){s.end(r);return}}else if(window.getSelection().toString()!==""){s.end(r);return}else if(c<s.sensitivity[2]&&h<s.sensitivity[2])return;const f=c/i,p=h/i;s.direction.vertical===!0&&c<h&&c<100&&p>s.sensitivity[0]&&(s.event.dir=d<0?"up":"down"),s.direction.horizontal===!0&&c>h&&h<100&&f>s.sensitivity[0]&&(s.event.dir=u<0?"left":"right"),s.direction.up===!0&&c<h&&d<0&&c<100&&p>s.sensitivity[0]&&(s.event.dir="up"),s.direction.down===!0&&c<h&&d>0&&c<100&&p>s.sensitivity[0]&&(s.event.dir="down"),s.direction.left===!0&&c>h&&u<0&&h<100&&f>s.sensitivity[0]&&(s.event.dir="left"),s.direction.right===!0&&c>h&&u>0&&h<100&&f>s.sensitivity[0]&&(s.event.dir="right"),s.event.dir!==!1?(un(r),s.event.mouse===!0&&(document.body.classList.add("no-pointer-events--children"),document.body.classList.add("non-selectable"),Al(),s.styleCleanup=v=>{s.styleCleanup=void 0,document.body.classList.remove("non-selectable");const m=()=>{document.body.classList.remove("no-pointer-events--children")};v===!0?setTimeout(m,50):m()}),s.handler({evt:r,touch:s.event.mouse!==!0,mouse:s.event.mouse,direction:s.event.dir,duration:i,distance:{x:c,y:h}})):s.end(r)},end(r){s.event!==void 0&&(Ba(s,"temp"),qn.is.firefox===!0&&Yr(e,!1),s.styleCleanup?.(!0),r!==void 0&&s.event.dir!==!1&&un(r),s.event=void 0)}};if(e.__qtouchswipe=s,o.mouse===!0){const r=o.mouseCapture===!0||o.mousecapture===!0?"Capture":"";Mo(s,"main",[[e,"mousedown","mouseStart",`passive${r}`]])}qn.has.touch===!0&&Mo(s,"main",[[e,"touchstart","touchStart",`passive${o.capture===!0?"Capture":""}`],[e,"touchmove","noop","notPassiveCapture"]])},updated(e,t){const n=e.__qtouchswipe;n!==void 0&&(t.oldValue!==t.value&&(typeof t.value!="function"&&n.end(),n.handler=t.value),n.direction=eu(t.modifiers))},beforeUnmount(e){const t=e.__qtouchswipe;t!==void 0&&(Ba(t,"main"),Ba(t,"temp"),qn.is.firefox===!0&&Yr(e,!1),t.styleCleanup?.(),delete e.__qtouchswipe)}});function jy(){let e=Object.create(null);return{getCache:(t,n)=>e[t]===void 0?e[t]=typeof n=="function"?n():n:e[t],setCache(t,n){e[t]=n},hasCache(t){return Object.hasOwnProperty.call(e,t)},clearCache(t){t!==void 0?delete e[t]:e=Object.create(null)}}}const Wy={name:{required:!0},disable:Boolean},tp={setup(e,{slots:t}){return()=>oe("div",{class:"q-panel scroll",role:"tabpanel"},Yt(t.default))}},Hy={modelValue:{required:!0},animated:Boolean,infinite:Boolean,swipeable:Boolean,vertical:Boolean,transitionPrev:String,transitionNext:String,transitionDuration:{type:[String,Number],default:300},keepAlive:Boolean,keepAliveInclude:[String,Array,RegExp],keepAliveExclude:[String,Array,RegExp],keepAliveMax:Number},Ky=["update:modelValue","beforeTransition","transition"];function Xy(){const{props:e,emit:t,proxy:n}=wt(),{getCache:o}=jy(),{registerTimeout:a}=di();let s,r;const i=ae(null),l={value:null};function u(M){const F=e.vertical===!0?"up":"left";D((n.$q.lang.rtl===!0?-1:1)*(M.direction===F?1:-1))}const c=I(()=>[[Uy,u,void 0,{horizontal:e.vertical!==!0,vertical:e.vertical,mouse:!0}]]),d=I(()=>e.transitionPrev||`slide-${e.vertical===!0?"down":"right"}`),h=I(()=>e.transitionNext||`slide-${e.vertical===!0?"up":"left"}`),f=I(()=>`--q-transition-duration: ${e.transitionDuration}ms`),p=I(()=>typeof e.modelValue=="string"||typeof e.modelValue=="number"?e.modelValue:String(e.modelValue)),v=I(()=>({include:e.keepAliveInclude,exclude:e.keepAliveExclude,max:e.keepAliveMax})),m=I(()=>e.keepAliveInclude!==void 0||e.keepAliveExclude!==void 0);Ce(()=>e.modelValue,(M,F)=>{const $=k(M)===!0?b(M):-1;r!==!0&&O($===-1?0:$<b(F)?-1:1),l.value!==$&&(l.value=$,t("beforeTransition",M,F),a(()=>{t("transition",M,F)},e.transitionDuration))});function g(){D(1)}function x(){D(-1)}function _(M){t("update:modelValue",M)}function k(M){return M!=null&&M!==""}function b(M){return s.findIndex(F=>F.props.name===M&&F.props.disable!==""&&F.props.disable!==!0)}function z(){return s.filter(M=>M.props.disable!==""&&M.props.disable!==!0)}function O(M){const F=M!==0&&e.animated===!0&&l.value!==-1?"q-transition--"+(M===-1?d.value:h.value):null;i.value!==F&&(i.value=F)}function D(M,F=l.value){let $=F+M;for(;$!==-1&&$<s.length;){const W=s[$];if(W!==void 0&&W.props.disable!==""&&W.props.disable!==!0){O(M),r=!0,t("update:modelValue",W.props.name),setTimeout(()=>{r=!1});return}$+=M}e.infinite===!0&&s.length!==0&&F!==-1&&F!==s.length&&D(M,M===-1?s.length:-1)}function S(){const M=b(e.modelValue);return l.value!==M&&(l.value=M),!0}function E(){const M=k(e.modelValue)===!0&&S()&&s[l.value];return e.keepAlive===!0?[oe(Z1,v.value,[oe(m.value===!0?o(p.value,()=>({...tp,name:p.value})):tp,{key:p.value,style:f.value},()=>M)])]:[oe("div",{class:"q-panel scroll",style:f.value,key:p.value,role:"tabpanel"},[M])]}function C(){if(s.length!==0)return e.animated===!0?[oe(ui,{name:i.value},E)]:E()}function y(M){return s=Q1(Yt(M.default,[])).filter(F=>F.props!==null&&F.props.slot===void 0&&k(F.props.name)===!0),s.length}function A(){return s}return Object.assign(n,{next:g,previous:x,goTo:_}),{panelIndex:l,panelDirectives:c,updatePanelsList:y,updatePanelIndex:S,getPanelContent:C,getEnabledPanels:z,getPanels:A,isValidPanelName:k,keepAliveProps:v,needsUniqueKeepAliveWrapper:m,goToPanelByOffset:D,goToPanel:_,nextPanel:g,previousPanel:x}}const oi=Pt({name:"QTabPanel",props:Wy,setup(e,{slots:t}){return()=>oe("div",{class:"q-tab-panel",role:"tabpanel"},Yt(t.default))}}),gv=Pt({name:"QTabPanels",props:{...Hy,...oo},emits:Ky,setup(e,{slots:t}){const n=wt(),o=ao(e,n.proxy.$q),{updatePanelsList:a,getPanelContent:s,panelDirectives:r}=Xy(),i=I(()=>"q-tab-panels q-panel-parent"+(o.value===!0?" q-tab-panels--dark q-dark":""));return()=>(a(t),bu("div",{class:i.value},s(),"pan",e.swipeable,()=>r.value))}});function af(e,t,n){const o=ir(e);let a,s=o.left-t.event.x,r=o.top-t.event.y,i=Math.abs(s),l=Math.abs(r);const u=t.direction;u.horizontal===!0&&u.vertical!==!0?a=s<0?"left":"right":u.horizontal!==!0&&u.vertical===!0?a=r<0?"up":"down":u.up===!0&&r<0?(a="up",i>l&&(u.left===!0&&s<0?a="left":u.right===!0&&s>0&&(a="right"))):u.down===!0&&r>0?(a="down",i>l&&(u.left===!0&&s<0?a="left":u.right===!0&&s>0&&(a="right"))):u.left===!0&&s<0?(a="left",i<l&&(u.up===!0&&r<0?a="up":u.down===!0&&r>0&&(a="down"))):u.right===!0&&s>0&&(a="right",i<l&&(u.up===!0&&r<0?a="up":u.down===!0&&r>0&&(a="down")));let c=!1;if(a===void 0&&n===!1){if(t.event.isFirst===!0||t.event.lastDir===void 0)return{};a=t.event.lastDir,c=!0,a==="left"||a==="right"?(o.left-=s,i=0,s=0):(o.top-=r,l=0,r=0)}return{synthetic:c,payload:{evt:e,touch:t.event.mouse!==!0,mouse:t.event.mouse===!0,position:o,direction:a,isFirst:t.event.isFirst,isFinal:n===!0,duration:Date.now()-t.event.time,distance:{x:i,y:l},offset:{x:s,y:r},delta:{x:o.left-t.event.lastX,y:o.top-t.event.lastY}}}}let Yy=0;const nu=R0({name:"touch-pan",beforeMount(e,{value:t,modifiers:n}){if(n.mouse!==!0&&qn.has.touch!==!0)return;function o(s,r){n.mouse===!0&&r===!0?un(s):(n.stop===!0&&jo(s),n.prevent===!0&&To(s))}const a={uid:"qvtp_"+Yy++,handler:t,modifiers:n,direction:eu(n),noop:A0,mouseStart(s){tu(s,a)&&Xm(s)&&(Mo(a,"temp",[[document,"mousemove","move","notPassiveCapture"],[document,"mouseup","end","passiveCapture"]]),a.start(s,!0))},touchStart(s){if(tu(s,a)){const r=s.target;Mo(a,"temp",[[r,"touchmove","move","notPassiveCapture"],[r,"touchcancel","end","passiveCapture"],[r,"touchend","end","passiveCapture"]]),a.start(s)}},start(s,r){if(qn.is.firefox===!0&&Yr(e,!0),a.lastEvt=s,r===!0||n.stop===!0){if(a.direction.all!==!0&&(r!==!0||a.modifiers.mouseAllDir!==!0&&a.modifiers.mousealldir!==!0)){const u=s.type.indexOf("mouse")!==-1?new MouseEvent(s.type,s):new TouchEvent(s.type,s);s.defaultPrevented===!0&&To(u),s.cancelBubble===!0&&jo(u),Object.assign(u,{qKeyEvent:s.qKeyEvent,qClickOutside:s.qClickOutside,qAnchorHandled:s.qAnchorHandled,qClonedBy:s.qClonedBy===void 0?[a.uid]:s.qClonedBy.concat(a.uid)}),a.initialEvent={target:s.target,event:u}}jo(s)}const{left:i,top:l}=ir(s);a.event={x:i,y:l,time:Date.now(),mouse:r===!0,detected:!1,isFirst:!0,isFinal:!1,lastX:i,lastY:l}},move(s){if(a.event===void 0)return;const r=ir(s),i=r.left-a.event.x,l=r.top-a.event.y;if(i===0&&l===0)return;a.lastEvt=s;const u=a.event.mouse===!0,c=()=>{o(s,u);let f;n.preserveCursor!==!0&&n.preservecursor!==!0&&(f=document.documentElement.style.cursor||"",document.documentElement.style.cursor="grabbing"),u===!0&&document.body.classList.add("no-pointer-events--children"),document.body.classList.add("non-selectable"),Al(),a.styleCleanup=p=>{if(a.styleCleanup=void 0,f!==void 0&&(document.documentElement.style.cursor=f),document.body.classList.remove("non-selectable"),u===!0){const v=()=>{document.body.classList.remove("no-pointer-events--children")};p!==void 0?setTimeout(()=>{v(),p()},50):v()}else p!==void 0&&p()}};if(a.event.detected===!0){a.event.isFirst!==!0&&o(s,a.event.mouse);const{payload:f,synthetic:p}=af(s,a,!1);f!==void 0&&(a.handler(f)===!1?a.end(s):(a.styleCleanup===void 0&&a.event.isFirst===!0&&c(),a.event.lastX=f.position.left,a.event.lastY=f.position.top,a.event.lastDir=p===!0?void 0:f.direction,a.event.isFirst=!1));return}if(a.direction.all===!0||u===!0&&(a.modifiers.mouseAllDir===!0||a.modifiers.mousealldir===!0)){c(),a.event.detected=!0,a.move(s);return}const d=Math.abs(i),h=Math.abs(l);d!==h&&(a.direction.horizontal===!0&&d>h||a.direction.vertical===!0&&d<h||a.direction.up===!0&&d<h&&l<0||a.direction.down===!0&&d<h&&l>0||a.direction.left===!0&&d>h&&i<0||a.direction.right===!0&&d>h&&i>0?(a.event.detected=!0,a.move(s)):a.end(s,!0))},end(s,r){if(a.event!==void 0){if(Ba(a,"temp"),qn.is.firefox===!0&&Yr(e,!1),r===!0)a.styleCleanup?.(),a.event.detected!==!0&&a.initialEvent!==void 0&&a.initialEvent.target.dispatchEvent(a.initialEvent.event);else if(a.event.detected===!0){a.event.isFirst===!0&&a.handler(af(s===void 0?a.lastEvt:s,a).payload);const{payload:i}=af(s===void 0?a.lastEvt:s,a,!0),l=()=>{a.handler(i)};a.styleCleanup!==void 0?a.styleCleanup(l):l()}a.event=void 0,a.initialEvent=void 0,a.lastEvt=void 0}}};if(e.__qtouchpan=a,n.mouse===!0){const s=n.mouseCapture===!0||n.mousecapture===!0?"Capture":"";Mo(a,"main",[[e,"mousedown","mouseStart",`passive${s}`]])}qn.has.touch===!0&&Mo(a,"main",[[e,"touchstart","touchStart",`passive${n.capture===!0?"Capture":""}`],[e,"touchmove","noop","notPassiveCapture"]])},updated(e,t){const n=e.__qtouchpan;n!==void 0&&(t.oldValue!==t.value&&(typeof value!="function"&&n.end(),n.handler=t.value),n.direction=eu(t.modifiers))},beforeUnmount(e){const t=e.__qtouchpan;t!==void 0&&(t.event!==void 0&&t.end(),Ba(t,"main"),Ba(t,"temp"),qn.is.firefox===!0&&Yr(e,!1),t.styleCleanup?.(),delete e.__qtouchpan)}}),np=Pt({name:"QSplitter",props:{...oo,modelValue:{type:Number,required:!0},reverse:Boolean,unit:{type:String,default:"%",validator:e=>["%","px"].includes(e)},limits:{type:Array,validator:e=>e.length!==2||typeof e[0]!="number"||typeof e[1]!="number"?!1:e[0]>=0&&e[0]<=e[1]},emitImmediately:Boolean,horizontal:Boolean,disable:Boolean,beforeClass:[Array,String,Object],afterClass:[Array,String,Object],separatorClass:[Array,String,Object],separatorStyle:[Array,String,Object]},emits:["update:modelValue"],setup(e,{slots:t,emit:n}){const{proxy:{$q:o}}=wt(),a=ao(e,o),s=ae(null),r={before:ae(null),after:ae(null)},i=I(()=>`q-splitter no-wrap ${e.horizontal===!0?"q-splitter--horizontal column":"q-splitter--vertical row"} q-splitter--${e.disable===!0?"disabled":"workable"}`+(a.value===!0?" q-splitter--dark":"")),l=I(()=>e.horizontal===!0?"height":"width"),u=I(()=>e.reverse!==!0?"before":"after"),c=I(()=>e.limits!==void 0?e.limits:e.unit==="%"?[10,90]:[50,1/0]);function d(b){return(e.unit==="%"?b:Math.round(b))+e.unit}const h=I(()=>({[u.value]:{[l.value]:d(e.modelValue)}}));let f,p,v,m,g;function x(b){if(b.isFirst===!0){const O=s.value.getBoundingClientRect()[l.value];f=e.horizontal===!0?"up":"left",p=e.unit==="%"?100:O,v=Math.min(p,c.value[1],Math.max(c.value[0],e.modelValue)),m=(e.reverse!==!0?1:-1)*(e.horizontal===!0?1:o.lang.rtl===!0?-1:1)*(e.unit==="%"?O===0?0:100/O:1),s.value.classList.add("q-splitter--active");return}if(b.isFinal===!0){g!==e.modelValue&&n("update:modelValue",g),s.value.classList.remove("q-splitter--active");return}const z=v+m*(b.direction===f?-1:1)*b.distance[e.horizontal===!0?"y":"x"];g=Math.min(p,c.value[1],Math.max(c.value[0],z)),r[u.value].value.style[l.value]=d(g),e.emitImmediately===!0&&e.modelValue!==g&&n("update:modelValue",g)}const _=I(()=>[[nu,x,void 0,{[e.horizontal===!0?"vertical":"horizontal"]:!0,prevent:!0,stop:!0,mouse:!0,mouseAllDir:!0}]]);function k(b,z){b<z[0]?n("update:modelValue",z[0]):b>z[1]&&n("update:modelValue",z[1])}return Ce(()=>e.modelValue,b=>{k(b,c.value)}),Ce(()=>e.limits,()=>{Kt(()=>{k(e.modelValue,c.value)})}),()=>{const b=[oe("div",{ref:r.before,class:["q-splitter__panel q-splitter__before"+(e.reverse===!0?" col":""),e.beforeClass],style:h.value.before},Yt(t.before)),oe("div",{class:["q-splitter__separator",e.separatorClass],style:e.separatorStyle,"aria-disabled":e.disable===!0?"true":void 0},[bu("div",{class:"q-splitter__separator-area absolute-full"},Yt(t.separator),"sep",e.disable!==!0,()=>_.value)]),oe("div",{ref:r.after,class:["q-splitter__panel q-splitter__after"+(e.reverse===!0?"":" col"),e.afterClass],style:h.value.after},Yt(t.after))];return oe("div",{class:i.value,ref:s},mr(t.default,b))}}});function op(e){if(e===!1)return 0;if(e===!0||e===void 0)return 1;const t=parseInt(e,10);return isNaN(t)?0:t}const bt=R0({name:"close-popup",beforeMount(e,{value:t}){const n={depth:op(t),handler(o){n.depth!==0&&setTimeout(()=>{const a=ry(e);a!==void 0&&iy(a,o,n.depth)})},handlerKey(o){Vl(o,13)===!0&&n.handler(o)}};e.__qclosepopup=n,e.addEventListener("click",n.handler),e.addEventListener("keyup",n.handlerKey)},updated(e,{value:t,oldValue:n}){t!==n&&(e.__qclosepopup.depth=op(t))},beforeUnmount(e){const t=e.__qclosepopup;e.removeEventListener("click",t.handler),e.removeEventListener("keyup",t.handlerKey),delete e.__qclosepopup}}),Qy={sdSphere:{args:{p:"vec3",r:"float"},returns:"float",body:"return length(p) - r;"},sdEllipsoid:{args:{p:"vec3",r:"vec3"},returns:"float",body:`float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / k1;`},sdBox:{args:{p:"vec3",b:"vec3"},returns:"float",body:`vec3 q = abs(p) - b;
  return length(max(q, vec3(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0);`},sdRoundBox:{args:{p:"vec3",b:"vec3",r:"float"},returns:"float",body:`vec3 q = abs(p) - b;
  return length(max(q, vec3(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r;`},sdBoxFrame:{args:{p:"vec3",b:"vec3",e:"float"},returns:"float",body:`vec3 q = abs(p) - b;
  vec3 w = abs(q + vec3(e)) - vec3(e);
  float d1 = length(max(vec3(q.x, w.y, w.z), vec3(0.0)))
             + min(max(q.x, max(w.y, w.z)), 0.0);
  float d2 = length(max(vec3(w.x, q.y, w.z), vec3(0.0)))
             + min(max(w.x, max(q.y, w.z)), 0.0);
  float d3 = length(max(vec3(w.x, w.y, q.z), vec3(0.0)))
             + min(max(w.x, max(w.y, q.z)), 0.0);
  return min(min(d1, d2), d3);`},sdGyroid:{args:{p:"vec3",h:"float"},returns:"float",body:"return abs(dot(sin(p), cos(p.zxy))) - h;"},sdTorus:{args:{p:"vec3",R:"float",r:"float"},returns:"float",body:`vec2 q = vec2(length(p.xz) - R, p.y);
  return length(q) - r;`},sdCappedTorus:{args:{p:"vec3",R:"float",r:"float",sincos:"vec2"},returns:"float",body:`vec3 q = vec3(abs(p.x), p.y, p.z);
  float k = (sincos.y * q.x > sincos.x * q.y)
            ? dot(q.xy, sincos)
            : length(q.xy);
  return sqrt(dot(q, q) + R * R - 2.0 * R * k) - r;`},sdLink:{args:{p:"vec3",R:"float",r:"float",le:"float"},returns:"float",body:`vec3 q = vec3(p.x, max(abs(p.y) - le, 0.0), p.z);
  return length(vec2(length(q.xy) - R, q.z)) - r;`},sdCapsule:{args:{p:"vec3",a:"vec3",b:"vec3",r:"float"},returns:"float",body:`vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;`},sdVerticalCapsule:{args:{p:"vec3",h:"float",r:"float"},returns:"float",body:`vec3 q = vec3(p.x, p.y - clamp(p.y, 0.0, h), p.z);
  return length(q) - r;`},sdCylinder:{args:{p:"vec3",a:"vec3",b:"vec3",r:"float"},returns:"float",body:`vec3 ba = b - a;
  vec3 pa = p - a;
  float baba = dot(ba, ba);
  float paba = dot(pa, ba);
  float x = length(pa * baba - ba * paba) - r * baba;
  float y = abs(paba - baba * 0.5) - baba * 0.5;
  float x2 = x * x;
  float y2 = y * y * baba;
  float d = x2 * step(0.0, x) + y2 * step(0.0, y);
  float d2 = (max(x, y) < 0.0) ? -min(x2, y2) : d;
  return sign(d2) * sqrt(abs(d2)) / baba;`},sdVerticalCylinder:{args:{p:"vec3",h:"float",r:"float"},returns:"float",body:`vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h);
  return min(max(d.x, d.y), 0.0) + length(max(d, vec2(0.0)));`},sdRoundedCylinder:{args:{p:"vec3",h:"float",r:"float",re:"float"},returns:"float",body:`vec2 d = vec2(length(p.xz) - 2.0 * r + re, abs(p.y) - h);
  return min(max(d.x, d.y), 0.0) + length(max(d, vec2(0.0))) - re;`},sdInfiniteCylinder:{args:{p:"vec3",c:"vec3"},returns:"float",body:"return length(p.xz - c.xy) - c.z;"},sdCone:{args:{p:"vec3",h:"float",sincos:"vec2"},returns:"float",body:`vec2 q = h * vec2(sincos.x / sincos.y, -1.0);
  vec2 w = vec2(length(p.xz), p.y);
  vec2 a = w - q * clamp(dot(w, q) / dot(q, q), 0.0, 1.0);
  vec2 b = w - q * vec2(clamp(w.x / q.x, 0.0, 1.0), 1.0);
  float k = sign(q.y);
  float d = min(dot(a, a), dot(b, b));
  float s = max(k * (w.x * q.y - w.y * q.x), k * (w.y - q.y));
  return sqrt(d) * sign(s);`},sdConeBound:{args:{p:"vec3",h:"float",sincos:"vec2"},returns:"float",body:"return max(dot(sincos.yx, vec2(length(p.xz), p.y)), -h - p.y);"},sdInfiniteCone:{args:{p:"vec3",sincos:"vec2"},returns:"float",body:`vec2 q = vec2(length(p.xz), -p.y);
  float d = length(q - sincos * max(dot(q, sincos), 0.0));
  return d * ((q.x * sincos.y - q.y * sincos.x > 0.0) ? 1.0 : -1.0);`},sdCappedVerticalCone:{args:{p:"vec3",h:"float",r1:"float",r2:"float"},returns:"float",body:`vec2 q = vec2(length(p.xz), p.y);
  vec2 k1 = vec2(r2, h);
  vec2 k2 = vec2(r2 - r1, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0 ? r2 : r1)), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot(k2, k2), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));`},sdCappedCone:{args:{p:"vec3",a:"vec3",b:"vec3",ra:"float",rb:"float"},returns:"float",body:`float rba = rb - ra;
  vec3 ba = b - a;
  float baba = dot(ba, ba);
  float papa = dot(p - a, p - a);
  float paba = dot(p - a, ba) / baba;
  float x = sqrt(papa - paba * paba * baba);
  float cax = max(0.0, x - (paba < 0.5 ? ra : rb));
  float cay = abs(paba - 0.5) - 0.5;
  float k = rba * rba + baba;
  float f = clamp((rba * (x - ra) + paba * baba) / k, 0.0, 1.0);
  float cbx = x - ra - f * rba;
  float cby = paba - f;
  float s = (cbx < 0.0 && cay < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(cax * cax + cay * cay * baba, cbx * cbx + cby * cby * baba));`},sdRoundVerticalCone:{args:{p:"vec3",h:"float",r1:"float",r2:"float"},returns:"float",body:`vec2 q = vec2(length(p.xz), p.y);
  float b = (r1 - r2) / h;
  float a = sqrt(1.0 - b * b);
  float k = dot(q, vec2(-b, a));
  if (k < 0.0) return length(q) - r1;
  if (k > a * h) return length(q - vec2(0.0, h)) - r2;
  return dot(q, vec2(a, b)) - r1;`},sdRoundCone:{args:{p:"vec3",a:"vec3",b:"vec3",r1:"float",r2:"float"},returns:"float",body:`vec3 ba = b - a;
  float l2 = dot(ba, ba);
  float rr = r1 - r2;
  float a2 = l2 - rr * rr;
  float il2 = 1.0 / l2;
  vec3 pa = p - a;
  float y = dot(pa, ba);
  float z = y - l2;
  vec3 w = pa * l2 - ba * y;
  float x2 = dot(w, w);
  float y2 = y * y * l2;
  float z2 = z * z * l2;
  float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k)
      return sqrt(x2 + z2) * il2 - r2;
  if (sign(y) * a2 * y2 < k)
      return sqrt(x2 + y2) * il2 - r1;
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;`},sdSolidAngle:{args:{p:"vec3",sincos:"vec2",r:"float"},returns:"float",body:`vec2 q = vec2(length(p.xz), p.y);
  float l = length(q) - r;
  float m = length(q - sincos * clamp(dot(q, sincos), 0.0, r));
  return max(l, m * sign(sincos.y * q.x - sincos.x * q.y));`},sdPlane:{args:{p:"vec3",n:"vec3",h:"float"},returns:"float",body:"return dot(p, n) + h;"},sdOctahedron:{args:{p:"vec3",s:"float"},returns:"float",body:`vec3 q = abs(p);
  float m = q.x + q.y + q.z - s;
  if (3.0 * q.x < m) {
    q = vec3(q.x, q.y, q.z);
  } else if (3.0 * q.y < m) {
    q = q.yzx;
  } else if (3.0 * q.z < m) {
    q = q.zxy;
  } else {
    return m * 0.57735027;
  }
  float k = clamp(0.5 * (q.z - q.y + s), 0.0, s);
  return length(vec3(q.x, q.y - s + k, q.z - k));`},sdOctahedronBound:{args:{p:"vec3",s:"float"},returns:"float",body:`vec3 q = abs(p);
  return (q.x + q.y + q.z - s) * 0.57735027;`},sdPyramid:{args:{p:"vec3",h:"float"},returns:"float",body:`float m2 = h * h + 0.25;
  vec2 xz = abs(p.xz);
  if (xz.y > xz.x) xz = xz.yx;
  xz -= 0.5;
  vec3 q = vec3(xz.y,
                h * p.y - 0.5 * xz.x,
                h * xz.x + 0.5 * p.y);
  float s = max(-q.x, 0.0);
  float t = clamp((q.y - 0.5 * xz.y) / (m2 + 0.25), 0.0, 1.0);
  float a = m2 * (q.x + s) * (q.x + s) + q.y * q.y;
  float b = m2 * (q.x + 0.5 * t) * (q.x + 0.5 * t)
            + (q.y - m2 * t) * (q.y - m2 * t);
  float d2 = min(a, b) * step(min(q.y, -q.x * m2 - q.y * 0.5), 0.0);
  return sqrt((d2 + q.z * q.z) / m2) * sign(max(q.z, -p.y));`},sdHexPrism:{args:{p:"vec3",h:"vec2"},returns:"float",body:`vec3 k = vec3(-0.8660254, 0.5, 0.57735);
  vec3 a = abs(p);
  vec2 v = a.xy - 2.0 * min(dot(k.xy, a.xy), 0.0) * k.xy;
  float d1 = length(v - vec2(
                 clamp(v.x, -k.z * h.x, k.z * h.x),
                 h.x)) * sign(v.y - h.x);
  float d2 = a.z - h.y;
  return min(max(d1, d2), 0.0) + length(max(vec2(d1, d2), vec2(0.0)));`},sdTriPrism:{args:{p:"vec3",h:"vec2"},returns:"float",body:`vec3 q = abs(p);
  return max(q.z - h.y,
             max(q.x * 0.866025 + p.y * 0.5,
                 -p.y) - 0.5 * h.x);`},sdBezier:{args:{p:"vec3",A:"vec3",B:"vec3",C:"vec3"},returns:"float",body:`vec3 a = B - A;
  vec3 b = A - 2.0 * B + C;
  vec3 c = 2.0 * a;
  vec3 d = A - p;
  float kk = 1.0 / dot(b, b);
  float kx = kk * dot(a, b);
  float ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
  float kz = kk * dot(d, a);
  float p1 = ky - kx * kx;
  float p3 = p1 * p1 * p1;
  float qv = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
  float h = qv * qv + 4.0 * p3;
  vec2 res;
  if (h >= 0.0) {
    h = sqrt(h);
    vec2 x = (vec2(h, -h) - qv) / 2.0;
    vec2 uv = sign(x) * pow(abs(x), vec2(1.0/3.0));
    float t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
    vec3 f = d + (c + b * t) * t;
    res = vec2(dot(f, f), t);
  } else {
    float z = sqrt(-p1);
    float v = acos(qv / (p1 * z * 2.0)) / 3.0;
    float m = cos(v);
    float n = sin(v) * 1.732050808;
    vec2 ts = clamp(vec2(2.0*m, -n - m) * z - kx,
                    vec2(0.0), vec2(1.0));
    vec3 f0 = d + (c + b * ts.x) * ts.x;
    float d0 = dot(f0, f0);
    res = vec2(d0, ts.x);
    vec3 f1 = d + (c + b * ts.y) * ts.y;
    float d1 = dot(f1, f1);
    if (d1 < res.x) res = vec2(d1, ts.y);
  }
  return res.x;`},udTriangle:{args:{p:"vec3",a:"vec3",b:"vec3",c:"vec3"},returns:"float",body:`vec3 ba = b - a; vec3 pa = p - a;
  vec3 cb = c - b; vec3 pb = p - b;
  vec3 ac = a - c; vec3 pc = p - c;
  vec3 nor = cross(ba, ac);
  vec3 d1 = ba * clamp(dot(ba, pa) / dot(ba, ba), 0.0, 1.0) - pa;
  vec3 d2 = cb * clamp(dot(cb, pb) / dot(cb, cb), 0.0, 1.0) - pb;
  vec3 d3 = ac * clamp(dot(ac, pc) / dot(ac, ac), 0.0, 1.0) - pc;
  float k0 = min(min(dot(d1, d1), dot(d2, d2)), dot(d3, d3));
  float k1 = dot(nor, pa) * dot(nor, pa) / dot(nor, nor);
  float t = sign(dot(cross(ba, nor), pa))
          + sign(dot(cross(cb, nor), pb))
          + sign(dot(cross(ac, nor), pc));
  return sqrt((t < 2.0) ? k0 : k1);`},sdBunny:{args:{p:"vec3"},returns:"float",body:`//sdf is undefined outside the unit sphere, uncomment to witness the abominations
    if (length(p) > 1.) {
        return length(p)-.8;
    }
    //neural networks can be really compact... when they want to be
    vec4 f00=sin(p.y*vec4(-3.02,1.95,-3.42,-.60)+p.z*vec4(3.08,.85,-2.25,-.24)-p.x*vec4(-.29,1.16,-3.74,2.89)+vec4(-.71,4.50,-3.24,-3.50));
    vec4 f01=sin(p.y*vec4(-.40,-3.61,3.23,-.14)+p.z*vec4(-.36,3.64,-3.91,2.66)-p.x*vec4(2.90,-.54,-2.75,2.71)+vec4(7.02,-5.41,-1.12,-7.41));
    vec4 f02=sin(p.y*vec4(-1.77,-1.28,-4.29,-3.20)+p.z*vec4(-3.49,-2.81,-.64,2.79)-p.x*vec4(3.15,2.14,-3.85,1.83)+vec4(-2.07,4.49,5.33,-2.17));
    vec4 f03=sin(p.y*vec4(-.49,.68,3.05,.42)+p.z*vec4(-2.87,.78,3.78,-3.41)-p.x*vec4(-2.65,.33,.07,-.64)+vec4(-3.24,-5.90,1.14,-4.71));
    vec4 f10=sin(mat4(-.34,.06,-.59,-.76,.10,-.19,-.12,.44,.64,-.02,-.26,.15,-.16,.21,.91,.15)*f00+
        mat4(.01,.54,-.77,.11,.06,-.14,.43,.51,-.18,.08,.39,.20,.33,-.49,-.10,.19)*f01+
        mat4(.27,.22,.43,.53,.18,-.17,.23,-.64,-.14,.02,-.10,.16,-.13,-.06,-.04,-.36)*f02+
        mat4(-.13,.29,-.29,.08,1.13,.02,-.83,.32,-.32,.04,-.31,-.16,.14,-.03,-.20,.39)*f03+
        vec4(.73,-4.28,-1.56,-1.80))/1.0+f00;
    vec4 f11=sin(mat4(-1.11,.55,-.12,-1.00,.16,.15,-.30,.31,-.01,.01,.31,-.42,-.29,.38,-.04,.71)*f00+
        mat4(.96,-.02,.86,.52,-.14,.60,.44,.43,.02,-.15,-.49,-.05,-.06,-.25,-.03,-.22)*f01+
        mat4(.52,.44,-.05,-.11,-.56,-.10,-.61,-.40,-.04,.55,.32,-.07,-.02,.28,.26,-.49)*f02+
        mat4(.02,-.32,.06,-.17,-.59,.00,-.24,.60,-.06,.13,-.21,-.27,-.12,-.14,.58,-.55)*f03+
        vec4(-2.24,-3.48,-.80,1.41))/1.0+f01;
    vec4 f12=sin(mat4(.44,-.06,-.79,-.46,.05,-.60,.30,.36,.35,.12,.02,.12,.40,-.26,.63,-.21)*f00+
        mat4(-.48,.43,-.73,-.40,.11,-.01,.71,.05,-.25,.25,-.28,-.20,.32,-.02,-.84,.16)*f01+
        mat4(.39,-.07,.90,.36,-.38,-.27,-1.86,-.39,.48,-.20,-.05,.10,-.00,-.21,.29,.63)*f02+
        mat4(.46,-.32,.06,.09,.72,-.47,.81,.78,.90,.02,-.21,.08,-.16,.22,.32,-.13)*f03+
        vec4(3.38,1.20,.84,1.41))/1.0+f02;
    vec4 f13=sin(mat4(-.41,-.24,-.71,-.25,-.24,-.75,-.09,.02,-.27,-.42,.02,.03,-.01,.51,-.12,-1.24)*f00+
        mat4(.64,.31,-1.36,.61,-.34,.11,.14,.79,.22,-.16,-.29,-.70,.02,-.37,.49,.39)*f01+
        mat4(.79,.47,.54,-.47,-1.13,-.35,-1.03,-.22,-.67,-.26,.10,.21,-.07,-.73,-.11,.72)*f02+
        mat4(.43,-.23,.13,.09,1.38,-.63,1.57,-.20,.39,-.14,.42,.13,-.57,-.08,-.21,.21)*f03+
        vec4(-.34,-3.28,.43,-.52))/1.0+f03;
    f00=sin(mat4(-.72,.23,-.89,.52,.38,.19,-.16,-.88,.26,-.37,.09,.63,.29,-.72,.30,-.95)*f10+
        mat4(-.22,-.51,-.42,-.73,-.32,.00,-1.03,1.17,-.20,-.03,-.13,-.16,-.41,.09,.36,-.84)*f11+
        mat4(-.21,.01,.33,.47,.05,.20,-.44,-1.04,.13,.12,-.13,.31,.01,-.34,.41,-.34)*f12+
        mat4(-.13,-.06,-.39,-.22,.48,.25,.24,-.97,-.34,.14,.42,-.00,-.44,.05,.09,-.95)*f13+
        vec4(.48,.87,-.87,-2.06))/1.4+f10;
    f01=sin(mat4(-.27,.29,-.21,.15,.34,-.23,.85,-.09,-1.15,-.24,-.05,-.25,-.12,-.73,-.17,-.37)*f10+
        mat4(-1.11,.35,-.93,-.06,-.79,-.03,-.46,-.37,.60,-.37,-.14,.45,-.03,-.21,.02,.59)*f11+
        mat4(-.92,-.17,-.58,-.18,.58,.60,.83,-1.04,-.80,-.16,.23,-.11,.08,.16,.76,.61)*f12+
        mat4(.29,.45,.30,.39,-.91,.66,-.35,-.35,.21,.16,-.54,-.63,1.10,-.38,.20,.15)*f13+
        vec4(-1.72,-.14,1.92,2.08))/1.4+f11;
    f02=sin(mat4(1.00,.66,1.30,-.51,.88,.25,-.67,.03,-.68,-.08,-.12,-.14,.46,1.15,.38,-.10)*f10+
        mat4(.51,-.57,.41,-.09,.68,-.50,-.04,-1.01,.20,.44,-.60,.46,-.09,-.37,-1.30,.04)*f11+
        mat4(.14,.29,-.45,-.06,-.65,.33,-.37,-.95,.71,-.07,1.00,-.60,-1.68,-.20,-.00,-.70)*f12+
        mat4(-.31,.69,.56,.13,.95,.36,.56,.59,-.63,.52,-.30,.17,1.23,.72,.95,.75)*f13+
        vec4(-.90,-3.26,-.44,-3.11))/1.4+f12;
    f03=sin(mat4(.51,-.98,-.28,.16,-.22,-.17,-1.03,.22,.70,-.15,.12,.43,.78,.67,-.85,-.25)*f10+
        mat4(.81,.60,-.89,.61,-1.03,-.33,.60,-.11,-.06,.01,-.02,-.44,.73,.69,1.02,.62)*f11+
        mat4(-.10,.52,.80,-.65,.40,-.75,.47,1.56,.03,.05,.08,.31,-.03,.22,-1.63,.07)*f12+
        mat4(-.18,-.07,-1.22,.48,-.01,.56,.07,.15,.24,.25,-.09,-.54,.23,-.08,.20,.36)*f13+
        vec4(-1.11,-4.28,1.02,-.23))/1.4+f13;
    return dot(f00,vec4(.09,.12,-.07,-.03))+dot(f01,vec4(-.04,.07,-.08,.05))+
        dot(f02,vec4(-.01,.06,-.02,.07))+dot(f03,vec4(-.05,.07,.03,.04))-0.16;`},opUnion:{args:{d1:"float",d2:"float"},returns:"float",body:"return min(d1, d2);"},opSubtract:{args:{d1:"float",d2:"float"},returns:"float",body:"return max(d1, -d2);"},opIntersect:{args:{d1:"float",d2:"float"},returns:"float",body:"return max(d1, d2);"},opChamferUnion:{args:{d1:"float",d2:"float",r:"float"},returns:"float",body:"return min(min(d1, d2), (d1 - r + d2) * 0.5);"},opChamferSubtract:{args:{d1:"float",d2:"float",r:"float"},returns:"float",body:"return max(max(d1, -d2), (d1 + r - d2) * 0.5);"},opChamferIntersect:{args:{d1:"float",d2:"float",r:"float"},returns:"float",body:"return max(max(d1, d2), (d1 + r + d2) * 0.5);"},opSmoothUnion:{args:{d1:"float",d2:"float",k:"float"},returns:"float",body:`float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return mix(d2, d1, h) - k * h * (1.0 - h);`},opSmoothSubtract:{args:{d1:"float",d2:"float",k:"float"},returns:"float",body:`float h = clamp(0.5 - 0.5 * (d1 + d2) / k, 0.0, 1.0);
  return mix(d1, -d2, h) + k * h * (1.0 - h);`},opSmoothIntersect:{args:{d1:"float",d2:"float",k:"float"},returns:"float",body:`float h = clamp(0.5 - 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return mix(d2, d1, h) + k * h * (1.0 - h);`},opDisplace:{args:{d1:"float",d2:"float"},returns:"float",body:"return d1 + d2;"},opTwist:{args:{p:"vec3",k:"float"},returns:"vec3",body:`float s = sin(k * p.y);
  float c = cos(k * p.y);
  mat2 m = mat2(c, s, -s, c);
  return vec3(m * p.xz, p.y);`},opCheapBend:{args:{p:"vec3",k:"float"},returns:"vec3",body:`float s = sin(k * p.x);
  float c = cos(k * p.x);
  mat2 m = mat2(c, s, -s, c);
  return vec3(m * p.xy, p.z);`},opTranslate:{args:{p:"vec3",t:"vec3"},returns:"vec3",body:"return p - t;"},op90RotateX:{args:{p:"vec3"},returns:"vec3",body:"return vec3(p.x, p.z, -p.y);"},op90RotateY:{args:{p:"vec3"},returns:"vec3",body:"return vec3(-p.z, p.y, p.x);"},op90RotateZ:{args:{p:"vec3"},returns:"vec3",body:"return vec3(p.y, -p.x, p.z);"},opRotateX:{args:{p:"vec3",a:"float"},returns:"vec3",body:`float s = sin(a), c = cos(a);
  return vec3(p.x, c*p.y + s*p.z, -s*p.y + c*p.z);`},opRotateY:{args:{p:"vec3",a:"float"},returns:"vec3",body:`float s = sin(a), c = cos(a);
  return vec3(c*p.x - s*p.z, p.y, s*p.x + c*p.z);`},opRotateZ:{args:{p:"vec3",a:"float"},returns:"vec3",body:`float s = sin(a), c = cos(a);
  return vec3(c*p.x + s*p.y, -s*p.x + c*p.y, p.z);`},opRotateE:{args:{p:"vec3",e:"vec3",a:"float"},returns:"vec3",body:`float c = cos(a);
  return dot(e, p)*(1.0-c)*e - cross(e,p)*sin(a) + c*p;`},opScale:{args:{p:"vec3",s:"float"},returns:"vec3",body:"return p / s;"},opTransform:{args:{p:"vec3",transform:"mat4"},returns:"vec3",body:`vec4 q = transform * vec4(p, 1.0);
  return q.xyz;`},opSymmetryX:{args:{p:"vec3"},returns:"vec3",body:"return vec3(abs(p.x), p.y, p.z);"},opSymmetryY:{args:{p:"vec3"},returns:"vec3",body:"return vec3(p.x, abs(p.y), p.z);"},opSymmetryZ:{args:{p:"vec3"},returns:"vec3",body:"return vec3(p.x, p.y, abs(p.z));"},opInfArray:{args:{p:"vec3",c:"vec3"},returns:"vec3",body:"return p - c * round(p / c);"},opLimArray:{args:{p:"vec3",c:"float",lim:"vec3"},returns:"vec3",body:"return p - c * clamp(round(p / c), -lim, lim);"},opElongate:{args:{p:"vec3",h:"vec3"},returns:"vec3",body:"return p - clamp(p, -h, h);"},opElongateCorrect:{args:{p:"vec3",h:"vec3"},returns:"vec4",body:`vec3 q = abs(p) - h;
  vec3 sgn = 2.0 * step(vec3(0.0), p) - vec3(1.0);
  float w = min(max(q.x, max(q.y, q.z)), 0.0);
  return vec4(sgn * max(q, vec3(0.0)), w);`},opRound:{args:{d:"float",r:"float"},returns:"float",body:"return d - r;"},opOnion:{args:{d:"float",thickness:"float"},returns:"float",body:"return abs(d) - thickness;"},opExtrusion:{args:{d:"float",z:"float",h:"float"},returns:"float",body:`vec2 w = vec2(d, abs(z) - h);
  return min(max(w.x, w.y), 0.0) + length(max(w, vec2(0.0)));`},opRevolution:{args:{p:"vec3",o:"float"},returns:"vec2",body:"return vec2(length(p.xz) - o, p.y);"},length4:{args:{p:"vec3"},returns:"float",body:`vec3 q = p * p;
  q = q * q;
  return sqrt(sqrt(q.x + q.y + q.z));`},length6:{args:{p:"vec3"},returns:"float",body:`vec3 q = p * p * p;
  q = q * q;
  return pow(q.x + q.y + q.z, 1.0/6.0);`},length8:{args:{p:"vec3"},returns:"float",body:`vec3 q = p * p;
  q = q * q;
  q = q * q;
  return pow(q.x + q.y + q.z, 1.0/8.0);`}};let Jo={DISTANCE_FUNCTIONS:{sdSphere:{title:"Sphere",fn_name:"sdSphere",extra_info:"exact",args:{p:"vec3f",r:"f32"},returns:"f32",body:"return length(p) - r;",thumb:""},sdEllipsoid:{title:"Ellipsoid",fn_name:"sdEllipsoid",extra_info:"bound (not exact)",args:{p:"vec3f",r:"vec3f"},returns:"f32",body:`let k0 = length(p / r);
  let k1 = length(p / (r * r));
  return k0 * (k0 - 1.) / k1;`,thumb:""},sdBox:{title:"Box",fn_name:"sdBox",extra_info:"exact",args:{p:"vec3f",b:"vec3f"},returns:"f32",body:`let q = abs(p) - b;
  return length(max(q, vec3f(0.))) + min(max(q.x, max(q.y, q.z)), 0.);`,thumb:""},sdRoundBox:{title:"Round Box",fn_name:"sdRoundBox",extra_info:"exact",args:{p:"vec3f",b:"vec3f",r:"f32"},returns:"f32",body:`let q = abs(p) - b;
  return length(max(q, vec3f(0.))) + min(max(q.x,max(q.y, q.z)), 0.) - r;`,thumb:""},sdBoxFrame:{title:"Box Frame",fn_name:"sdBoxFrame",extra_info:"exact",args:{p:"vec3f",b:"vec3f",e:"f32"},returns:"f32",body:`let q = abs(p) - b;
  let w = abs(q + e) - e;
  return min(min(
      length(max(vec3f(q.x, w.y, w.z), vec3f(0.))) + min(max(q.x, max(w.y, w.z)), 0.),
      length(max(vec3f(w.x, q.y, w.z), vec3f(0.))) + min(max(w.x, max(q.y, w.z)), 0.)),
      length(max(vec3f(w.x, w.y, q.z), vec3f(0.))) + min(max(w.x, max(w.y, q.z)), 0.));`,thumb:""},sdGyroid:{title:"Gyroid",fn_name:"sdGyroid",extra_info:"bound",args:{p:"vec3f",h:"f32"},returns:"f32",body:"return abs(dot(sin(p), cos(p.zxy))) - h;",thumb:""},sdTorus:{title:"Torus",fn_name:"sdTorus",extra_info:"exact",args:{p:"vec3f",R:"f32",r:"f32"},returns:"f32",body:`let q = vec2f(length(p.xz) - R, p.y);
  return length(q) - r;`,thumb:""},sdCappedTorus:{title:"Capped Torus",fn_name:"sdCappedTorus",extra_info:"exact",args:{p:"vec3f",R:"f32",r:"f32",sincos:"vec2f"},returns:"f32",body:`let q = vec3f(abs(p.x), p.y, p.z);
  let k = select(length(q.xy), dot(q.xy, sincos), sincos.y * q.x > sincos.x * q.y);
  return sqrt(dot(q, q) + R * R - 2. * R * k) - r;`,thumb:""},sdLink:{title:"Link",fn_name:"sdLink",extra_info:"exact",args:{p:"vec3f",R:"f32",r:"f32",le:"f32"},returns:"f32",body:`let q = vec3f(p.x, max(abs(p.y) - le, 0.), p.z);
  return length(vec2f(length(q.xy) - R, q.z)) - r;`,thumb:""},sdCapsule:{title:"Capsule / Line",fn_name:"sdCapsule",extra_info:"exact",args:{p:"vec3f",a:"vec3f",b:"vec3f",r:"f32"},returns:"f32",body:`let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.);
  return length(pa - ba * h) - r;`,thumb:""},sdVerticalCapsule:{title:"Vertical Capsule / Line",fn_name:"sdVerticalCapsule",extra_info:"exact",args:{p:"vec3f",h:"f32",r:"f32"},returns:"f32",body:`let q = vec3f(p.x, p.y - clamp(p.y, 0., h), p.z);
  return length(q) - r;`,thumb:""},sdCylinder:{title:"Cylinder",fn_name:"sdCylinder",extra_info:"exact",args:{p:"vec3f",a:"vec3f",b:"vec3f",r:"f32"},returns:"f32",body:`let ba = b - a;
  let pa = p - a;
  let baba = dot(ba, ba);
  let paba = dot(pa, ba);
  let x = length(pa * baba - ba * paba) - r * baba;
  let y = abs(paba - baba * 0.5) - baba * 0.5;
  let x2 = x * x;
  let y2 = y * y * baba;
  let d = x2 * step(0., x) + y2 * step(0., y);
  let d2 = select(d, -min(x2, y2), max(x, y) < 0.);
  return sign(d2) * sqrt(abs(d2)) / baba;`,thumb:""},sdVerticalCylinder:{title:"Vertical Cylinder",fn_name:"sdVerticalCylinder",extra_info:"exact",args:{p:"vec3f",h:"f32",r:"f32"},returns:"f32",body:`let d = abs(vec2f(length(p.xz), p.y)) - vec2f(r, h);
  return min(max(d.x, d.y), 0.) + length(max(d, vec2f(0.)));`,thumb:""},sdRoundedCylinder:{title:"Rounded Cylinder",fn_name:"sdRoundedCylinder",extra_info:"exact",args:{p:"vec3f",h:"f32",r:"f32",re:"f32"},returns:"f32",body:`let d = vec2f(length(p.xz) - 2. * r + re, abs(p.y) - h);
  return min(max(d.x, d.y), 0.) + length(max(d, vec2f(0.))) - re;`,thumb:""},sdInfiniteCylinder:{title:"Infinite Cylinder",fn_name:"sdInfiniteCylinder",extra_info:"exact",args:{p:"vec3f",c:"vec3f"},returns:"f32",body:"return length(p.xz - c.xy) - c.z;",thumb:""},sdCone:{title:"Cone",fn_name:"sdCone",extra_info:"exact",args:{p:"vec3f",h:"f32",sincos:"vec2f"},returns:"f32",body:`// Alternatively pass q instead of (sin(alpha), cos(alpha))
  let q = h * vec2f(sincos.x / sincos.y, -1.);
  let w = vec2f(length(p.xz), p.y);
  let a = w - q * clamp(dot(w,q) / dot(q,q), 0., 1.);
  let b = w - q * vec2f(clamp(w.x / q.x, 0., 1.), 1.);
  let k = sign(q.y);
  let d = min(dot(a, a), dot(b, b));
  let s = max(k * (w.x * q.y - w.y * q.x), k * (w.y - q.y));
  return sqrt(d) * sign(s);`,thumb:""},sdConeBound:{title:"Cone",fn_name:"sdConeBound",extra_info:"bound (not exact)",args:{p:"vec3f",h:"f32",sincos:"vec2f"},returns:"f32",body:"return max(dot(sincos.yx, vec2f(length(p.xz), p.y)), -h - p.y);",thumb:""},sdInfiniteCone:{title:"Infinite Cone",fn_name:"sdInfiniteCone",extra_info:"exact",args:{p:"vec3f",sincos:"vec2f"},returns:"f32",body:`let q = vec2f(length(p.xz), -p.y);
  let d = length(q - sincos * max(dot(q, sincos), 0.));
  return d * select(-1., 1., q.x * sincos.y - q.y * sincos.x > 0.0);`,thumb:""},sdCappedVerticalCone:{title:"Capped Vertical Cone",fn_name:"sdCappedVerticalCone",extra_info:"exact",args:{p:"vec3f",h:"f32",r1:"f32",r2:"f32"},returns:"f32",body:`let q = vec2f(length(p.xz), p.y);
  let k1 = vec2f(r2, h);
  let k2 = vec2f(r2 - r1, 2. * h);
  let ca = vec2f(q.x - min(q.x, select(r2, r1, q.y < 0.)), abs(q.y) - h);
  let cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot(k2, k2), 0., 1.);
  let s = select(1., -1., cb.x < 0. && ca.y < 0.);
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));`,thumb:""},sdCappedCone:{title:"Capped Cone",fn_name:"sdCappedCone",extra_info:"exact",args:{p:"vec3f",a:"vec3f",b:"vec3f",ra:"f32",rb:"f32"},returns:"f32",body:`let rba = rb - ra;
  let baba = dot(b - a, b - a);
  let papa = dot(p - a, p - a);
  let paba = dot(p - a, b - a) / baba;
  let x = sqrt(papa - paba * paba * baba);
  let cax = max(0.0, x - select(rb, ra, paba < 0.5));
  let cay = abs(paba - 0.5) - 0.5;
  let k = rba * rba + baba;
  let f = clamp((rba * (x - ra) + paba * baba) / k, 0.0, 1.0);
  let cbx = x - ra - f * rba;
  let cby = paba - f;
  let s = select(1., -1., cbx < 0.0 && cay < 0.0);
  return s * sqrt(min(cax * cax + cay * cay * baba, cbx * cbx + cby * cby * baba));`,thumb:""},sdRoundVerticalCone:{title:"Round Vertical cone",fn_name:"sdRoundVerticalCone",extra_info:"exact",args:{p:"vec3f",h:"f32",r1:"f32",r2:"f32"},returns:"f32",body:`let q = vec2f(length(p.xz), p.y);
  let b = (r1 - r2) / h;
  let a = sqrt(1. - b * b);
  let k = dot(q, vec2f(-b, a));
  if (k < 0.) { return length(q) - r1; }
  if (k > a * h) { return length(q - vec2f(0., h)) - r2; }
  return dot(q, vec2f(a, b)) - r1;`,thumb:""},sdRoundCone:{title:"Round cone",fn_name:"sdRoundCone",extra_info:"exact",args:{p:"vec3f",a:"vec3f",b:"vec3f",r1:"f32",r2:"f32"},returns:"f32",body:`let ba = b - a;
  let l2 = dot(ba, ba);
  let rr = r1 - r2;
  let a2 = l2 - rr * rr;
  let pa = p - a;
  if (a2 <= 0.) { return min(length(pa) - r1, length(p - b) - r2); }
  let il2 = 1. / l2;

  let y = dot(pa, ba);
  let z = y - l2;
  let w = pa * l2 - ba * y;
  let x2 = dot(w, w);
  let y2 = y * y * l2;
  let z2 = z * z * l2;

  let k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) { return sqrt(x2 + z2) * il2 - r2; }
  if (sign(y) * a2 * y2 < k) { return sqrt(x2 + y2) * il2 - r1; }
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;`,thumb:""},sdSolidAngle:{title:"Solid Angle",fn_name:"sdSolidAngle",extra_info:"exact",args:{p:"vec3f",sincos:"vec2f",r:"f32"},returns:"f32",body:`let q = vec2f(length(p.xz), p.y);
  let l = length(q) - r;
  let m = length(q - sincos * clamp(dot(q, sincos), 0., r));
  return max(l, m * sign(sincos.y * q.x - sincos.x * q.y));`,thumb:""},sdPlane:{title:"Plane",fn_name:"sdPlane",extra_info:"exact",args:{p:"vec3f",n:"vec3f",h:"f32"},returns:"f32",body:`// n must be normalized
  return dot(p, n) + h;`,thumb:""},sdOctahedron:{title:"Octahedron",fn_name:"sdOctahedron",extra_info:"exact",args:{p:"vec3f",s:"f32"},returns:"f32",body:`var q: vec3f = abs(p);
  let m = q.x + q.y + q.z - s;
  if (3. * q.x < m) {q = q.xyz;}
  else {if (3. * q.y < m) {q = q.yzx;}
        else {if (3. * q.z < m) {q = q.zxy;}
              else {return m * 0.57735027;}}}
  let k = clamp(0.5 * (q.z - q.y + s), 0., s);
  return length(vec3f(q.x, q.y - s + k, q.z - k));`,thumb:""},sdOctahedronBound:{title:"Octahedron",fn_name:"sdOctahedronBound",extra_info:"bound (not exact)",args:{p:"vec3f",s:"f32"},returns:"f32",body:`let q = abs(p);
  return (q.x + q.y + q.z - s) * 0.57735027;`,thumb:""},sdPyramid:{title:"Pyramid",fn_name:"sdPyramid",extra_info:"exact",args:{p:"vec3f",h:"f32"},returns:"f32",body:`let m2 = h * h + 0.25;
  var xz: vec2f = abs(p.xz);
  xz = select(xz, xz.yx, xz[1] > xz[0]);
  xz = xz - vec2f(0.5);

  let q = vec3f(xz[1], h * p.y - 0.5 * xz[0], h * xz[0] + 0.5 * p.y);
  let s = max(-q.x, 0.);
  let t = clamp((q.y - 0.5 * xz[1]) / (m2 + 0.25), 0., 1.);

  let a = m2 * (q.x + s) * (q.x + s) + q.y * q.y;
  let b = m2 * (q.x + 0.5 * t) * (q.x + 0.5 * t) + (q.y - m2 * t) * (q.y - m2 * t);

  let d2 = min(a, b) * step(min(q.y, -q.x * m2 - q.y * 0.5), 0.);
  return sqrt((d2 + q.z * q.z) / m2) * sign(max(q.z, -p.y));`,thumb:""},sdHexPrism:{title:"Hexagonal Prism",fn_name:"sdHexPrism",extra_info:"exact",args:{p:"vec3f",h:"vec2f"},returns:"f32",body:`let k = vec3f(-0.8660254, 0.5, 0.57735);
  let a = abs(p);
  let v = a.xy - 2. * min(dot(k.xy, a.xy), 0.) * k.xy;
  let d1 = length(v - vec2f(clamp(v.x, -k.z * h.x, k.z * h.x), h.x)) * sign(v.y - h.x);
  let d2 = a.z - h.y;
  return min(max(d1, d2), 0.) + length(max(vec2f(d1, d2), vec2f(0.)));`,thumb:""},sdTriPrism:{title:"Triangular Prism",fn_name:"sdTriPrism",extra_info:"bound",args:{p:"vec3f",h:"vec2f"},returns:"f32",body:`let q = abs(p);
  return max(q.z - h.y, max(q.x * 0.866025 + p.y * 0.5, -p.y) - h.x * 0.5);`,thumb:""},sdBezier:{title:"Quadratic Bezier",fn_name:"sdBezier",extra_info:"exact",args:{p:"vec3f",A:"vec3f",B:"vec3f",C:"vec3f"},returns:"vec2f",body:`let a = B - A;
  let b = A - 2. * B + C;
  let c = a * 2.;
  let d = A - p;
  let kk = 1. / dot(b, b);
  let kx = kk * dot(a, b);
  let ky = kk * (2. * dot(a, a) + dot(d, b)) / 3.;
  let kz = kk * dot(d, a);

  let p1 = ky - kx * kx;
  let p3 = p1 * p1 * p1;
  let q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
  var h: f32 = q * q + 4. * p3;

  var res: vec2f;
  if (h >= 0.) {
    h = sqrt(h);
    let x = (vec2f(h, -h) - q) / 2.;
    let uv = sign(x) * pow(abs(x), vec2f(1. / 3.));
    let t = clamp(uv.x + uv.y - kx, 0., 1.);
    let f = d + (c + b * t) * t;
    res = vec2f(dot(f, f), t);
  } else {
    let z = sqrt(-p1);
    let v = acos(q / (p1 * z * 2.)) / 3.;
    let m = cos(v);
    let n = sin(v) * 1.732050808;
    let t = clamp(vec2f(m + m, -n - m) * z - kx, vec2f(0.0), vec2f(1.0));
    let f = d + (c + b * t.x) * t.x;
    var dis: f32 = dot(f, f);
    res = vec2f(dis, t.x);

    let g = d + (c + b * t.y) * t.y;
    dis = dot(g, g);
    res = select(res, vec2f(dis, t.y), dis < res.x);
  }
  res.x = sqrt(res.x);
  return res;`,thumb:""},udTriangle:{title:"Triangle",fn_name:"udTriangle",extra_info:"exact",args:{p:"vec3f",a:"vec3f",b:"vec3f",c:"vec3f"},returns:"f32",body:`let ba = b - a; let pa = p - a;
  let cb = c - b; let pb = p - b;
  let ac = a - c; let pc = p - c;
  let nor = cross(ba, ac);
   let d1 = ba * clamp(dot(ba, pa) / dot(ba, ba), 0., 1.) - pa;
  let d2 = cb * clamp(dot(cb, pb) / dot(cb, cb), 0., 1.) - pb;
  let d3 = ac * clamp(dot(ac, pc) / dot(ac, ac), 0., 1.) - pc;
   let k0 = min(min(dot(d1, d1), dot(d2, d2)), dot(d3, d3));
  let k1 = dot(nor, pa) * dot(nor, pa) / dot(nor, nor);
  let t = sign(dot(cross(ba, nor), pa)) + sign(dot(cross(cb, nor), pb)) +
      sign(dot(cross(ac, nor), pc));
  return sqrt(select(k1, k0, t < 2.));`,thumb:""},sdBunny:{title:"Bunny",fn_name:"sdBunny",extra_info:"bound",args:{p:"vec3f"},returns:"f32",body:`if (dot(p, p) > 1.) { return length(p) - .8; }
  let q = vec4f(p, 1.);
  let f00=sin(mat4x4f(-3.02,1.95,-3.42,-.6,3.08,.85,-2.25,-.24,-.29,1.16,-3.74,2.89,-.71,4.5,-3.24,-3.5)*q);
  let f01=sin(mat4x4f(-.4,-3.61,3.23,-.14,-.36,3.64,-3.91,2.66,2.9,-.54,-2.75,2.71,7.02,-5.41,-1.12,-7.41)*q);
  let f02=sin(mat4x4f(-1.77,-1.28,-4.29,-3.2,-3.49,-2.81,-.64,2.79,3.15,2.14,-3.85,1.83,-2.07,4.49,5.33,-2.17)*q);
  let f03=sin(mat4x4f(-.49,.68,3.05,.42,-2.87,.78,3.78,-3.41,-2.65,.33,.07,-.64,-3.24,-5.9,1.14,-4.71)*q);
  let f10=sin(mat4x4f(-.34,.06,-.59,-.76,.1,-.19,-.12,.44,.64,-.02,-.26,.15,-.16,.21,.91,.15)*f00+
      mat4x4f(.01,.54,-.77,.11,.06,-.14,.43,.51,-.18,.08,.39,.2,.33,-.49,-.1,.19)*f01+
      mat4x4f(.27,.22,.43,.53,.18,-.17,.23,-.64,-.14,.02,-.1,.16,-.13,-.06,-.04,-.36)*f02+
      mat4x4f(-.13,.29,-.29,.08,1.13,.02,-.83,.32,-.32,.04,-.31,-.16,.14,-.03,-.2,.39)*f03+
      vec4f(.73,-4.28,-1.56,-1.8))+f00;
  let f11=sin(mat4x4f(-1.11,.55,-.12,-1.00,.16,.15,-.3,.31,-.01,.01,.31,-.42,-.29,.38,-.04,.71)*f00+
      mat4x4f(.96,-.02,.86,.52,-.14,.6,.44,.43,.02,-.15,-.49,-.05,-.06,-.25,-.03,-.22)*f01+
      mat4x4f(.52,.44,-.05,-.11,-.56,-.1,-.61,-.4,-.04,.55,.32,-.07,-.02,.28,.26,-.49)*f02+
      mat4x4f(.02,-.32,.06,-.17,-.59,.00,-.24,.6,-.06,.13,-.21,-.27,-.12,-.14,.58,-.55)*f03+
      vec4f(-2.24,-3.48,-.8,1.41))+f01;
  let f12=sin(mat4x4f(.44,-.06,-.79,-.46,.05,-.6,.3,.36,.35,.12,.02,.12,.4,-.26,.63,-.21)*f00+
      mat4x4f(-.48,.43,-.73,-.4,.11,-.01,.71,.05,-.25,.25,-.28,-.2,.32,-.02,-.84,.16)*f01+
      mat4x4f(.39,-.07,.9,.36,-.38,-.27,-1.86,-.39,.48,-.2,-.05,.1,-.00,-.21,.29,.63)*f02+
      mat4x4f(.46,-.32,.06,.09,.72,-.47,.81,.78,.9,.02,-.21,.08,-.16,.22,.32,-.13)*f03+
      vec4f(3.38,1.2,.84,1.41))+f02;
  let f13=sin(mat4x4f(-.41,-.24,-.71,-.25,-.24,-.75,-.09,.02,-.27,-.42,.02,.03,-.01,.51,-.12,-1.24)*f00+
      mat4x4f(.64,.31,-1.36,.61,-.34,.11,.14,.79,.22,-.16,-.29,-.70,.02,-.37,.49,.39)*f01+
      mat4x4f(.79,.47,.54,-.47,-1.13,-.35,-1.03,-.22,-.67,-.26,.1,.21,-.07,-.73,-.11,.72)*f02+
      mat4x4f(.43,-.23,.13,.09,1.38,-.63,1.57,-.2,.39,-.14,.42,.13,-.57,-.08,-.21,.21)*f03+
      vec4f(-.34,-3.28,.43,-.52))+f03;
  let f20=sin(mat4x4f(-.72,.23,-.89,.52,.38,.19,-.16,-.88,.26,-.37,.09,.63,.29,-.72,.3,-.95)*f10+
      mat4x4f(-.22,-.51,-.42,-.73,-.32,.00,-1.03,1.17,-.2,-.03,-.13,-.16,-.41,.09,.36,-.84)*f11+
      mat4x4f(-.21,.01,.33,.47,.05,.2,-.44,-1.04,.13,.12,-.13,.31,.01,-.34,.41,-.34)*f12+
      mat4x4f(-.13,-.06,-.39,-.22,.48,.25,.24,-.97,-.34,.14,.42,-.00,-.44,.05,.09,-.95)*f13+
      vec4f(.48,.87,-.87,-2.06))/1.4+f10;
  let f21=sin(mat4x4f(-.27,.29,-.21,.15,.34,-.23,.85,-.09,-1.15,-.24,-.05,-.25,-.12,-.73,-.17,-.37)*f10+
      mat4x4f(-1.11,.35,-.93,-.06,-.79,-.03,-.46,-.37,.6,-.37,-.14,.45,-.03,-.21,.02,.59)*f11+
      mat4x4f(-.92,-.17,-.58,-.18,.58,.6,.83,-1.04,-.8,-.16,.23,-.11,.08,.16,.76,.61)*f12+
      mat4x4f(.29,.45,.3,.39,-.91,.66,-.35,-.35,.21,.16,-.54,-.63,1.1,-.38,.2,.15)*f13+
      vec4f(-1.72,-.14,1.92,2.08))/1.4+f11;
  let f22=sin(mat4x4f(1.00,.66,1.3,-.51,.88,.25,-.67,.03,-.68,-.08,-.12,-.14,.46,1.15,.38,-.1)*f10+
      mat4x4f(.51,-.57,.41,-.09,.68,-.5,-.04,-1.01,.2,.44,-.6,.46,-.09,-.37,-1.3,.04)*f11+
      mat4x4f(.14,.29,-.45,-.06,-.65,.33,-.37,-.95,.71,-.07,1.00,-.6,-1.68,-.2,-.00,-.7)*f12+
      mat4x4f(-.31,.69,.56,.13,.95,.36,.56,.59,-.63,.52,-.3,.17,1.23,.72,.95,.75)*f13+
      vec4f(-.9,-3.26,-.44,-3.11))/1.4+f12;
  let f23=sin(mat4x4f(.51,-.98,-.28,.16,-.22,-.17,-1.03,.22,.7,-.15,.12,.43,.78,.67,-.85,-.25)*f10+
      mat4x4f(.81,.6,-.89,.61,-1.03,-.33,.6,-.11,-.06,.01,-.02,-.44,.73,.69,1.02,.62)*f11+
      mat4x4f(-.1,.52,.8,-.65,.4,-.75,.47,1.56,.03,.05,.08,.31,-.03,.22,-1.63,.07)*f12+
      mat4x4f(-.18,-.07,-1.22,.48,-.01,.56,.07,.15,.24,.25,-.09,-.54,.23,-.08,.2,.36)*f13+
      vec4f(-1.11,-4.28,1.02,-.23))/1.4+f13;
  return dot(f20,vec4f(.09,.12,-.07,-.03))+dot(f21,vec4f(-.04,.07,-.08,.05))+
      dot(f22,vec4f(-.01,.06,-.02,.07))+dot(f23,vec4f(-.05,.07,.03,.04))- 0.16;`,thumb:""}},BOOLEAN_OPS:{opUnion:{title:"Union",fn_name:"opUnion",extra_info:"exact (outside)",args:{d1:"f32",d2:"f32"},returns:"f32",body:"return min(d1, d2);",thumb:""},opSubtract:{title:"Subtraction",fn_name:"opSubtract",extra_info:"bound",args:{d1:"f32",d2:"f32"},returns:"f32",body:"return max(d1, -d2);",thumb:""},opIntersect:{title:"Intersection",fn_name:"opIntersect",extra_info:"bound",args:{d1:"f32",d2:"f32"},returns:"f32",body:"return max(d1, d2);",thumb:""},opChamferUnion:{title:"Chamfer Union",fn_name:"opChamferUnion",extra_info:"bound",args:{d1:"f32",d2:"f32",r:"f32"},returns:"f32",body:"return min(min(d1, d2), (d1 - r + d2) * 0.5);",thumb:""},opChamferSubtract:{title:"Chamfer Subtraction",fn_name:"opChamferSubtract",extra_info:"bound",args:{d1:"f32",d2:"f32",r:"f32"},returns:"f32",body:"return max(max(d1, -d2), (d1 + r - d2) * 0.5);",thumb:""},opChamferIntersect:{title:"Chamfer Intersection",fn_name:"opChamferIntersect",extra_info:"bound",args:{d1:"f32",d2:"f32",r:"f32"},returns:"f32",body:"return max(max(d1, d2), (d1 + r + d2) * 0.5);",thumb:""},opSmoothUnion:{title:"Blend Union",fn_name:"opSmoothUnion",extra_info:"bound",args:{d1:"f32",d2:"f32",k:"f32"},returns:"f32",body:`let h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0., 1.);
  return mix(d2, d1, h) - k * h * (1. - h);`,thumb:""},opSmoothSubtract:{title:"Blend Subtraction",fn_name:"opSmoothSubtract",extra_info:"bound",args:{d1:"f32",d2:"f32",k:"f32"},returns:"f32",body:`let h = clamp(0.5 - 0.5 * (d1 + d2) / k, 0., 1.);
  return mix(d1, -d2, h) + k * h * (1. - h);`,thumb:""},opSmoothIntersect:{title:"Blend Intersection",fn_name:"opSmoothIntersect",extra_info:"bound",args:{d1:"f32",d2:"f32",k:"f32"},returns:"f32",body:`let h = clamp(0.5 - 0.5 * (d2 - d1) / k, 0., 1.);
  return mix(d2, d1, h) + k * h * (1. - h);`,thumb:""}},DISPLACEMENT_OPS:{opDisplace:{title:"Displacement",fn_name:"opDisplace",extra_info:"bound (not exact)",args:{d1:"f32",d2:"f32"},returns:"f32",body:"return d1 + d2;",thumb:""},opTwist:{title:"Twist",fn_name:"opTwist",extra_info:"bound",args:{p:"vec3f",k:"f32"},returns:"vec3f",body:`let s = sin(k * p.y);
  let c = cos(k * p.y);
  let m = mat2x2<f32>(vec2f(c, s), vec2f(-s, c));
  return vec3f(m * p.xz, p.y);`,thumb:""},opCheapBend:{title:"Bend",fn_name:"opCheapBend",extra_info:"bound",args:{p:"vec3f",k:"f32"},returns:"vec3f",body:`let s = sin(k * p.x);
  let c = cos(k * p.x);
  let m = mat2x2<f32>(vec2f(c, s), vec2f(-s, c));
  return vec3f(m * p.xy, p.z);`,thumb:""}},POSITIONING_OPS:{opTranslate:{title:"Translate",fn_name:"opTranslate",extra_info:"exact",args:{p:"vec3f",t:"vec3f"},returns:"vec3f",body:"return p - t;",thumb:""},op90RotateX:{title:"90 degree rotation: op90RotateX",fn_name:"op90RotateX",extra_info:"exact",args:{p:"vec3f"},returns:"vec3f",body:"return vec3f(p.x, p.z, -p.y);",thumb:""},op90RotateY:{title:"90 degree rotation: op90RotateY",fn_name:"op90RotateY",extra_info:"exact",args:{p:"vec3f"},returns:"vec3f",body:"return vec3f(-p.z, p.y, p.x);",thumb:""},op90RotateZ:{title:"90 degree rotation: op90RotateZ",fn_name:"op90RotateZ",extra_info:"exact",args:{p:"vec3f"},returns:"vec3f",body:"return vec3f(p.y, -p.x, p.z);",thumb:""},opRotateX:{title:"Rotation around axis: opRotateX",fn_name:"opRotateX",extra_info:"exact",args:{p:"vec3f",a:"f32"},returns:"vec3f",body:`let s = sin(a); let c = cos(a);
  return vec3f(p.x, c * p.y + s * p.z, -s * p.y + c * p.z);`,thumb:""},opRotateY:{title:"Rotation around axis: opRotateY",fn_name:"opRotateY",extra_info:"exact",args:{p:"vec3f",a:"f32"},returns:"vec3f",body:`let s = sin(a); let c = cos(a);
  return vec3f(c * p.x - s * p.z, p.y, s * p.x + c * p.z);`,thumb:""},opRotateZ:{title:"Rotation around axis: opRotateZ",fn_name:"opRotateZ",extra_info:"exact",args:{p:"vec3f",a:"f32"},returns:"vec3f",body:`let s = sin(a); let c = cos(a);
  return vec3f(c * p.x + s * p.y, -s * p.x + c * p.y, p.z);`,thumb:""},opRotateE:{title:"Rotation around free axis",fn_name:"opRotateE",extra_info:"exact",args:{p:"vec3f",e:"vec3f",a:"f32"},returns:"vec3f",body:`let c = cos(a);
  return dot(e, p) * (1. - c) * e - cross(e, p) * sin(a) + c * p;`,thumb:""},opScale:{title:"Scale",fn_name:"opScale",extra_info:"exact",args:{p:"vec3f",s:"f32"},returns:"vec3f",body:"return p / s;",thumb:""},opTransform:{title:"Free transformation",fn_name:"opTransform",extra_info:"exact",args:{p:"vec3f",transform:"mat4x4<f32>"},returns:"vec3f",body:"let q = inverse(transform) * vec4f(p, 1.);",thumb:""},opSymmetryX:{title:"Symmetry: opSymmetryX",fn_name:"opSymmetryX",extra_info:"exact",args:{p:"vec3f"},returns:"vec3f",body:"return vec3f(abs(p.x), p.y, p.z);",thumb:""},opSymmetryY:{title:"Symmetry: opSymmetryY",fn_name:"opSymmetryY",extra_info:"exact",args:{p:"vec3f"},returns:"vec3f",body:"return vec3f(p.x, abs(p.y), p.z);",thumb:""},opSymmetryZ:{title:"Symmetry: opSymmetryZ",fn_name:"opSymmetryZ",extra_info:"exact",args:{p:"vec3f"},returns:"vec3f",body:"return vec3f(p.x, p.y, abs(p.z));",thumb:""},opInfArray:{title:"Infinite Repetition",fn_name:"opInfArray",extra_info:"exact",args:{p:"vec3f",c:"vec3f"},returns:"vec3f",body:"return p - c * round(p / c);",thumb:""},opLimArray:{title:"Finite Repetition",fn_name:"opLimArray",extra_info:"exact",args:{p:"vec3f",c:"f32",lim:"vec3f"},returns:"vec3f",body:"return p - c * clamp(round(p / c), -lim, lim);",thumb:""}},PRIMITIVE_OPS:{opElongate:{title:"Elongation: opElongate",fn_name:"opElongate",extra_info:"exact",args:{p:"vec3f",h:"vec3f"},returns:"vec3f",body:"return p - clamp(p, -h, h);",thumb:""},opElongateCorrect:{title:"Elongation: opElongateCorrect",fn_name:"opElongateCorrect",extra_info:"exact",args:{p:"vec3f",h:"vec3f"},returns:"vec4f",body:`let q = abs(p) - h;
  let sgn = 2. * step(vec3f(0.), p) - vec3f(1.);
  return vec4f(sgn * max(q, vec3f(0.)), min(max(q.x, max(q.y, q.z)), 0.));`,thumb:""},opRound:{title:"Rounding",fn_name:"opRound",extra_info:"exact",args:{p:"vec3f",r:"f32"},returns:"f32",body:"return sdfPrimitive3d(p) - r;",thumb:""},opOnion:{title:"Onion",fn_name:"opOnion",extra_info:"exact",args:{d:"f32",thickness:"f32"},returns:"f32",body:"return abs(d) - thickness;",thumb:""},opExtrusion:{title:"Extrusion from 2D SDF",fn_name:"opExtrusion",extra_info:"exact",args:{d:"f32",z:"f32",h:"f32"},returns:"f32",body:`let w = vec2f(d, abs(z) - h);
  return min(max(w.x, w.y), 0.) + length(max(w, vec2f(0.)));`,thumb:""},opRevolution:{title:"Revolution from 2D SDF",fn_name:"opRevolution",extra_info:"exact",args:{p:"vec3f",o:"f32"},returns:"vec2f",body:"return vec2f(length(p.xz) - o, p.y);",thumb:""},length4:{title:"Change metric: length4",fn_name:"length4",extra_info:"bound",args:{p:"vec3f"},returns:"f32",body:`var q: vec3f = p * p;
  q = q * q;
  return sqrt(sqrt(q.x + q.y + q.z));`,thumb:""},length6:{title:"Change metric: length6",fn_name:"length6",extra_info:"bound",args:{p:"vec3f"},returns:"f32",body:`var q: vec3f = p * p * p;
  q = q * q;
  return pow(q.x + q.y + q.z, 1. / 6.);`,thumb:""},length8:{title:"Change metric: length8",fn_name:"length8",extra_info:"bound",args:{p:"vec3f"},returns:"f32",body:`var q: vec3f = p * p;
  q = q * q; q = q * q;
  return pow(q.x + q.y + q.z, 1. / 8.);`,thumb:""}}};Jo.POSITIONING_OPS.opTransform.body=`let q = transform * vec4f(p, 1.);
  return q.xyz;`;Jo.PRIMITIVE_OPS.opRound={title:"Rounding",fn_name:"opRound",extra_info:"exact",args:{d:"f32",r:"f32"},returns:"f32",body:"return d - r;",thumb:""};Jo.DISTANCE_FUNCTIONS.sdBezier.returns="f32";Jo.DISTANCE_FUNCTIONS.sdBezier.body=Jo.DISTANCE_FUNCTIONS.sdBezier.body.replace("return res","return res.x");const ai={DISTANCE_FUNCTIONS:new Set(["p"]),BOOLEAN_OPS:new Set(["d1","d2"]),DISPLACEMENT_OPS:new Set(["p","d1","d2"]),POSITIONING_OPS:new Set(["p"]),PRIMITIVE_OPS:new Set(["p","d"])};let Zy={DISTANCE_FUNCTIONS:{sdSphere:{p:[0,0,0],r:1},sdEllipsoid:{p:[0,0,0],r:[1,1,1]},sdBox:{p:[0,0,0],b:[1,1,1]},sdRoundBox:{p:[0,0,0],b:[1,1,1],r:.1},sdBoxFrame:{p:[0,0,0],b:[1,1,1],e:.1},sdGyroid:{p:[0,0,0],h:1e-4},sdTorus:{p:[0,0,0],R:2,r:.5},sdCappedTorus:{p:[0,0,0],R:2,r:.5,sincos:[0,1]},sdLink:{p:[0,0,0],R:2,r:.5,le:1},sdCapsule:{p:[0,0,0],a:[0,0,0],b:[0,1,0],r:1},sdVerticalCapsule:{p:[0,0,0],h:2,r:1},sdCylinder:{p:[0,0,0],a:[0,0,0],b:[0,1,0],r:1},sdVerticalCylinder:{p:[0,0,0],h:2,r:1},sdRoundedCylinder:{p:[0,0,0],h:2,r:1,re:.1},sdInfiniteCylinder:{p:[0,0,0],c:[1,0,0]},sdCone:{p:[0,0,0],h:2,sincos:[0,1]},sdConeBound:{p:[0,0,0],h:2,sincos:[0,1]},sdInfiniteCone:{p:[0,0,0],sincos:[0,1]},sdCappedVerticalCone:{p:[0,0,0],h:2,r1:1,r2:.5},sdCappedCone:{p:[0,0,0],a:[0,0,0],b:[0,1,0],ra:1,rb:.5},sdRoundVerticalCone:{p:[0,0,0],h:2,r1:1,r2:.5},sdRoundCone:{p:[0,0,0],a:[0,0,0],b:[0,1,0],r1:1,r2:.5},sdSolidAngle:{p:[0,0,0],sincos:[0,1],r:1},sdPlane:{p:[0,0,0],n:[0,1,0],h:0},sdOctahedron:{p:[0,0,0],s:1},sdOctahedronBound:{p:[0,0,0],s:1},sdPyramid:{p:[0,0,0],h:1},sdHexPrism:{p:[0,0,0],h:[1,1]},sdTriPrism:{p:[0,0,0],h:[1,1]},sdBezier:{p:[0,0,0],A:[0,0,0],B:[0,1,0],C:[0,0,1]},udTriangle:{p:[0,0,0],a:[0,0,0],b:[1,0,0],c:[0,1,0]},sdBunny:{p:[0,0,0]}},BOOLEAN_OPS:{opUnion:{d1:1,d2:1},opSubtract:{d1:1,d2:1},opIntersect:{d1:1,d2:1},opChamferUnion:{d1:1,d2:1,r:.1},opChamferSubtract:{d1:1,d2:1,r:.1},opChamferIntersect:{d1:1,d2:1,r:.1},opSmoothUnion:{d1:1,d2:1,k:.1},opSmoothSubtract:{d1:1,d2:1,k:.1},opSmoothIntersect:{d1:1,d2:1,k:.1}},DISPLACEMENT_OPS:{opDisplace:{d1:1,d2:1},opTwist:{p:[0,0,0],k:1},opCheapBend:{p:[0,0,0],k:1}},POSITIONING_OPS:{opTranslate:{p:[0,0,0],t:[1,1,1]},op90RotateX:{p:[0,0,0]},op90RotateY:{p:[0,0,0]},op90RotateZ:{p:[0,0,0]},opRotateX:{p:[0,0,0],a:1},opRotateY:{p:[0,0,0],a:1},opRotateZ:{p:[0,0,0],a:1},opRotateE:{p:[0,0,0],e:[1,0,0],a:1},opScale:{p:[0,0,0],s:1},opTransform:{p:[0,0,0],transform:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]},opSymmetryX:{p:[0,0,0]},opSymmetryY:{p:[0,0,0]},opSymmetryZ:{p:[0,0,0]},opInfArray:{p:[0,0,0],c:[1,1,1]},opLimArray:{p:[0,0,0],c:1,lim:[10,10,10]}},PRIMITIVE_OPS:{opElongate:{p:[0,0,0],h:[1,1,1]},opElongateCorrect:{p:[0,0,0],h:[1,1,1]},opRound:{p:[0,0,0],r:1},opOnion:{d:1,thickness:.1},opExtrusion:{d:1,z:0,h:1},opRevolution:{p:[0,0,0],o:1},length4:{p:[0,0,0]},length6:{p:[0,0,0]},length8:{p:[0,0,0]}}};const ap={p:{human_name:"Point",description:"The 3D point at which to evaluate the operation.",contextual:!0},d:{human_name:"Distance",description:"The signed distance input to the primitive operation.",contextual:!0},d1:{human_name:"First Distance",description:"The first signed distance input for the boolean/displacement operation.",contextual:!0},d2:{human_name:"Second Distance",description:"The second signed distance input for the boolean/displacement operation.",contextual:!0}},Jy={DISTANCE_FUNCTIONS:{sdSphere:{r:{human_name:"Radius",description:"Radius of the sphere.",contextual:!1}},sdEllipsoid:{r:{human_name:"Radii",description:"Ellipsoid radii along X, Y and Z axes.",contextual:!1}},sdBox:{b:{human_name:"Half-size",description:"Half-sizes of the box on each axis.",contextual:!1}},sdRoundBox:{b:{human_name:"Half-size",description:"Half-sizes of the box on each axis.",contextual:!1},r:{human_name:"Corner Radius",description:"Radius used to round the box edges.",contextual:!1}},sdBoxFrame:{b:{human_name:"Half-size",description:"Half-sizes of the box on each axis.",contextual:!1},e:{human_name:"Edge Thickness",description:"Thickness of the frame edges.",contextual:!1}},sdGyroid:{h:{human_name:"Threshold",description:"Threshold parameter controlling the gyroid.",contextual:!1}},sdTorus:{R:{human_name:"Major Radius",description:"Distance from the centre of the tube to torus centre.",contextual:!1},r:{human_name:"Minor Radius",description:"Radius of the tube itself.",contextual:!1}},sdCappedTorus:{R:{human_name:"Major Radius",description:"Distance from the centre of the tube to torus centre.",contextual:!1},r:{human_name:"Minor Radius",description:"Radius of the tube itself.",contextual:!1},sincos:{human_name:"Sine/Cosine",description:"Precomputed sine and cosine for cap orientation.",contextual:!1}},sdLink:{R:{human_name:"Link Radius",description:"Main radius of the link shape.",contextual:!1},r:{human_name:"Tube Radius",description:"Radius of the linking tube.",contextual:!1},le:{human_name:"Extension",description:"Length extension beyond the ring.",contextual:!1}},sdCapsule:{a:{human_name:"Endpoint A",description:"First endpoint of the capsule.",contextual:!1},b:{human_name:"Endpoint B",description:"Second endpoint of the capsule.",contextual:!1},r:{human_name:"Radius",description:"Radius around the line segment.",contextual:!1}},sdVerticalCapsule:{h:{human_name:"Height",description:"Height of the vertical capsule.",contextual:!1},r:{human_name:"Radius",description:"Radius of the vertical capsule.",contextual:!1}},sdCylinder:{a:{human_name:"Base Point",description:"One end of the cylinder's axis.",contextual:!1},b:{human_name:"Top Point",description:"Other end of the cylinder's axis.",contextual:!1},r:{human_name:"Radius",description:"Radius of the cylinder.",contextual:!1}},sdVerticalCylinder:{h:{human_name:"Half-height",description:"Half the height of the vertical cylinder.",contextual:!1},r:{human_name:"Radius",description:"Radius of the vertical cylinder.",contextual:!1}},sdRoundedCylinder:{h:{human_name:"Half-height",description:"Half the height of the cylinder.",contextual:!1},r:{human_name:"Radius",description:"Radius of the cylinder.",contextual:!1},re:{human_name:"Edge Radius",description:"Radius for the rounded edges.",contextual:!1}},sdInfiniteCylinder:{c:{human_name:"Axis Center",description:"XY center and Z-radius for infinite cylinder.",contextual:!1}},sdCone:{h:{human_name:"Height",description:"Height of the cone from apex to base.",contextual:!1},sincos:{human_name:"Sine/Cosine",description:"Sine and cosine of the cone angle.",contextual:!1}},sdConeBound:{h:{human_name:"Height",description:"Height of the cone from apex to base.",contextual:!1},sincos:{human_name:"Sine/Cosine",description:"Sine and cosine of the cone bound angle.",contextual:!1}},sdInfiniteCone:{sincos:{human_name:"Sine/Cosine",description:"Sine and cosine for the infinite cone angle.",contextual:!1}},sdCappedVerticalCone:{h:{human_name:"Height",description:"Height of the vertical cone.",contextual:!1},r1:{human_name:"Base Radius",description:"Radius at the base of the cone.",contextual:!1},r2:{human_name:"Top Radius",description:"Radius at the tip of the cone.",contextual:!1}},sdCappedCone:{a:{human_name:"Point A",description:"First apex point of the capped cone.",contextual:!1},b:{human_name:"Point B",description:"Second apex point of the capped cone.",contextual:!1},ra:{human_name:"Radius A",description:"Radius at point A.",contextual:!1},rb:{human_name:"Radius B",description:"Radius at point B.",contextual:!1}},sdRoundVerticalCone:{h:{human_name:"Height",description:"Height of the vertical cone.",contextual:!1},r1:{human_name:"Base Radius",description:"Radius at the base.",contextual:!1},r2:{human_name:"Tip Radius",description:"Radius at the tip.",contextual:!1}},sdRoundCone:{a:{human_name:"Point A",description:"First control point of the round cone.",contextual:!1},b:{human_name:"Point B",description:"Second control point of the round cone.",contextual:!1},r1:{human_name:"Radius A",description:"Radius at point A.",contextual:!1},r2:{human_name:"Radius B",description:"Radius at point B.",contextual:!1}},sdSolidAngle:{sincos:{human_name:"Sine/Cosine",description:"Sine and cosine defining the solid angle.",contextual:!1},r:{human_name:"Radius",description:"Threshold radius for the solid angle.",contextual:!1}},sdPlane:{n:{human_name:"Normal",description:"Unit normal vector of the plane.",contextual:!1},h:{human_name:"Offset",description:"Signed distance from origin along the normal.",contextual:!1}},sdOctahedron:{s:{human_name:"Size",description:"Scale of the octahedron.",contextual:!1}},sdOctahedronBound:{s:{human_name:"Size",description:"Scale of the octahedron bound.",contextual:!1}},sdPyramid:{h:{human_name:"Height",description:"Height of the pyramid.",contextual:!1}},sdHexPrism:{h:{human_name:"Heights",description:"XY half-heights for the hexagonal prism.",contextual:!1}},sdTriPrism:{h:{human_name:"Heights",description:"Half-height & half-thickness for triangular prism.",contextual:!1}},sdBezier:{A:{human_name:"Control A",description:"First control point of the quadratic Bézier.",contextual:!1},B:{human_name:"Control B",description:"Second control point of the quadratic Bézier.",contextual:!1},C:{human_name:"Control C",description:"End point of the quadratic Bézier.",contextual:!1}},udTriangle:{a:{human_name:"Vertex A",description:"First vertex of the triangle.",contextual:!1},b:{human_name:"Vertex B",description:"Second vertex of the triangle.",contextual:!1},c:{human_name:"Vertex C",description:"Third vertex of the triangle.",contextual:!1}}},BOOLEAN_OPS:{opChamferUnion:{r:{human_name:"Radius",description:"Chamfer radius for union.",contextual:!1}},opChamferSubtract:{r:{human_name:"Radius",description:"Chamfer radius for subtraction.",contextual:!1}},opChamferIntersect:{r:{human_name:"Radius",description:"Chamfer radius for intersection.",contextual:!1}},opSmoothUnion:{k:{human_name:"Blend Factor",description:"Smoothness factor for union.",contextual:!1}},opSmoothSubtract:{k:{human_name:"Blend Factor",description:"Smoothness factor for subtraction.",contextual:!1}},opSmoothIntersect:{k:{human_name:"Blend Factor",description:"Smoothness factor for intersection.",contextual:!1}}},DISPLACEMENT_OPS:{opTwist:{k:{human_name:"Twist Strength",description:"Twist applied per unit Y.",contextual:!1}},opCheapBend:{k:{human_name:"Bend Strength",description:"Bend applied per unit X.",contextual:!1}}},POSITIONING_OPS:{opTranslate:{t:{human_name:"Translation",description:"Vector by which to translate.",contextual:!1}},opRotateX:{a:{human_name:"Angle",description:"Rotation angle around X-axis (rad).",contextual:!1}},opRotateY:{a:{human_name:"Angle",description:"Rotation angle around Y-axis (rad).",contextual:!1}},opRotateZ:{a:{human_name:"Angle",description:"Rotation angle around Z-axis (rad).",contextual:!1}},opRotateE:{e:{human_name:"Axis",description:"Unit vector defining rotation axis.",contextual:!1},a:{human_name:"Angle",description:"Rotation angle about axis (rad).",contextual:!1}},opScale:{s:{human_name:"Scale Factor",description:"Uniform scale to apply.",contextual:!1}},opTransform:{transform:{human_name:"Matrix",description:"4×4 transform matrix to apply.",contextual:!1}},opInfArray:{c:{human_name:"Spacing",description:"Vector spacing for infinite repetition.",contextual:!1}},opLimArray:{c:{human_name:"Spacing",description:"Step distance for repetition.",contextual:!1},lim:{human_name:"Limits",description:"Max repeats along each axis.",contextual:!1}}},PRIMITIVE_OPS:{opElongate:{h:{human_name:"Limits",description:"Extent vector for elongation.",contextual:!1}},opElongateCorrect:{h:{human_name:"Limits",description:"Extent vector for elongation.",contextual:!1}},opRound:{r:{human_name:"Radius",description:"Amount to round the primitive.",contextual:!1}},opOnion:{thickness:{human_name:"Thickness",description:"Onion shell thickness.",contextual:!1}},opExtrusion:{z:{human_name:"Z-offset",description:"Starting Z value for extrusion.",contextual:!1},h:{human_name:"Half-height",description:"Half-height of the extrusion.",contextual:!1}},opRevolution:{o:{human_name:"Radius",description:"Radius of revolution around Y-axis.",contextual:!1}}}};Object.keys(Jo).forEach(e=>{Object.keys(Jo[e]).forEach(t=>{const n=Jo[e][t];n.meta=n.meta||{},n.getInstance=function(){const o={};for(const[r,i]of Object.entries(n.args))ai[e]?.has(r)||n.defaults&&r in n.defaults&&(o[r]=JSON.parse(JSON.stringify(n.defaults[r])));return{op:t,args:o,material:e==="DISTANCE_FUNCTIONS"?{r:5,g:1,b:0,a:1}:void 0,modifiers:e==="DISTANCE_FUNCTIONS"?[{op:"opTranslate",args:{t:[0,-.5,0]}},{op:"opRotateY",args:{a:0}},{op:"opRotateX",args:{a:0}},{op:"opRotateZ",args:{a:0}},{op:"opScale",args:{s:1}}]:void 0,children:e==="BOOLEAN_OPS"?[]:void 0}},Object.keys(n.args).forEach(o=>{if(!ai[e]?.has(o)){const a=Zy[e]?.[t]?.[o];a!==void 0?(n.defaults=n.defaults||{},o in n.defaults||(n.defaults[o]=a)):console.warn(`No default for ${e}.${t}.${o}`)}if(ai[e]?.has(o))ap[o]&&(n.meta[o]=ap[o]);else{const a=Jy[e]?.[t]?.[o];a&&(n.meta[o]=a)}})})});class eb{constructor(){Object.assign(this,Jo),Object.entries(Jo).forEach(([o,a])=>{Object.values(a).forEach(s=>{const r=Qy[s.fn_name];s.GLSL={args:r.args,returns:r.returns||s.returns,body:r.body},s.category=o,this[s.fn_name]=s})});const t={},n={};for(const o of Object.keys(Jo)){t[o]=this[o];for(const a of Object.keys(this[o]))n[a]=this[a]}Object.defineProperty(this,"_categories",{value:t,writable:!1,enumerable:!1,configurable:!1}),Object.defineProperty(this,"_functions",{value:n,writable:!1,enumerable:!1,configurable:!1})}get $categories(){return this._categories}get $functions(){return this._functions}}let vo=new eb;const tb=["ul","ol"],nr=Pt({name:"QList",props:{...oo,bordered:Boolean,dense:Boolean,separator:Boolean,padding:Boolean,tag:{type:String,default:"div"}},setup(e,{slots:t}){const n=wt(),o=ao(e,n.proxy.$q),a=I(()=>tb.includes(e.tag)?null:"list"),s=I(()=>"q-list"+(e.bordered===!0?" q-list--bordered":"")+(e.dense===!0?" q-list--dense":"")+(e.separator===!0?" q-list--separator":"")+(o.value===!0?" q-list--dark":"")+(e.padding===!0?" q-list--padding":""));return()=>oe(e.tag,{class:s.value,role:a.value},Yt(t.default))}});function nb(e){const t=document.createElement("textarea");t.value=e,t.contentEditable="true",t.style.position="fixed";const n=()=>{};G0(n),document.body.appendChild(t),t.focus(),t.select();const o=document.execCommand("copy");return t.remove(),Hc(n),o}function Y0(e){return navigator.clipboard!==void 0?navigator.clipboard.writeText(e):new Promise((t,n)=>{const o=nb(e);o?t(!0):n(o)})}function Q0(){return Bt(J1)}/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=e=>e==="";/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=e=>{const t=sb(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=({name:e,iconNode:t,absoluteStrokeWidth:n,"absolute-stroke-width":o,strokeWidth:a,"stroke-width":s,size:r=sl.width,color:i=sl.stroke,...l},{slots:u})=>oe("svg",{...sl,...l,width:r,height:r,stroke:i,"stroke-width":sp(n)||sp(o)||n===!0||o===!0?Number(a||s||sl["stroke-width"])*24/Number(r):a||s||sl["stroke-width"],class:ab("lucide",l.class,...e?[`lucide-${rp(rb(e))}-icon`,`lucide-${rp(e)}`]:["lucide-icon"]),...!u.default&&!ob(l)&&{"aria-hidden":"true"}},[...t.map(c=>oe(...c)),...u.default?[u.default()]:[]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe=(e,t)=>(n,{slots:o,attrs:a})=>oe(ib,{...a,...n,iconNode:t,name:e},o);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=Qe("arrow-left-right",[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=Qe("box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=Qe("camera-off",[["path",{d:"M14.564 14.558a3 3 0 1 1-4.122-4.121",key:"1rnrzw"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175",key:"1x3arw"}],["path",{d:"M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344",key:"1i84u0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=Qe("camera",[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=Qe("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r0=Qe("chevron-right",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=Qe("circle-check",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0=Qe("circle-dashed",[["path",{d:"M10.1 2.182a10 10 0 0 1 3.8 0",key:"5ilxe3"}],["path",{d:"M13.9 21.818a10 10 0 0 1-3.8 0",key:"11zvb9"}],["path",{d:"M17.609 3.721a10 10 0 0 1 2.69 2.7",key:"1iw5b2"}],["path",{d:"M2.182 13.9a10 10 0 0 1 0-3.8",key:"c0bmvh"}],["path",{d:"M20.279 17.609a10 10 0 0 1-2.7 2.69",key:"1ruxm7"}],["path",{d:"M21.818 10.1a10 10 0 0 1 0 3.8",key:"qkgqxc"}],["path",{d:"M3.721 6.391a10 10 0 0 1 2.7-2.69",key:"1mcia2"}],["path",{d:"M6.391 20.279a10 10 0 0 1-2.69-2.7",key:"1fvljs"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=Qe("circle-question-mark",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=Qe("circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=Qe("code",[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=Qe("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=Qe("database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=Qe("eye-off",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=Qe("eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=Qe("file-plus",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M9 15h6",key:"cctwl0"}],["path",{d:"M12 18v-6",key:"17g6i2"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=Qe("file-up",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=Qe("file-x",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m14.5 12.5-5 5",key:"b62r18"}],["path",{d:"m9.5 12.5 5 5",key:"1rk7el"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=Qe("files",[["path",{d:"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8",key:"14sh0y"}],["path",{d:"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z",key:"1970lx"}],["path",{d:"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1",key:"l4dndm"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=Qe("focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=Qe("folder-lock",[["rect",{width:"8",height:"5",x:"14",y:"17",rx:"1",key:"19aais"}],["path",{d:"M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5",key:"1w6v7t"}],["path",{d:"M20 17v-2a2 2 0 1 0-4 0v2",key:"pwaxnr"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=Qe("folder-open",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=Qe("folder-sync",[["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5",key:"1dkoa9"}],["path",{d:"M12 10v4h4",key:"1czhmt"}],["path",{d:"m12 14 1.535-1.605a5 5 0 0 1 8 1.5",key:"lvuxfi"}],["path",{d:"M22 22v-4h-4",key:"1ewp4q"}],["path",{d:"m22 18-1.535 1.605a5 5 0 0 1-8-1.5",key:"14ync0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=Qe("folder-x",[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}],["path",{d:"m9.5 10.5 5 5",key:"ra9qjz"}],["path",{d:"m14.5 10.5-5 5",key:"l2rkpq"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=Qe("globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=Qe("grid-3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=Qe("grip-vertical",[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=Qe("history",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=Qe("layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=Qe("layout-grid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=Qe("list-tree",[["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"M3 10a2 2 0 0 0 2 2h3",key:"1npucw"}],["path",{d:"M3 5v12a2 2 0 0 0 2 2h3",key:"x1gjn2"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=Qe("maximize-2",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=Qe("menu",[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=Qe("memory-stick",[["path",{d:"M12 12v-2",key:"fwoke6"}],["path",{d:"M12 18v-2",key:"qj6yno"}],["path",{d:"M16 12v-2",key:"heuere"}],["path",{d:"M16 18v-2",key:"s1ct0w"}],["path",{d:"M2 11h1.5",key:"15p63e"}],["path",{d:"M20 18v-2",key:"12ehxp"}],["path",{d:"M20.5 11H22",key:"khsy7a"}],["path",{d:"M4 18v-2",key:"1c3oqr"}],["path",{d:"M8 12v-2",key:"1mwtfd"}],["path",{d:"M8 18v-2",key:"qcmpov"}],["rect",{x:"2",y:"6",width:"20",height:"10",rx:"2",key:"1qcswk"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=Qe("monitor-off",[["path",{d:"M12 17v4",key:"1riwvh"}],["path",{d:"M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826",key:"cv7jms"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M8 21h8",key:"1ev6f3"}],["path",{d:"M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042",key:"z8ni2w"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=Qe("monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=Qe("move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=Qe("panel-left",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=Qe("panel-right",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=Qe("pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=Qe("redo-2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=Qe("refresh-cw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=Qe("rotate-3d",[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",key:"10n0gc"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814",key:"16shm9"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",key:"1lxi77"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=Qe("rotate-ccw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=Qe("save-all",[["path",{d:"M10 2v3a1 1 0 0 0 1 1h5",key:"1xspal"}],["path",{d:"M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6",key:"1ra60u"}],["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z",key:"1yve0x"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=Qe("save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=Qe("scaling",[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M14 15H9v-5",key:"pi4jk9"}],["path",{d:"M16 3h5v5",key:"1806ms"}],["path",{d:"M21 3 9 15",key:"15kdhq"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=Qe("scan-eye",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0",key:"11ak4c"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=Qe("settings",[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i0=Qe("shapes",[["path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",key:"1bo67w"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1",key:"1bkyp8"}],["circle",{cx:"17.5",cy:"17.5",r:"3.5",key:"w3z12y"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=Qe("sliders-horizontal",[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const th=Qe("sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=Qe("trash-2",[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=Qe("triangle-alert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=Qe("undo-2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=Qe("video",[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=Qe("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function vi(e,t){e.selection=t?[t]:[],e.selected_shape_id=t||0}function nh(e,t){if(t){if(e.selected_shape_id===t){e.selection=e.selection.filter(n=>n!==t),e.selected_shape_id=0;return}e.selection.includes(t)||(e.selection=[...e.selection,t]),e.selected_shape_id=t}}function Wb(e,t){e.selection=[...new Set([...e.selection,...t])],e.selected_shape_id=t.at(-1)??e.selected_shape_id}function Hb(e,t){const n=[];t.traverse(o=>o.parent&&n.push(o.id)),e.selection=n,n.includes(e.selected_shape_id)||(e.selected_shape_id=n.at(-1)??0)}function l0(e){vi(e,0)}function Wr(e,t,n=!1){const o=new Set(e.selection);return[...o].map(s=>t.findNodeById(s)).filter(s=>s&&(n||s.parent)).filter(s=>{for(let r=s.parent;r;r=r.parent)if(o.has(r.id))return!1;return!0})}function Kb(e,t){t&&!e.selection.includes(t)&&(e.selection=[t])}function Xb(e,t,n){let o=null,a=[];const s=()=>Wr(t,n,!0).map(u=>e.getMeshByName("node_"+u.id)).filter(Boolean);function r(){const u=s();return u.length<2?u[0]??null:(o??=Object.assign(Cl.CreateBox("selection",{size:1},e),{isVisible:!1,isPickable:!1}),a.length||(o.rotationQuaternion=pn.Identity(),o.scaling.setAll(1),o.position=u.reduce((c,d)=>c.addInPlace(d.getAbsolutePosition()),pe.Zero()).scaleInPlace(1/u.length),o.computeWorldMatrix(!0)),o)}function i(){if(!(a.length||r()!==o)){a=s();for(const u of a)u.setParent(o)}}function l(){for(const u of a)u.setParent(null);a=[]}return{handle:r,hold:i,release:l}}const Mv=(e,t)=>e.selection.map(n=>t.findNodeById(n)).filter(Boolean),c0=e=>[...new Set(e.filter(t=>t?.parent).map(t=>t.id))],Cv=e=>e.children.flatMap(t=>[t,...Cv(t)]);function bl(e,t,n=!1){const o=n?[...new Set([...e.selection,...t])]:t;e.selection=o,o.includes(e.selected_shape_id)||(e.selected_shape_id=o.at(-1)??0)}const Rv={children:{label:"Children",of:e=>e.flatMap(Cv)},immediate:{label:"Immediate Children",of:e=>e.flatMap(t=>t.children)},parent:{label:"Parent",of:e=>e.map(t=>t.parent)},siblings:{label:"Siblings",of:e=>e.flatMap(t=>t.parent?.children??[])},type:{label:"Type",of:(e,t)=>{const n=new Set(e.map(a=>a.op)),o=[];return t.traverse(a=>n.has(a.op)&&o.push(a)),o}}},Yb=(e,t,n)=>bl(e,c0(Rv[n].of(Mv(e,t),t)),!0);function Av(e,t,n){const o=e.key.toLowerCase(),a=e.ctrlKey||e.metaKey,s=()=>Mv(t,n),r=o==="a"&&!a&&!e.shiftKey?()=>e.altKey?l0(t):Hb(t,n):o==="i"&&a?()=>{const i=[];n.traverse(l=>l.parent&&!t.selection.includes(l.id)&&i.push(l.id)),bl(t,i)}:(e.code==="BracketLeft"||e.code==="BracketRight")&&!a?()=>{const i=e.code==="BracketLeft";bl(t,c0(s().flatMap(l=>i?[l.parent]:l.children)),e.shiftKey)}:a&&(o==="+"||o==="="||e.code==="NumpadAdd")?()=>bl(t,c0(s().flatMap(i=>[i.parent,...i.children])),!0):a&&(o==="-"||e.code==="NumpadSubtract")?()=>{const i=new Set(t.selection);bl(t,s().filter(l=>(!l.parent?.parent||i.has(l.parent.id))&&l.children.every(u=>i.has(u.id))).map(l=>l.id))}:o==="g"&&e.shiftKey&&!a&&!e.altKey?()=>t.selectGrouped=(t.selectGrouped??0)+1:null;return r?(e.preventDefault(),r(),!0):!1}const hn=(e,t,n)=>({r:e,g:t,b:n}),Qb=e=>"default"in e,dp=e=>e&&typeof e=="object"&&"r"in e,fp=e=>e&&typeof e=="object"&&"x"in e,Pr=(e,t)=>Number.isFinite(e)?e:t;function oh(e,t){if(!Qb(e))return Object.fromEntries(Object.entries(e).map(([o,a])=>[o,oh(a,t?.[o])]));const n=e.default;return e.choices?e.choices.includes(t)?t:n:typeof n=="boolean"?typeof t=="boolean"?t:n:fp(n)?fp(t)?{x:Pr(t.x,n.x),y:Pr(t.y,n.y)}:{...n}:dp(n)?dp(t)?{r:Pr(t.r,n.r),g:Pr(t.g,n.g),b:Pr(t.b,n.b)}:{...n}:Math.min(e.max,Math.max(e.min,Pr(t,n)))}const u0=Math.PI/180,ah=["solid","gradient","sky"],Zb={sky:{kind:{default:"solid",choices:ah},zenith:{default:hn(.28,.29,.31)},horizon:{default:hn(.28,.29,.31)},ground:{default:hn(.28,.29,.31)}},sun:{elevation:{default:50,min:-90,max:90},azimuth:{default:135,min:-360,max:360},colour:{default:hn(1,1,1)},strength:{default:1,min:0,max:20},size:{default:.53,min:0,max:30},visible:{default:!1}},ambient:{default:.3,min:0,max:2},fog:{colour:{default:hn(.28,.29,.31)},density:{default:0,min:0,max:1}}},ds=e=>oh(Zb,e),Jb=({r:e,g:t,b:n})=>{const o=.2126*e+.7152*t+.0722*n,a=s=>+(.45*(o+.4*(s-o))).toFixed(3);return hn(a(e),a(t),a(n))},ac=(e,t,n)=>({kind:e,zenith:t,horizon:n,ground:Jb(n)}),ex={studio:{title:"Studio grey",world:ds({})},clearDay:{title:"Clear day",world:ds({sky:ac("sky",hn(.18,.42,.85),hn(.7,.82,.95)),sun:{elevation:45,azimuth:150,colour:hn(1,.96,.88),strength:1.2,size:2,visible:!0},ambient:.35,fog:{colour:hn(.7,.82,.95),density:0}})},sunset:{title:"Sunset",world:ds({sky:ac("sky",hn(.16,.18,.42),hn(.98,.55,.28)),sun:{elevation:6,azimuth:200,colour:hn(1,.62,.34),strength:1.1,size:3,visible:!0},ambient:.25,fog:{colour:hn(.9,.55,.38),density:.01}})},overcast:{title:"Overcast",world:ds({sky:ac("gradient",hn(.62,.65,.68),hn(.78,.8,.82)),sun:{elevation:70,azimuth:120,colour:hn(.92,.94,1),strength:.45,size:0,visible:!1},ambient:.65,fog:{colour:hn(.78,.8,.82),density:.02}})},night:{title:"Night",world:ds({sky:ac("gradient",hn(.01,.02,.06),hn(.06,.09,.18)),sun:{elevation:35,azimuth:230,colour:hn(.62,.72,1),strength:.5,size:1.5,visible:!0},ambient:.12})}};function tx({elevation:e,azimuth:t}){const n=e*u0,o=t*u0;return[Math.cos(n)*Math.sin(o),Math.sin(n),Math.cos(n)*Math.cos(o)]}const rl=({r:e,g:t,b:n},o=1)=>[e*o,t*o,n*o];function $l(e){const t=ds(e);return{skyKind:ah.indexOf(t.sky.kind),zenith:rl(t.sky.zenith),horizon:rl(t.sky.horizon),ground:rl(t.sky.ground),sunDirection:tx(t.sun),sunColour:rl(t.sun.colour,t.sun.strength),sunDisc:t.sun.visible&&t.sun.size>0?Math.cos(t.sun.size/2*u0):1,ambient:t.ambient,fogColour:rl(t.fog.colour),fogDensity:t.fog.density}}const hp=(e,t,n)=>e.map((o,a)=>o+(t[a]-o)*n),pp=e=>e*e*(3-2*e);function Ov(e,[t,n,o],{disc:a=!0}={}){if(e.skyKind===0)return e.horizon;const s=Math.max(-1,Math.min(1,n));let r=s>=0?hp(e.horizon,e.zenith,e.skyKind===2?Math.sqrt(s):pp(s)):hp(e.horizon,e.ground,pp(Math.min(1,-s*4)));if(e.skyKind===2&&s>=0){const l=Math.max(0,t*e.sunDirection[0]+n*e.sunDirection[1]+o*e.sunDirection[2]);r=r.map((u,c)=>u+e.sunColour[c]*.25*l**8)}const i=t*e.sunDirection[0]+n*e.sunDirection[1]+o*e.sunDirection[2];return a&&e.sunDisc<1&&i>e.sunDisc?e.sunColour.map(l=>Math.max(l,1)):r}const nx={glsl:{v:e=>`vec3(${e.map(t=>t.toFixed(4)).join(", ")})`,constant:(e,t,n)=>`const ${{v:"vec3",f:"float"}[e]} ${t} = ${n};`,light:e=>`vec3 skyLight(vec3 d) {
${e}
}`,colour:e=>`vec3 skyColour(vec3 d) {
  vec3 c = skyLight(d);
${e}  return c;
}`,if:(e,t)=>`  if (${e}) ${t};
`,up:"float up = clamp(d.y, -1.0, 1.0);",blend:(e,t,n,o)=>`vec3 c = up >= 0.0 ? mix(${e}, ${t}, ${o?"sqrt(up)":"smoothstep(0.0, 1.0, up)"}) : mix(${e}, ${n}, smoothstep(0.0, 1.0, min(1.0, -up * 4.0)));`,max1:"max(SUN_COLOUR, vec3(1.0))"},wgsl:{v:e=>`vec3f(${e.map(t=>t.toFixed(4)).join(", ")})`,constant:(e,t,n)=>`const ${t} = ${n};`,light:e=>`fn skyLight(d: vec3f) -> vec3f {
${e}
}`,colour:e=>`fn skyColour(d: vec3f) -> vec3f {
  var c = skyLight(d);
${e}  return c;
}`,if:(e,t)=>`  if (${e}) { ${t}; }
`,up:"let up = clamp(d.y, -1.0, 1.0);",blend:(e,t,n,o)=>`var c = select(mix(${e}, ${n}, smoothstep(0.0, 1.0, min(1.0, -up * 4.0))), mix(${e}, ${t}, ${o?"sqrt(max(up, 0.0))":"smoothstep(0.0, 1.0, up)"}), up >= 0.0);`,max1:"max(SUN_COLOUR, vec3f(1.0))"}},xl={wgsl:`fn filmic(c: vec3f) -> vec3f {
  let l = max(dot(c, vec3f(0.2126, 0.7152, 0.0722)), 1e-6);
  let curve = l * (2.51 * l + 0.03) / (l * (2.43 * l + 0.59) + 0.14);
  return pow(clamp(c * (curve / l), vec3f(1e-9), vec3f(1.0)), vec3f(1.0 / 2.2));
}`,glsl:`vec3 filmic(vec3 c) {
  float l = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
  float curve = l * (2.51 * l + 0.03) / (l * (2.43 * l + 0.59) + 0.14);
  return pow(clamp(c * (curve / l), 1e-9, 1.0), vec3(1.0 / 2.2));
}`};function ox(e,t){const n=nx[e],o=n.v,a=[n.constant("v","SUN_DIR",o(t.sunDirection)),n.constant("v","SUN_COLOUR",o(t.sunColour)),n.constant("f","AMBIENT",t.ambient.toFixed(4)),n.constant("v","FOG_COLOUR",o(t.fogColour)),n.constant("f","FOG_DENSITY",t.fogDensity.toFixed(5))],s=t.skyKind===0?`  return ${o(t.horizon)};`:[`  ${n.up}`,`  ${n.blend(o(t.horizon),o(t.zenith),o(t.ground),t.skyKind===2)}`,t.skyKind===2?n.if("up >= 0.0","c += SUN_COLOUR * 0.25 * pow(max(dot(d, SUN_DIR), 0.0), 8.0)").trimEnd():"","  return c;"].filter(Boolean).join(`
`),r=t.sunDisc<1?n.if(`dot(d, SUN_DIR) > ${t.sunDisc.toFixed(6)}`,`c = ${n.max1}`):"";return[...a,n.light(s),n.colour(r),xl[e]].join(`
`)}const si=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:wu,sin:ps,cos:gi,round:ri}=Math;function ax(e,t,n,o,a,s,r){const i=t-a,l=n-s,u=o-r;return e[0]=i,e[1]=l,e[2]=u,e}function sx(e,t,n,o){return e[0]=t,e[1]=o,e[2]=-n,e}function rx(e,t,n,o){return e[0]=-o,e[1]=n,e[2]=t,e}function ix(e,t,n,o){return e[0]=n,e[1]=-t,e[2]=o,e}function lx(e,t,n,o,a){const s=ps(a),r=gi(a),i=t,l=r*n+s*o,u=-s*n+r*o;return e[0]=i,e[1]=l,e[2]=u,e}function cx(e,t,n,o,a){const s=ps(a),r=gi(a),i=r*t-s*o,l=n,u=s*t+r*o;return e[0]=i,e[1]=l,e[2]=u,e}function ux(e,t,n,o,a){const s=ps(a),r=gi(a),i=r*t+s*n,l=-s*t+r*n,u=o;return e[0]=i,e[1]=l,e[2]=u,e}function dx(e,t,n,o,a,s,r,i){const l=gi(i),u=a*((a*t+s*n+r*o)*(1-l)),c=s*((a*t+s*n+r*o)*(1-l)),d=r*((a*t+s*n+r*o)*(1-l)),h=s*o-r*n,f=r*t-a*o,p=a*n-s*t,v=h*ps(i),m=f*ps(i),g=p*ps(i),x=u-v,_=c-m,k=d-g,b=t*l,z=n*l,O=o*l,D=x+b,S=_+z,E=k+O;return e[0]=D,e[1]=S,e[2]=E,e}function fx(e,t,n,o,a){const s=t/a,r=n/a,i=o/a;return e[0]=s,e[1]=r,e[2]=i,e}function hx(e,t,n,o,a,s,r,i,l,u,c,d,h,f,p,v,m,g,x,_){const k=a*t,b=s*t,z=r*t,O=l*n,D=u*n,S=c*n,E=k+O,C=b+D,y=z+S,A=h*o,M=f*o,F=p*o,$=E+A,W=C+M,B=y+F,T=$+m,V=W+g,q=B+x;return e[0]=T,e[1]=V,e[2]=q,e}function px(e,t,n,o){const a=wu(t),s=n,r=o;return e[0]=a,e[1]=s,e[2]=r,e}function mx(e,t,n,o){const a=t,s=wu(n),r=o;return e[0]=a,e[1]=s,e[2]=r,e}function vx(e,t,n,o){const a=t,s=n,r=wu(o);return e[0]=a,e[1]=s,e[2]=r,e}function gx(e,t,n,o,a,s,r){const i=t/a,l=n/s,u=o/r,c=ri(i),d=ri(l),h=ri(u),f=a*c,p=s*d,v=r*h,m=t-f,g=n-p,x=o-v;return e[0]=m,e[1]=g,e[2]=x,e}function yx(e,t,n,o,a,s,r,i){const l=t/a,u=n/a,c=o/a,d=ri(l),h=ri(u),f=ri(c),p=si(d,-s,s),v=si(h,-r,r),m=si(f,-i,i),g=p*a,x=v*a,_=m*a,k=t-g,b=n-x,z=o-_;return e[0]=k,e[1]=b,e[2]=z,e}function bx(e,t,n,o,a,s,r){const i=si(t,-a,a),l=si(n,-s,s),u=si(o,-r,r),c=t-i,d=n-l,h=o-u;return e[0]=c,e[1]=d,e[2]=h,e}function xx(e,t,n,o,a){const s=ps(a*n),r=gi(a*n),i=r*t-s*o,l=s*t+r*o,u=n;return e[0]=i,e[1]=l,e[2]=u,e}function _x(e,t,n,o,a){const s=ps(a*t),r=gi(a*t),i=r*t-s*n,l=s*t+r*n,u=o;return e[0]=i,e[1]=l,e[2]=u,e}function wx(e,t){return e-t}function Sx(e,t){return wu(e)-t}function kx(e,t,n,o,a,s,r,i,l,u,c,d,h,f,p,v){const m=a*t+s*n+r*o+i,g=l*t+u*n+c*o+d,x=h*t+f*n+p*o+v;return e[0]=m,e[1]=g,e[2]=x,e}const Ev=Object.freeze(Object.defineProperty({__proto__:null,op90RotateX:sx,op90RotateY:rx,op90RotateZ:ix,opAffine:kx,opCheapBend:_x,opElongate:bx,opInfArray:gx,opLimArray:yx,opOnion:Sx,opRotateE:dx,opRotateX:lx,opRotateY:cx,opRotateZ:ux,opRound:wx,opScale:fx,opSymmetryX:px,opSymmetryY:mx,opSymmetryZ:vx,opTransform:hx,opTranslate:ax,opTwist:xx},Symbol.toStringTag,{value:"Module"})),Wo=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:Na,sqrt:En,sin:sh,cos:zx,acos:Tx,floor:Mx,min:ms,max:Tn}=Math,sf=new Float64Array(2),rf=new Float64Array(2);function Cx(e,t,n,o,a,s,r,i,l,u,c,d){const h=e>0,f=h?r:l,p=h?i:u,v=f,m=p,g=n>0?v:m,x=Na(e),_=Na(n),k=x-o,b=_-s,z=k+g,O=b+g,D=z,S=O,E=Tn(D,0),C=Tn(S,0),y=ms(Tn(D,S),0)+En(E*E+C*C)-g,A=t>0?c:d,M=y+A,F=Na(t)-(a-A),$=M,W=F,B=Tn($,0),T=Tn(W,0);return ms(Tn($,W),0)+En(B*B+T*T)-A}function Rx(e,t,n,o,a){const s=En(e*e+n*n)-o,r=t+a,i=s,l=r,u=-o,c=2*a,d=u,h=c,f=d*Wo((i*d+l*h)/(d*d+h*h),0,1),p=h*Wo((i*d+l*h)/(d*d+h*h),0,1),v=i-f,m=l-p,g=v,x=m,_=En(g*g+x*x);return Tn(g,x)>0?_:-ms(_,l)}function Su(e,t,n){const o=Tn(n-Na(e-t),0)/n;return(ms(e,t)-o*o*o*n*(1/6))/Tn(1,n)}function Ax(e,t,n){return-Su(-e,-t,n)}function Ox(e,t,n){return-Su(-e,t,n)}function Ex(e,t,n){return Wo(.5+.5*(t-e)/n,0,1)}function qx(e,t,n){return Wo(.5-.5*(t-e)/n,0,1)}function Px(e,t,n){return 1}function qv(e,t,n){const o=n>0?Tx(Wo(e/n,-1,1)):0;return t<0?2*3.14159-o:o}function rh(e,t,n){const o=En(t*t+n*n),a=qv(t,n,o),s=a-1.0472*Mx(a/1.0472),r=s>.5*1.0472?1.0472-s:s,i=o*zx(r),l=o*sh(r);return e[0]=i,e[1]=l,e}function $x(e,t,n,o){rh(sf,t,n);const a=sf[0],s=sf[1];return e[0]=a,e[1]=s,e[2]=o,e}function Ix(e,t,n,o,a,s,r){const i=t,l=n,u=o-sh((n+a)*s)*r;return e[0]=i,e[1]=l,e[2]=u,e}function Pv(e,t,n,o,a,s,r){return En(e*e+n*n)-o-sh(t*s+r)*a}function Dx(e,t,n,o,a,s,r,i){return Na(Pv(e,t,n,o,a,s,r))-i}function d0(e,t,n,o,a,s){const r=e-n,i=t-o,l=Na(r),u=Na(i),c=l-a,d=u-s,h=c,f=d,p=Tn(h,0),v=Tn(f,0);return En(p*p+v*v)+ms(Tn(h,f),0)}function Bx(e,t,n,o,a,s,r,i,l,u,c,d,h){const f=e-o,p=t-a,v=n-s,m=f,g=p,x=v,_=Na(r*m+i*g+l*x),b=En(m*m+g*g+x*x-_*_),z=_,O=0,D=u-h/2,S=d,E=h/2;return ms(d0(b,z,0,0,c,u),d0(b,z,O,D,S,E))}function Nx(e,t,n,o,a,s,r,i,l,u,c,d){const h=e-o,f=t-a,p=n-s,v=h,m=f,g=p,x=v*r+m*i+g*l,_=x>d/2?x-d:-x,k=r*x,b=i*x,z=l*x,O=v-k,D=m-b,S=g-z,E=Na(En(O*O+D*D+S*S)-u)-c;return _>0?En(_*_+Tn(E,0)*Tn(E,0)):Tn(E,_)}function ih(e,t,n,o){const a=t-n;if(a<=0){const s=a,r=Tn(e,0);return En(s*s+r*r)}if(a>=o){const s=a-o,r=Tn(e,0);return En(s*s+r*r)}return Tn(e,Tn(-a,a-o))}function Fx(e,t,n,o,a,s,r,i,l,u){const c=e,d=t;rh(rf,c,d);const h=rf[0],f=rf[1],p=h-r,v=f-i,m=Su(En(c*c+d*d)-s,En(p*p+v*v)-l,u);return ih(m,n,o,a)}function $v(e,t,n,o,a,s,r,i){const l=a-n,u=s-o,c=l,d=u,h=e-n,f=t-o,p=h,v=f,m=r-a,g=i-s,x=m,_=g,k=e-a,b=t-s,z=k,O=b,D=n-r,S=o-i,E=D,C=S,y=e-r,A=t-i,M=y,F=A,$=d*p+-c*v,W=_*z+-x*O,B=C*M+-E*F;if($>0||W>0||B>0){const T=c*Wo((c*p+d*v)/(c*c+d*d),0,1),V=d*Wo((c*p+d*v)/(c*c+d*d),0,1),q=En((T-p)*(T-p)+(V-v)*(V-v)),N=x*Wo((x*z+_*O)/(x*x+_*_),0,1),H=_*Wo((x*z+_*O)/(x*x+_*_),0,1),J=En((N-z)*(N-z)+(H-O)*(H-O)),re=E*Wo((E*M+C*F)/(E*E+C*C),0,1),Z=C*Wo((E*M+C*F)/(E*E+C*C),0,1),ue=En((re-M)*(re-M)+(Z-F)*(Z-F));return ms(ms(q,J),ue)}return Tn(Tn($/En(c*c+d*d),W/En(x*x+_*_)),B/En(E*E+C*C))}function Vx(e,t,n,o,a,s,r,i,l,u,c,d){return ih($v(e,t,o,a,s,r,i,l),n,u,c)-d}const Iv=Object.freeze(Object.defineProperty({__proto__:null,box2:d0,extrudeZ:ih,opScPolarFold:$x,opScSmoothIntersect:Ax,opScSmoothIntersectShare:qx,opScSmoothSubtract:Ox,opScSmoothSubtractShare:Px,opScSmoothUnion:Su,opScSmoothUnionShare:Ex,opScWaveZ:Ix,polarAngle:qv,polarFold:rh,sdLpBox:Cx,sdLpCone:Rx,sdScCylinders:Bx,sdScHub:Fx,sdScTriangleExtrusion:Vx,sdScTubular:Nx,sdScWave:Pv,sdScWaveShell:Dx,triangle2:$v},Symbol.toStringTag,{value:"Module"})),Go=e=>Math.hypot(...e),sc=(e,t)=>e.map((n,o)=>(n+t[o])/2),mp=(e,t=0)=>{const n=e.reduce((o,a)=>o.map((s,r)=>s+a[r]/e.length),[0,0,0]);return[...n,Math.max(...e.map(o=>Go(o.map((a,s)=>a-n[s]))))+t]},vp={sdSphere:({r:e})=>[0,0,0,Math.abs(e)],sdBox:({b:e})=>[0,0,0,Go(e)],sdRoundBox:({b:e,r:t})=>[0,0,0,Go(e)+Math.abs(t)],sdBoxFrame:({b:e})=>[0,0,0,Go(e)],sdTorus:({R:e,r:t})=>[0,0,0,Math.abs(e)+Math.abs(t)],sdCappedTorus:({R:e,r:t})=>[0,0,0,Math.abs(e)+Math.abs(t)],sdLink:({R:e,r:t,le:n})=>[0,0,0,Math.abs(e)+Math.abs(t)+Math.abs(n)],sdCapsule:({a:e,b:t,r:n})=>[...sc(e,t),Go(e.map((o,a)=>o-t[a]))/2+Math.abs(n)],sdVerticalCapsule:({h:e,r:t})=>[0,e/2,0,Math.abs(e)/2+Math.abs(t)],sdCylinder:({a:e,b:t,r:n})=>[...sc(e,t),Go(e.map((o,a)=>o-t[a]))/2+Math.abs(n)],sdVerticalCylinder:({h:e,r:t})=>[0,0,0,Math.hypot(e,t)],sdRoundedCylinder:({h:e,r:t,re:n})=>[0,0,0,Math.hypot(Math.abs(e)+Math.abs(n),2*Math.abs(t))],sdCappedVerticalCone:({h:e,r1:t,r2:n})=>[0,0,0,Math.hypot(e,Math.max(Math.abs(t),Math.abs(n)))],sdCappedCone:({a:e,b:t,ra:n,rb:o})=>[...sc(e,t),Go(e.map((a,s)=>a-t[s]))/2+Math.max(Math.abs(n),Math.abs(o))],sdRoundVerticalCone:({h:e,r1:t,r2:n})=>[0,e/2,0,Math.abs(e)/2+Math.max(Math.abs(t),Math.abs(n))],sdRoundCone:({a:e,b:t,r1:n,r2:o})=>[...sc(e,t),Go(e.map((a,s)=>a-t[s]))/2+Math.max(Math.abs(n),Math.abs(o))],sdTaperedBox:({b1:e,b2:t,o:n,h:o,r:a})=>[n[0]/2,o/2,n[1]/2,Math.hypot(Math.max(e[0],t[0])+Math.abs(n[0])/2,o/2,Math.max(e[1],t[1])+Math.abs(n[1])/2)+Math.abs(a)],sdSolidAngle:({r:e})=>[0,0,0,Math.abs(e)],sdOctahedron:({s:e})=>[0,0,0,Math.abs(e)],sdPyramid:({h:e})=>[0,0,0,Math.hypot(Math.abs(e),.75)],sdHexPrism:({h:e})=>[0,0,0,Math.hypot(e[0]*1.155,e[1])],sdTriPrism:({h:e})=>[0,0,0,Math.hypot(e[0],e[1])],sdBezier:({A:e,B:t,C:n})=>mp([e,t,n]),udTriangle:({a:e,b:t,c:n})=>mp([e,t,n]),sdBunny:()=>[0,0,0,1],sdLpBox:({b:e})=>[0,0,0,Go(e)],sdLpCone:({r:e,h:t})=>[0,0,0,Math.hypot(e,t)]},Lx={sdGyroid:()=>Math.sqrt(3),sdPlane:({n:e})=>Math.max(1,Go(e))},Gx=new Set(["sdInfiniteCylinder","sdInfiniteCone","sdCone","sdConeBound","sdOctahedronBound"]);function Dv(e,t){if(!e||!t)return null;const n=Go([t[0]-e[0],t[1]-e[1],t[2]-e[2]]);if(n+t[3]<=e[3])return e;if(n+e[3]<=t[3])return t;const o=(n+e[3]+t[3])/2,a=(o-e[3])/n;return[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a,o]}const io=e=>({default:e,min:0,max:1}),lf={default:hn(1,1,1)},Pc={r:io(1),g:io(1),b:io(1),a:io(1),metallic:io(0),roughness:io(.5),emissiveColor:{default:hn(0,0,0)},emissiveIntensity:{default:1,min:0,max:100},clearCoat:{isEnabled:{default:!1},intensity:io(1),roughness:io(0),indexOfRefraction:{default:1.5,min:1,max:3},isTintEnabled:{default:!1},tintColor:lf,tintThickness:{default:1,min:0,max:10}},sheen:{isEnabled:{default:!1},intensity:io(1),color:lf,roughness:io(.5)},anisotropy:{isEnabled:{default:!1},intensity:io(1),direction:{default:{x:1,y:0}}},iridescence:{isEnabled:{default:!1},intensity:io(1),indexOfRefraction:{default:1.3,min:1,max:3},minimumThickness:{default:100,min:0,max:2e3},maximumThickness:{default:400,min:0,max:2e3}},subSurface:{isRefractionEnabled:{default:!1},refractionIntensity:io(1),indexOfRefraction:{default:1.5,min:1,max:3},isTranslucencyEnabled:{default:!1},translucencyIntensity:io(1),tintColor:lf,tintColorAtDistance:{default:1,min:.001,max:100},minimumThickness:{default:0,min:0,max:10},maximumThickness:{default:1,min:0,max:10}}},lh=e=>oh(Pc,e),Bv=new Set(["r","g","b","a","metallic","roughness"]),Nv=e=>Object.fromEntries(Object.entries(lh(e)).filter(([t])=>!Bv.has(t))),Ux=e=>!e||Object.keys(e).every(t=>Bv.has(t)),jx=JSON.stringify(Nv({})),Wx=e=>Ux(e)?jx:JSON.stringify(Nv(e)),$r=(e,t)=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):t,Hx=(e={})=>[$r(e.r,1),$r(e.g,1),$r(e.b,1),$r(e.a,1),$r(e.metallic,0),$r(e.roughness,.5)],ch=new Set(["opTranslate","op90RotateX","op90RotateY","op90RotateZ","opRotateX","opRotateY","opRotateZ","opRotateE","opScale","opTransform"]),Kx=e=>[...new Set([...e].map(t=>ch.has(t)?"opAffine":t))],In=16,$c=1024,uh={f32:1,vec2:2,vec3:3,vec4:4},yi=e=>nt[e].kind==="combine"?0:nt[e].params.reduce((t,[,n])=>t+uh[n],0)+(nt[e].kind==="shape"?1:0),vr=e=>Math.ceil(yi(e)/4),cf={m:[1,0,0,0,0,1,0,0,0,0,1,0],scale:1,folded:!1},Fa=-2,co=-3,to=-4,ku=3e38,Xx={opUnion:{below:()=>0,beyond:()=>0},opSmoothUnion:{below:e=>e/4,beyond:e=>e},opChamferUnion:{below:e=>e/2,beyond:e=>e},opSubtract:{below:()=>0,beyond:()=>0,cut:!0},opIntersect:{below:()=>0},opSmoothSubtract:{below:e=>e/4,beyond:e=>e,cut:!0},opSmoothIntersect:{below:e=>e/4},opChamferSubtract:{below:()=>0,beyond:e=>e,cut:!0},opChamferIntersect:{below:()=>0}},Yx=new Set(["opSubtract","opSmoothSubtract","opChamferSubtract"]),Qx=new Set(["opIntersect","opSmoothIntersect","opChamferIntersect"]),Fv=e=>e.op?.startsWith("bjs"),Ic=e=>Fv(e)||nt[e.op]?.kind==="combine"&&(e.children??[]).every(Ic),Zx={op:"sdSphere",args:{r:0},modifiers:[{op:"opTranslate",args:{t:[0,0,1e9]}}]},Jx=(e,t)=>e?t?e[3]<=t[3]?e:t:e:t,uf=[0,0,0,3e38],Qn=3,Il=3e38,il=()=>1,gp=(e,t,n,o)=>t?1+Math.abs(e)*(Math.hypot(t[n],t[o])+t[3]):1/0,e3={opSymmetryX:il,opSymmetryY:il,opSymmetryZ:il,opElongate:il,opScPolarFold:il,opTwist:({k:e},t)=>gp(e,t,0,2),opCheapBend:({k:e},t)=>gp(e,t,0,1),opScWaveZ:({f:e,a:t})=>1+Math.abs(t*e)},t3=new Set(["opTwist","opCheapBend"]),n3=e=>e&&[...e.slice(0,3),e[3]*Math.sqrt(3)],yp=(e,t,n)=>e==="opDisplace"?t+n:Math.max(t,n),df=e=>e<Il?e:Il;function bp({m:e,scale:t}){const n=[0,1,2].map(i=>[e[i],e[4+i],e[8+i]]),o=(i,l)=>i[0]*l[0]+i[1]*l[1]+i[2]*l[2],a=n.map(i=>Math.sqrt(o(i,i))),s=[[0,1],[1,2],[0,2]].map(([i,l])=>Math.abs(o(n[i],n[l]))/(a[i]*a[l])),r=Math.max(...s)<1e-6;return t*(r?Math.max(...a):Math.hypot(...a))}const ou=new Set([Fa,co,to]),o3={sdEllipsoid:({r:e})=>[0,0,0,Math.max(...e.map(Math.abs))]},ff=(e,t)=>Dv(e,e.map((n,o)=>o===t?-n:n)),hf=(e,t)=>[...e.slice(0,3),e[3]+t];function pf([e,t,n,o],a){const s=[0,0,0];return s[a]=n,[...s,Math.hypot(Math.hypot(e,t)+o,o)]}const xp={opSymmetryX:e=>ff(e,0),opSymmetryY:e=>ff(e,1),opSymmetryZ:e=>ff(e,2),opElongate:(e,{h:t})=>hf(e,Math.hypot(...t)),opLimArray:(e,{c:t,lim:n})=>hf(e,Math.abs(t)*Math.hypot(...n)),opScWaveZ:(e,{a:t})=>hf(e,Math.abs(t)),opScPolarFold:e=>pf(e,2),opCheapBend:e=>pf(e,2),opTwist:e=>pf(e,1)};function mf(e,t){if(!e)return null;const[n,o,a,s,r,i,l,u,c,d,h,f]=t.m,p=n*(i*h-l*d)-o*(r*h-l*c)+a*(r*d-i*c),v=e[0]-s,m=e[1]-u,g=e[2]-f;return[((i*h-l*d)*v+(a*d-o*h)*m+(o*l-a*i)*g)/p,((l*c-r*h)*v+(n*h-a*c)*m+(a*r-n*l)*g)/p,((r*d-i*c)*v+(o*c-n*d)*m+(n*i-o*r)*g)/p,e[3]*t.scale]}function ll(e,t){let n=0;return Object.fromEntries(nt[e].params.map(([o,a])=>{const s=t.slice(n,n+=uh[a]);return[o,s.length===1?s[0]:s]}))}const a3=(e,t)=>(Array.isArray(e)?e:[e??0]).slice(0,uh[t]),Dc=(e,t={})=>e==="opTransform"?t.transform:nt[e].params.flatMap(([n,o])=>a3(t[n],o)),s3=e=>({m:[e[0],e[4],e[8],e[12],e[1],e[5],e[9],e[13],e[2],e[6],e[10],e[14]],scale:1/Math.hypot(e[0],e[1],e[2])}),rc=new Float64Array(3),r3={...Ev,...Iv},Vv=(e,t,[n,o,a])=>(r3[e](rc,n,o,a,...t),[rc[0],rc[1],rc[2]]),i3=({m:e},[t,n,o])=>[0,4,8].map(a=>e[a]*t+e[a+1]*n+e[a+2]*o+e[a+3]);function au(e,t){const n=Dc(e,t),o=(i,l,u)=>Vv(e,n,[i,l,u]),a=o(0,0,0),s=[o(1,0,0),o(0,1,0),o(0,0,1)].map(i=>i.map((l,u)=>l-a[u]));return{m:[0,1,2].flatMap(i=>[s[0][i],s[1][i],s[2][i],a[i]]),scale:1/Math.hypot(...s[0])}}function f0(e,t){const n=[];for(let o=0;o<3;o++)for(let a=0;a<4;a++){let s=a===3?t.m[4*o+3]:0;for(let r=0;r<3;r++)s+=t.m[4*o+r]*e.m[4*r+a];n.push(s)}return{m:n,scale:e.scale*t.scale,folded:!0}}function hr(e,t=null){Fv(e)&&(e={op:"opUnion",args:{},modifiers:[],children:[]});const n=[],o=[],a=[],s=[],r=$=>s.includes($)?s.indexOf($):s.push($)-1,i=[],l=new Set;let u=0,c=0,d=1,h=0;const f=$=>{const W=$==="point"?d++:h++;if(W>=In)throw new Error(`a scene this deep needs more than ${In} ${$} registers`);return W},p=($,W,B,T,V)=>{const q={bound:Fa,cut:co,first:to}[$];for(q===void 0&&l.add($),["shape","combine"].includes(nt[$]?.kind)&&c++,i.push(`${$} ${W} ${B}`),n.push(q??nt[$].code,W,B,T,...V);n.length%4;)n.push(0)};let v=-1;const m=($,W)=>{if(v=-1,!W.folded)return $;const B=f("point");return v=n.length+4,p("opAffine",B,$,0,W.m),B};let g=null,x=!0,_=0,k=!1;const b=($,W)=>{for(let B=0;B<W.length;B++)g[$+B]=W[B]},z=($,W)=>{let B=-1,T=null;const V=W.op==="opTransform"?null:au(W.op,W.args);return()=>B===_?T:(B=_,T=f0($(),V??s3(W.args.transform)))};function O($,W,B,T,V=1,q=()=>cf,N=n3(t)){const H=d,J=[];for(const ke of $.modifiers??[])if(ch.has(ke.op))B=f0(B,au(ke.op,ke.args)),q=z(q,ke);else if(nt[ke.op]?.kind==="warp"){x=!1,k||=t3.has(ke.op);const Ie=Dc(ke.op,ke.args),$e=bp(B)/B.scale,De=N&&[...i3(B,N),N[3]*$e],Oe=e3[ke.op]?.(ll(ke.op,Ie),De)??1/0;V*=$e*Oe,N=De&&Oe<1/0?[...Vv(ke.op,Ie,De),De[3]*Oe]:null,J.push({op:ke.op,values:Ie,move:B}),W=m(W,B),B={...cf,scale:B.scale};const K=f("point");p(ke.op,K,W,0,Ie),W=K}const re=nt[$.op]?.kind;let Z=null,ue=null,ie=null,te=1/0;const de=($.children??[]).filter(ke=>!Ic(ke));if(re==="combine"&&de.length){const ke=($.args?.[nt[$.op].params[0]?.[0]]??0)*B.scale,Ie=Xx[$.op],$e=Ie?.beyond&&W===0,De=(Re,be=Ie?.cut?"cut":"bound")=>{if(!$e)return Re();const Ae=n.length,Le=te;p(be,T,0,Ie.beyond(ke),[...uf,u++,0,0,be==="first"?-1:Oe]);const ot=Re();return n[Ae+2]=(n.length-Ae)/4-Qn,n.splice(Ae+4,4,...ot.sphere??uf),n[Ae+9]=df(ot.lipschitz),be!=="first"&&(n[Ae+10]=df(Le)),{...ot,refill:()=>{const ut=ot.refill();return b(Ae+4,ut.sphere??uf),ut}}},Oe=$e&&!Ie.cut?u:-1,K=()=>O(de[0],W,B,T,V,q,N),le=$e&&!Ie.cut?De(K,"first"):K();({sphere:ue,holds:ie,lipschitz:te}=le);const me=Re=>De(()=>{const be=f("distance"),Ae=O(Re,W,B,be,V,q,N);return p($.op,T,be,ke,[]),h--,te=yp($.op,te,Ae.lipschitz),Ae}),_e=Qx.has($.op)?Jx:Dv,He=(Re,be)=>({sphere:_e(Re.sphere,be.sphere),holds:_e(Re.holds,be.holds)}),Pe=(Re,be)=>({...He(Re,be),lipschitz:yp($.op,Re.lipschitz,be.lipschitz),refill:()=>He(Re.refill(),be.refill())}),he=Re=>{if(Re.length<4||Ie?.cut)return Re.map(me).reduce(Pe);const be=Re.length>>1;return De(()=>Pe(he(Re.slice(0,be)),he(Re.slice(be))))},xe=de.length>1?he(de.slice(1)):{sphere:ue,holds:ie,refill:null},ye=(Re,be)=>{const Ae=Yx.has($.op)?Re:_e(Re,be);return Ae&&Ie?[...Ae.slice(0,3),Ae[3]+Ie.below(ke)]:null};ue=ye(ue,xe.sphere),ie=ye(ie,xe.holds),Z=()=>{const Re=le.refill(),be=xe.refill?.()??Re;return{sphere:ye(Re.sphere,be.sphere),holds:ye(Re.holds,be.holds)}}}else if(re==="shape"){const[ke,Ie,$e,De,Oe,K]=Hx($.material),le=Dc($.op,$.args);a.push({address:o.length/4,id:$.id??a.length});const me=r(Wx($.material)),_e=o.length+7;o.push(ke,Ie,$e,De,$.id??a.length-1,Oe,K,wp(me,_p(B))),p($.op,T,m(W,B),a.length-1,[...le,B.scale]);const He=vp[$.op]?.(ll($.op,le))??null,Pe=He?null:o3[$.op]?.(ll($.op,le))??null,he=Re=>{const be=mf(He,Re);return{sphere:be,holds:be??mf(Pe,Re)}};({sphere:ue,holds:ie}=he(B));const xe=v;a.at(-1).affine=xe,Z=()=>{const Re=q();return xe>=0&&b(xe,Re.m),g[n.length+_e]=wp(me,_p(Re)),he(Re)};const ye=Lx[$.op]?.(ll($.op,le))??(vp[$.op]||Gx.has($.op)?1:1/0);te=V*bp(B)*ye}else throw new Error(`no shape or combination ${$.op}`);for(const ke of($.modifiers??[]).filter(Ie=>nt[Ie.op]?.kind==="modify")){x=!1;const Ie=Dc(ke.op,ke.args).map(De=>De*B.scale);p(ke.op,T,0,0,Ie);const $e=De=>De&&[...De.slice(0,3),De[3]+Math.abs(Ie[0])];[ue,ie]=[$e(ue),$e(ie)]}d=H;for(const{op:ke,values:Ie,move:$e}of J.reverse()){const De=Oe=>Oe&&xp[ke]?mf(xp[ke]([...Oe.slice(0,3),Oe[3]/$e.scale],ll(ke,Ie)),$e):null;[ue,ie]=[De(ue),De(ie)]}return{sphere:ue,holds:ie,lipschitz:te,refill:Z}}const D=f("distance"),S=O(Ic(e)?Zx:e,0,cf,D),{lipschitz:E}=S,C=Ic(e)?null:S.holds,y=n.length/4;n.push(-1,0,0,0);let A=0;const M=[];for(let $=0;$<4*y;$+=4){const W=n[$];for(;M.length&&M.at(-1)[0]<=$;)M.pop();if(d3.has(W)&&(n[$+3]=y+1+2*n[$+3]),ou.has(W)){const B=(M.at(-1)?.[1]??0)+n[$+3];M.push([$+4*(Qn+n[$+2]),B]),A=Math.max(A,B)}$+=4*(ou.has(W)?Qn-1:vr(zu[W]))}if(g=Float32Array.from([...n,...o]),k&&!t&&C)return hr(e,C);const F={texels:g,length:y,structure:i.join(";"),ops:l,bound:C,bounds:u,nodes:c,shapes:a,slots:s.map($=>JSON.parse($)),lipschitz:df(E),slack:A,regional:k};return F.refill=()=>x?(_++,F.bound=S.refill().holds,F):Object.assign(F,hr(e)),F}const _p=e=>e.folded?[e.m[4],e.m[5],e.m[6]]:[0,1,0],l3=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])+t[3]<=e[3],c3=1.25;function u3(e,t){if(t?.structure!==e.structure)return e;const n=(a,s)=>l3(a,s)?a:[...s.slice(0,3),s[3]*c3],{texels:o}=e;for(let a=0;a<4*e.length;a+=4){const s=o[a];if(ou.has(s)){const r=t.texels.subarray(a+4,a+8),i=o.subarray(a+4,a+8);i[3]<ku&&i.set(n(r,i))}a+=4*(ou.has(s)?Qn-1:vr(zu[s]))}return e.bound&&t.bound&&!e.regional&&(e.bound=n(t.bound,e.bound)),e}function wp(e,[t,n,o]){const a=Math.abs(t)+Math.abs(n)+Math.abs(o)||1;let s=t/a,r=o/a;n<0&&([s,r]=[(1-Math.abs(r))*Math.sign(s||1),(1-Math.abs(s))*Math.sign(r||1)]);const i=l=>Math.round((l*.5+.5)*511);return e+64*(i(s)+512*i(r))}const zu=Object.fromEntries(Object.entries(nt).map(([e,t])=>[t.code,e])),d3=new Set(Object.values(nt).filter(e=>e.kind==="shape").map(e=>e.code));function Lv({texels:e}){const t=Math.ceil(e.length/4/$c),n=new Float32Array(4*$c*t);return n.set(e),{width:$c,height:t,data:n}}const Ko=2,Xo=1024,dh=new Float32Array(1),Gv=new Uint32Array(dh.buffer),Sp=e=>(dh[0]=e,Gv[0]),su=e=>(Gv[0]=e,dh[0]);function f3(e,t,n,o){const a=e[4],s=su(e[3]);let r=2*s/a;const i=[0,1,2].map(h=>su(e[h])-s),l=[t,n,o];let u=l.map((h,f)=>Math.floor((h-i[f])/r));if(!a||u.some(h=>h<0||h>=a))return{record:-1,low:i,side:0};let c=Ko+u[0]+a*(u[1]+a*u[2]);const d=e[5];for(;e[4*c+3];)u.forEach((h,f)=>i[f]+=h*r),r/=d,u=l.map((h,f)=>Math.min(d-1,Math.max(0,Math.floor((h-i[f])/r)))),c=e[4*c+3]+u[0]+d*(u[1]+d*u[2]);return{record:c,low:i.map((h,f)=>h+u[f]*r),side:r}}function h3(e,{record:t,low:n,side:o},a,s,r){const i=su(e[4*t]),l=su(e[6])*Math.hypot(a-n[0]-o/2,s-n[1]-o/2,r-n[2]-o/2);return i>0?i-l:i+l}const p3=(e,t)=>t<0?[0,2]:[e[4*t+1],e[4*t+2]],m3={wgsl:e=>`fn sdfCellTexel(i: i32) -> vec4u { return textureLoad(sdfCells, vec2i(i % ${e}, i / ${e}), 0); }
fn sdfEntry(i: i32) -> i32 {
  let at = i32(sdfCellTexel(1).w) * 4 + i;
  return i32(sdfCellTexel(at / 4)[at % 4]);
}
// the cell holding p and its low corner and side, or a record of -1 outside the region
struct SdfCell { record: i32, low: vec3f, side: f32 }
fn sdfCellAt(p: vec3f) -> SdfCell {
  let region = bitcast<vec4f>(sdfCellTexel(0));
  let grid = sdfCellTexel(1);
  var side = 2.0 * region.w / f32(grid.x);
  var low = region.xyz - region.w;
  var at = vec3i(floor((p - low) / side));
  let n = i32(grid.x);
  if (n == 0 || any(at < vec3i(0)) || any(at >= vec3i(n))) { return SdfCell(-1, low, side); }
  var record = ${Ko} + at.x + n * (at.y + n * at.z);
  let split = i32(grid.y);
  loop {
    let children = i32(sdfCellTexel(record).w);
    if (children == 0) { break; }
    low = low + vec3f(at) * side;
    side = side / f32(split);
    at = clamp(vec3i(floor((p - low) / side)), vec3i(0), vec3i(split - 1));
    record = children + at.x + split * (at.y + split * at.z);
  }
  return SdfCell(record, low + vec3f(at) * side, side);
}
fn sdfCellOf(p: vec3f) -> i32 { return sdfCellAt(p).record; }
fn sdfFarBound(cell: SdfCell, p: vec3f) -> f32 {
  let centre = bitcast<f32>(sdfCellTexel(cell.record).x);
  let reach = bitcast<f32>(sdfCellTexel(1).z) * length(p - cell.low - 0.5 * cell.side);
  return select(centre + reach, centre - reach, centre > 0.0);
}
fn sdfReach(p: vec3f, dir: vec3f) -> vec2f {
  let cell = sdfCellAt(p);
  if (cell.record < 0) { return vec2f(-1.0, 0.0); }
  let exits = (select(cell.low, cell.low + cell.side, dir > vec3f(0.0)) - p) / dir;
  let exit = min(min(exits.x, exits.y), exits.z);
  let least = bitcast<f32>(sdfCellTexel(cell.record).x) - bitcast<f32>(sdfCellTexel(1).z) * cell.side * 0.8660254;
  return vec2f(least, max(exit, 0.0) + cell.side * 1e-3);
}`,glsl:e=>`uniform highp usampler2D sdfCells;
uvec4 sdfCellTexel(int i) { return texelFetch(sdfCells, ivec2(i % ${e}, i / ${e}), 0); }
int sdfEntry(int i) {
  int at = int(sdfCellTexel(1).w) * 4 + i;
  // a component picked by comparison: some mobile drivers misread a vector indexed by a variable
  uvec4 t = sdfCellTexel(at / 4);
  int k = at % 4;
  return int(k == 0 ? t.x : k == 1 ? t.y : k == 2 ? t.z : t.w);
}
struct SdfCell { int record; vec3 low; float side; };
SdfCell sdfCellAt(vec3 p) {
  vec4 region = uintBitsToFloat(sdfCellTexel(0));
  uvec4 grid = sdfCellTexel(1);
  float side = 2.0 * region.w / float(grid.x);
  vec3 low = region.xyz - region.w;
  ivec3 at = ivec3(floor((p - low) / side));
  int n = int(grid.x);
  if (n == 0 || any(lessThan(at, ivec3(0))) || any(greaterThanEqual(at, ivec3(n)))) { return SdfCell(-1, low, side); }
  int record = ${Ko} + at.x + n * (at.y + n * at.z);
  int split = int(grid.y);
  while (true) {
    int children = int(sdfCellTexel(record).w);
    if (children == 0) { break; }
    low = low + vec3(at) * side;
    side = side / float(split);
    at = clamp(ivec3(floor((p - low) / side)), ivec3(0), ivec3(split - 1));
    record = children + at.x + split * (at.y + split * at.z);
  }
  return SdfCell(record, low + vec3(at) * side, side);
}
int sdfCellOf(vec3 p) { return sdfCellAt(p).record; }
float sdfFarBound(SdfCell cell, vec3 p) {
  float centre = uintBitsToFloat(sdfCellTexel(cell.record).x);
  float reach = uintBitsToFloat(sdfCellTexel(1).z) * length(p - cell.low - 0.5 * cell.side);
  return centre > 0.0 ? centre - reach : centre + reach;
}
vec2 sdfReach(vec3 p, vec3 dir) {
  SdfCell cell = sdfCellAt(p);
  if (cell.record < 0) { return vec2(-1.0, 0.0); }
  vec3 exits = (mix(cell.low, cell.low + cell.side, greaterThan(dir, vec3(0.0))) - p) / dir;
  float exit = min(min(exits.x, exits.y), exits.z);
  float least = uintBitsToFloat(sdfCellTexel(cell.record).x) - uintBitsToFloat(sdfCellTexel(1).z) * cell.side * 0.8660254;
  return vec2(least, max(exit, 0.0) + cell.side * 1e-3);
}`},v3=e=>m3[e](Xo);function vf(e){const t=new Uint32Array(4*Xo);return t.set([0,0,0,0,0,0,0,Ko,0,e]),t}const g3={f32:1,vec2:2,vec3:3,vec4:4},Dl="xyzw",or=["x","y","z"],ic="0.0001";function Uv(e,t){const n=Object.assign({},...e.map(s=>s.FUNCTIONS)),o=new Set,a=s=>{o.has(s)||!n[s]||(n[s].uses.forEach(a),o.add(s))};return t.forEach(a),[...e.map(s=>s.CONSTANTS).filter(Boolean),...[...o].map(s=>n[s].code)]}function y3(e,t){let n=0;return nt[t].params.map(([,o])=>{const a=Array.from({length:g3[o]},(r,i)=>n+i);n+=a.length;const s=a[0]>>2;return a.length===4&&a[0]%4===0?`t${s}`:a.every(r=>r>>2===s)?`t${s}.${a.map(r=>Dl[r&3]).join("")}`:e.construct(o,a.map(r=>`t${r>>2}.${Dl[r&3]}`))})}const Ir=(e,t)=>e.construct("vec3",or.map(t));function b3(e,t,n,o,a){return[..._3(e,t,n,o,a),"if (pair) {",...x3(e,t,n,o).map(s=>`  ${s}`),"}"]}function x3(e,t,{a:n,b:o,c:a},s){const{kind:r}=nt[t];if(r==="warp")return[`others[${n}] = ${e.call(t,[`others[${o}]`,...s])};`];if(r==="modify")return[`otherDistances[${n}] = ${e.call(t,[`otherDistances[${n}]`,...s])};`];if(r==="shape"){const l=yi(t)-1;return[`otherDistances[${n}] = ${e.call(t,[`others[${o}]`,...s])} * t${l>>2}.${Dl[l&3]};`]}const i=nt[t].params.length?[a]:[];return[`otherDistances[${n}] = ${e.call(t,[`otherDistances[${n}]`,`otherDistances[${o}]`,...i])};`]}function _3(e,t,{a:n,b:o,c:a},s,r){const{kind:i}=nt[t];if(i==="warp"){const u=d=>e.call(t,[Ir(e,h=>`points[${o}].${h} + ${ic} * j${d}[${o}].${h}`),...s]),c=r[`${t}Along`]?or.map(d=>`j${d}[${n}] = ${e.call(`${t}Along`,[`points[${o}]`,`j${d}[${o}]`,...s])};`):or.flatMap(d=>[e.declare(!1,`m${d}`,"vec3",u(d)),`j${d}[${n}] = ${Ir(e,h=>`(m${d}.${h} - q.${h}) / ${ic}`)};`]);return[e.declare(!1,"q","vec3",e.call(t,[`points[${o}]`,...s])),...c,`points[${n}] = q;`]}if(i==="modify")return[...r[`${t}Weight`]?[`grads[${n}] = ${Ir(e,u=>`grads[${n}].${u} * ${e.call(`${t}Weight`,[`distances[${n}]`,...s])}`)};`]:[],`distances[${n}] = ${e.call(t,[`distances[${n}]`,...s])};`];if(i==="shape"){const u=yi(t)-1,c=s,d=`t${u>>2}.${Dl[u&3]}`;return[...r[`${t}Gradient`]?[e.declare(!1,"g","vec4",e.call(`${t}Gradient`,[`points[${o}]`,...c]))]:[e.declare(!1,"g0","f32",e.call(t,[`points[${o}]`,...c])),e.declare(!1,"g","vec4",e.construct("vec4",["g0",...or.map(f=>`(${e.call(t,[Ir(e,p=>`points[${o}].${p}${p===f?` + ${ic}`:""}`),...c])} - g0) / ${ic}`)]))],`distances[${n}] = g.x * ${d};`,`grads[${n}] = ${Ir(e,f=>`${d} * (g.y * j${f}[${o}].x + g.z * j${f}[${o}].y + g.w * j${f}[${o}].z)`)};`,`ids[${n}] = sdfTexel(${e.int(a)} + 1).x;`]}const l=nt[t].params.length?[a]:[];return[e.declare(!1,"d1","f32",`distances[${n}]`),e.declare(!1,"d2","f32",`distances[${o}]`),r[`${t}Weights`]?e.declare(!1,"w","vec2",e.call(`${t}Weights`,["d1","d2",a])):e.declare(!1,"w","vec2",e.construct("vec2",[e.call(`${t}Share`,["d1","d2",a]),`1.0 - ${e.call(`${t}Share`,["d1","d2",a])}`])),`grads[${n}] = ${Ir(e,u=>`w.x * grads[${n}].${u} + w.y * grads[${o}].${u}`)};`,`ids[${n}] = ${e.pick(`${e.call(`${t}Share`,["d1","d2",a])} < 0.5`,`ids[${o}]`,`ids[${n}]`)};`,`distances[${n}] = ${e.call(t,["d1","d2",...l])};`]}function fh(e,t,{pc:n,a:o,b:a,c:s},r,i=!1,l={}){const{kind:u}=nt[t],c=i&&u!=="warp"?["sdfNodes = sdfNodes + 1.0;"]:[],d=m=>typeof n=="number"?n+m:`${n} + ${m}`,h=Array.from({length:vr(t)},(m,g)=>e.declare(!1,`t${g}`,"vec4",`sdfTexel(${d(g+1)})`)),f=y3(e,t);if(r==="near")return[...h,...b3(e,t,{a:o,b:a,c:s},f,l),...c];if(u==="warp")return[...h,`points[${o}] = ${e.call(t,[`points[${a}]`,...f])};`];if(u==="modify")return[...h,`distances[${o}] = ${e.call(t,[`distances[${o}]`,...f])};`,...c];if(u==="shape"){const m=yi(t)-1,g=[...h,`distances[${o}] = ${e.call(t,[`points[${a}]`,...f])} * t${m>>2}.${Dl[m&3]};`];return r&&g.push(`colours[${o}] = sdfTexel(${e.int(s)});`,`props[${o}] = sdfTexel(${e.int(s)} + 1);`,`ids[${o}] = props[${o}].x;`),[...g,...c]}const p=nt[t].params.length?[s]:[],v=[e.declare(!1,"d1","f32",`distances[${o}]`),e.declare(!1,"d2","f32",`distances[${a}]`),`distances[${o}] = ${e.call(t,["d1","d2",...p])};`,...c];return r&&v.push(e.declare(!1,"share","f32",e.call(`${t}Share`,["d1","d2",s])),`colours[${o}] = colours[${a}] * (1.0 - share) + colours[${o}] * share;`,`ids[${o}] = ${e.pick("share < 0.5",`ids[${a}]`,`ids[${o}]`)};`,e.declare(!1,"slot","f32",e.pick("share < 0.5",`props[${a}].w`,`props[${o}].w`)),`props[${o}] = props[${a}] * (1.0 - share) + props[${o}] * share;`,`props[${o}].w = slot;`),v}function jv(e,t){const n=t==="near";return[e.array("vec3","points",In),e.array("f32","distances",In),...t===!0?[e.array("vec4","colours",In),e.array("vec4","props",In)]:[],...t?[e.array("f32","ids",In)]:[],...n?[...or.map(o=>e.array("vec3",`j${o}`,In)),e.array("vec3","grads",In)]:[],...n?[e.array("vec3","others",In),e.array("f32","otherDistances",In),"others[0] = pOther;"]:[],...n?[e.declare(!1,"pair","bool","pOther.x != p.x || pOther.y != p.y || pOther.z != p.z")]:[],"points[0] = p;",...n?or.map(o=>`j${o}[0] = ${e.construct("vec3",or.map(a=>a===o?"1.0":"0.0"))};`):[]]}const Wv=(e,t)=>[e.declare(!0,"cell","SdfCell","sdfCellAt(p)"),`if (cell.record >= 0 && ${e.int("sdfCellTexel(cell.record).z")} == 0) {`,...t?[]:[`  ${e.declare(!1,"bound","f32","sdfFarBound(cell, p)")}`,"  if (abs(bound) >= sdfFloor) { return bound; }"],"  cell.record = -1;","}",e.declare(!1,"count","i32",`${e.pick("cell.record < 0","2",e.int("sdfCellTexel(max(cell.record, 0)).z"))}`)],ii=(e,t,n,o)=>o==="near"?`(${ii(e,t,n)} && (!pair || ${kp("others[0]",e,t,n.replaceAll("distances[","otherDistances["))}))`:kp("points[0]",e,t,n),kp=(e,t,n,o)=>`sdfBeyond(dot(${e} - ${t}.xyz, ${e} - ${t}.xyz), ${t}.w + ${n} + ${o})`,h0=(e,t,n,o)=>{const[a,s]=[`-distances[${o}]`,t==="near"?`min(distances[${o}], reach)`:`distances[${o}]`];return typeof n=="boolean"?n?a:s:e.pick(n,a,s)},Hv=(e,t,n,o)=>[`distances[${o}] = sqrt(dot(points[0] - ${t}.xyz, points[0] - ${t}.xyz)) - ${t}.w - ${n};`,`otherDistances[${o}] = sqrt(dot(others[0] - ${t}.xyz, others[0] - ${t}.xyz)) - ${t}.w - ${n};`,`grads[${o}] = ${e.construct("vec3",["0.0","0.0","0.0"])};`,`ids[${o}] = 0.0;`],w3={false:["sdfDistance","f32"],true:["sdfSurface","SdfSurface"],near:["sdfNear","SdfNear"]},Kv=(e,t)=>[`return ${t==="near"?e.construct("SdfNear",[e.construct("vec4",["distances[0]","grads[0].x","grads[0].y","grads[0].z"]),"ids[0]",e.pick("pair","otherDistances[0]","distances[0]")]):t?e.construct("SdfSurface",["colours[0]","ids[0]","props[0]"]):"distances[0]"};`],Xv=(e,t,n,o="")=>{const[a,s]=w3[t];return e.define(`${a}${o}`,t==="near"?[["p","vec3"],["pOther","vec3"],["reach","f32"]]:[["p","vec3"]],s,n.map(r=>`  ${r}`))},S3=(e,t)=>{const n=nt[e].kind,o=n==="combine"?[e,`${e}Share`]:[e];return t?[...o,...{combine:[`${e}Weights`],warp:[`${e}Along`],shape:[`${e}Gradient`],modify:[`${e}Weight`]}[n]]:o};function Yv(e,t,n,{cells:o,count:a,gradient:s}){const r=[...n].flatMap(i=>S3(i,s));return[...e.texels("sdfProgram",$c),...o?[v3(e.language),e.global("f32","sdfFloor")]:[],e.struct("SdfSurface",[["colour","vec4"],["id","f32"],["props","vec4"]]),...s?[e.struct("SdfNear",[["near","vec4"],["id","f32"],["other","f32"]])]:[],...a?[e.global("f32","sdfNodes")]:[],e.define("sdfBeyond",[["dd","f32"],["e","f32"]],"bool",["return e <= 0.0 || dd >= e * e;"]),...Uv(t,r)]}function k3(e,t,n){const o=[...n].filter(s=>nt[s]),a=o.flatMap(s=>nt[s].kind==="combine"?[s,`${s}Share`]:[s]);return{code:[...Uv(t,a),Qv(e,o)].join(`
`),dispatch:s=>e.choose(`${e.int("h.x")}`,o.map(r=>[nt[r].code,fh(e,r,{pc:s,a:e.int("h.y"),b:e.int("h.z"),c:"h.w"},!1)]))}}const Qv=(e,t)=>e.define("sdfLength",[["op","i32"]],"i32",[...e.choose("op",t.map(n=>[nt[n].code,[`return ${vr(n)};`]])),"  return 0;"]),Zv=e=>Object.assign({},...e.map(t=>t.FUNCTIONS)),Jv=e=>e?[!1,!0,"near"]:[!1,!0];function hh(e,t,n,{cells:o=!1,count:a=!1,gradient:s=!1,subgroups:r=!1}={}){const i=[...n].filter(v=>nt[v]),l=Zv(t),u=v=>v==="near"?e.pick(`op == ${to}`,ii("sphere","h.w","reach",v),ii("sphere","h.w",h0(e,v,`op == ${co}`,"a"),v)):`(op != ${to} && ${ii("sphere","h.w",h0(e,v,`op == ${co}`,"a"),v)})`,c=v=>v==="near"?[`  if (op == ${to}) {`,...Hv(e,"sphere","h.w","a").map(m=>`    ${m}`),"  }"]:[],d=v=>e.choose("op",i.map(m=>[nt[m].code,fh(e,m,{pc:"pc",a:"a",b:"b",c:"h.w"},v,a,l)])),h=v=>e.until("pc >= end",[e.declare(!1,"h","vec4","sdfTexel(pc)"),e.declare(!1,"op","i32",e.int("h.x")),e.declare(!1,"a","i32",e.int("h.y")),e.declare(!1,"b","i32",e.int("h.z")),`if (op == ${Fa} || op == ${co} || op == ${to}) {`,`  ${e.declare(!1,"sphere","vec4","sdfTexel(pc + 1)")}`,`  pc = pc + ${Qn};`,...r?[`  ${e.declare(!1,"passes","bool",`pc < until || ${u(v)}`)}`,"  if (passes && pc >= until) {",...c(v).map(m=>`  ${m}`),"    until = pc + b;","  }","  if (subgroupAll(passes)) { pc = pc + b; continue; }"]:[`  if (${u(v)}) {`,...c(v),"    pc = pc + b;","    continue;","  }"],"  continue;","}","if (op < 0) { break; }",...r?["if (pc >= until) {",...d(v).map(m=>`  ${m}`),"}"]:d(v),`pc = pc + 1 + ${e.call("sdfLength",["op"])};`]),f=v=>[e.declare(!1,"list","i32",e.pick("cell.record < 0","0",e.int("sdfCellTexel(max(cell.record, 0)).y"))),...e.until("r >= count",[e.declare(!1,"start","i32","sdfEntry(list + r)"),e.declare(!1,"end","i32","sdfEntry(list + r + 1)"),"r = r + 2;","if (end == 0) {","  if (start >= pc) {",`    ${e.declare(!1,"h","vec4","sdfTexel(start)")}`,`    distances[${e.int("h.y")}] = ${e.float(ku)};`,`    pc = start + ${Qn} + ${e.int("h.z")};`,"  }","  continue;","}","pc = max(pc, start);",...h(v)])],p=v=>[...o?Wv(e,v):[],...jv(e,v),e.declare(!0,"pc","i32",e.int("0")),...r?[e.declare(!0,"until","i32",e.int("0"))]:[],...o?[e.declare(!0,"r","i32",e.int("0")),...f(v)]:[e.declare(!1,"end","i32",e.int("1 << 30")),...h(v)],...Kv(e,v)];return[...Yv(e,t,i,{cells:o,count:a,gradient:s}),Qv(e,i),...Jv(s).map(v=>Xv(e,v,p(v)))].join(`
`)}const z3=/\b(points|distances|colours|props|ids)\[(\d+)\]/g,zp={points:"vec3",distances:"f32",colours:"vec4",props:"vec4",ids:"f32"};function T3(e,t){const n=["points[0] = p;",...t].map(s=>s.replace(z3,"$1_$2")),o=new Set(n.join(`
`).match(/\b(points|distances|colours|props|ids)_\d+\b/g)),a=s=>s==="f32"?"0.0":e.construct(s,["0.0"]);return[...[...o].map(s=>e.declare(!0,s,zp[s.split("_")[0]],a(zp[s.split("_")[0]]))),...n]}function ph(e,t,n,{cells:o=!1,count:a=!1,gradient:s=!1,name:r="",shared:i=void 0,skips:l=!0,scalars:u=!1}={}){const c=n.texels,d=Zv(t),h=new Set,f=(g,x,_)=>{const k=[];for(;g<x;){const[b,z,O,D]=c.subarray(4*g,4*g+4);if(b===Fa||b===co||b===to){const C=g+Qn+O,y=f(g+Qn,C,_).map(F=>`  ${F}`),A=`sdfTexel(${g+1})`,M=`sdfTexel(${g}).w`;b===to&&_==="near"?k.push(`if (${ii(A,M,"reach",_)}) {`,...Hv(e,A,M,z).map(F=>`  ${F}`),"} else {",...y,"}"):b===to||!l?k.push(...y):k.push(`if (!(${ii(A,M,h0(e,_,b===co,z),_)})) {`,...y,"}"),g=C;continue}const S=zu[b];h.add(S);const E={pc:g,a:z,b:O,c:nt[S].kind==="combine"?`sdfTexel(${g}).w`:D};k.push("{",...fh(e,S,E,_,a,d).map(C=>`  ${C}`),"}"),g+=1+vr(S)}return k},p=g=>{const x=[...f(0,n.length,g),...Kv(e,g)],_=u&&g!=="near"?T3(e,x):[...jv(e,g),...x];return[...o?Wv(e,g):[],..._]},v=Jv(s).map(g=>Xv(e,g,p(g),r)),m=i===void 0?h:i&&new Set([...i].filter(g=>nt[g]));return[...m?Yv(e,t,m,{cells:o,count:a,gradient:s}):[],...v].join(`
`)}const M3=new Set("alias break case const continue continuing default discard else enable false fn for if let loop override return struct switch true var while select step mix in out inout uniform float int uint bool vec2 vec3 vec4 mat2 mat3 mat4 sampler2D texture sample input output main lowp mediump highp precision flat smooth centroid invariant layout attribute varying f32 i32 u32 vec2f vec3f vec4f mod active filter common partition".split(" ")),pa=e=>M3.has(e)?`${e}_`:e,ru=e=>{const t=String(e);return/[.e]/.test(t)?t.includes("e")&&!t.includes(".")?t.replace("e",".0e"):t:`${t}.0`},No={f32:"float",bool:"bool",vec2:"vec2",vec3:"vec3",vec4:"vec4",mat4:"mat4",i32:"int"},mh={language:"glsl",type:e=>No[e],ident:pa,float:ru,constant:(e,t)=>`const float ${pa(e)} = ${ru(t)};`,declare:(e,t,n,o)=>`${No[n]??n} ${pa(t)} = ${o};`,pick:(e,t,n)=>`(${e} ? ${t} : ${n})`,construct:(e,t)=>`${No[e]??e}(${t.join(", ")})`,call:(e,t)=>`${e}(${t.join(", ")})`,fn:(e,t)=>`${No[e.returns]} ${pa(e.name)}(${e.params.map(n=>`${No[n.type]} ${pa(n.name)}`).join(", ")}) {
${t(e.node.body.body,1).join(`
`)}
}`,define:(e,t,n,o)=>`${No[n]??n} ${e}(${t.map(([a,s])=>`${No[s]??s} ${a}`).join(", ")}) {
${o.join(`
`)}
}`,global:(e,t)=>`${No[e]} ${t};`,int:e=>`int(${e})`,array:(e,t,n)=>`${No[e]} ${t}[${n}];`,struct:(e,t)=>`struct ${e} { ${t.map(([n,o])=>`${No[o]} ${n};`).join(" ")} };`,until:(e,t)=>[`while (!(${e})) {`,...t.map(n=>`  ${n}`),"}"],choose:(e,t)=>[`switch (${e}) {`,...t.flatMap(([n,o])=>[`  case ${n}: {`,...o.map(a=>`    ${a}`),"    break;","  }"]),"  default: break;","}"],texels:(e,t)=>[`uniform highp sampler2D ${e};`,`vec4 sdfTexel(int i) { return texelFetch(${e}, ivec2(i % ${t}, i / ${t}), 0); }`],loop:(e,t,n,o,a)=>`for (${No[t]} ${e} = ${n}; ${o}; ${a})`},Fo={f32:"f32",bool:"bool",vec2:"vec2f",vec3:"vec3f",vec4:"vec4f",mat4:"mat4x4f",i32:"i32"},hi={language:"wgsl",type:e=>Fo[e],ident:pa,float:ru,constant:(e,t)=>`const ${pa(e)}: f32 = ${ru(t)};`,declare:(e,t,n,o)=>`${e?"var":"let"} ${pa(t)}: ${Fo[n]??n} = ${o};`,pick:(e,t,n)=>`select(${n}, ${t}, ${e})`,construct:(e,t)=>`${Fo[e]??e}(${t.join(", ")})`,call:(e,t)=>`${e}(${t.join(", ")})`,fn:(e,t)=>`fn ${pa(e.name)}(${e.params.map(n=>`${pa(n.name)}: ${Fo[n.type]}`).join(", ")}) -> ${Fo[e.returns]} {
${t(e.node.body.body,1).join(`
`)}
}`,define:(e,t,n,o)=>`fn ${e}(${t.map(([a,s])=>`${a}: ${Fo[s]??s}`).join(", ")}) -> ${Fo[n]??n} {
${o.join(`
`)}
}`,global:(e,t)=>`var<private> ${t}: ${Fo[e]};`,int:e=>`i32(${e})`,array:(e,t,n)=>`var ${t}: array<${Fo[e]}, ${n}>;`,struct:(e,t)=>`struct ${e} { ${t.map(([n,o])=>`${n}: ${Fo[o]}`).join(", ")} }`,until:(e,t)=>["loop {",`  if (${e}) { break; }`,...t.map(n=>`  ${n}`),"}"],choose:(e,t)=>[`switch (${e}) {`,...t.flatMap(([n,o])=>[`  case ${n}: {`,...o.map(a=>`    ${a}`),"  }"]),"  default: {}","}"],texels:(e,t)=>[`fn sdfTexel(i: i32) -> vec4f { return textureLoad(${e}, vec2i(i % ${t}, i / ${t}), 0); }`],loop:(e,t,n,o,a)=>`for (var ${e}: ${Fo[t]} = ${n}; ${o}; ${a})`},C3="",R3={sdBunny:{code:`float sdBunny(vec3 p) {
  if (dot(p, p) > 1.0) {
    return length(p) - 0.8;
  }
  vec4 q = vec4(p, 1.0);
  vec4 f00 = sin(mat4(-3.02, 1.95, -3.42, -0.6, 3.08, 0.85, -2.25, -0.24, -0.29, 1.16, -3.74, 2.89, -0.71, 4.5, -3.24, -3.5) * q);
  vec4 f01 = sin(mat4(-0.4, -3.61, 3.23, -0.14, -0.36, 3.64, -3.91, 2.66, 2.9, -0.54, -2.75, 2.71, 7.02, -5.41, -1.12, -7.41) * q);
  vec4 f02 = sin(mat4(-1.77, -1.28, -4.29, -3.2, -3.49, -2.81, -0.64, 2.79, 3.15, 2.14, -3.85, 1.83, -2.07, 4.49, 5.33, -2.17) * q);
  vec4 f03 = sin(mat4(-0.49, 0.68, 3.05, 0.42, -2.87, 0.78, 3.78, -3.41, -2.65, 0.33, 0.07, -0.64, -3.24, -5.9, 1.14, -4.71) * q);
  vec4 f10 = sin(mat4(-0.34, 0.06, -0.59, -0.76, 0.1, -0.19, -0.12, 0.44, 0.64, -0.02, -0.26, 0.15, -0.16, 0.21, 0.91, 0.15) * f00 + mat4(0.01, 0.54, -0.77, 0.11, 0.06, -0.14, 0.43, 0.51, -0.18, 0.08, 0.39, 0.2, 0.33, -0.49, -0.1, 0.19) * f01 + mat4(0.27, 0.22, 0.43, 0.53, 0.18, -0.17, 0.23, -0.64, -0.14, 0.02, -0.1, 0.16, -0.13, -0.06, -0.04, -0.36) * f02 + mat4(-0.13, 0.29, -0.29, 0.08, 1.13, 0.02, -0.83, 0.32, -0.32, 0.04, -0.31, -0.16, 0.14, -0.03, -0.2, 0.39) * f03 + vec4(0.73, -4.28, -1.56, -1.8)) + f00;
  vec4 f11 = sin(mat4(-1.11, 0.55, -0.12, -1.0, 0.16, 0.15, -0.3, 0.31, -0.01, 0.01, 0.31, -0.42, -0.29, 0.38, -0.04, 0.71) * f00 + mat4(0.96, -0.02, 0.86, 0.52, -0.14, 0.6, 0.44, 0.43, 0.02, -0.15, -0.49, -0.05, -0.06, -0.25, -0.03, -0.22) * f01 + mat4(0.52, 0.44, -0.05, -0.11, -0.56, -0.1, -0.61, -0.4, -0.04, 0.55, 0.32, -0.07, -0.02, 0.28, 0.26, -0.49) * f02 + mat4(0.02, -0.32, 0.06, -0.17, -0.59, 0.0, -0.24, 0.6, -0.06, 0.13, -0.21, -0.27, -0.12, -0.14, 0.58, -0.55) * f03 + vec4(-2.24, -3.48, -0.8, 1.41)) + f01;
  vec4 f12 = sin(mat4(0.44, -0.06, -0.79, -0.46, 0.05, -0.6, 0.3, 0.36, 0.35, 0.12, 0.02, 0.12, 0.4, -0.26, 0.63, -0.21) * f00 + mat4(-0.48, 0.43, -0.73, -0.4, 0.11, -0.01, 0.71, 0.05, -0.25, 0.25, -0.28, -0.2, 0.32, -0.02, -0.84, 0.16) * f01 + mat4(0.39, -0.07, 0.9, 0.36, -0.38, -0.27, -1.86, -0.39, 0.48, -0.2, -0.05, 0.1, -0.0, -0.21, 0.29, 0.63) * f02 + mat4(0.46, -0.32, 0.06, 0.09, 0.72, -0.47, 0.81, 0.78, 0.9, 0.02, -0.21, 0.08, -0.16, 0.22, 0.32, -0.13) * f03 + vec4(3.38, 1.2, 0.84, 1.41)) + f02;
  vec4 f13 = sin(mat4(-0.41, -0.24, -0.71, -0.25, -0.24, -0.75, -0.09, 0.02, -0.27, -0.42, 0.02, 0.03, -0.01, 0.51, -0.12, -1.24) * f00 + mat4(0.64, 0.31, -1.36, 0.61, -0.34, 0.11, 0.14, 0.79, 0.22, -0.16, -0.29, -0.7, 0.02, -0.37, 0.49, 0.39) * f01 + mat4(0.79, 0.47, 0.54, -0.47, -1.13, -0.35, -1.03, -0.22, -0.67, -0.26, 0.1, 0.21, -0.07, -0.73, -0.11, 0.72) * f02 + mat4(0.43, -0.23, 0.13, 0.09, 1.38, -0.63, 1.57, -0.2, 0.39, -0.14, 0.42, 0.13, -0.57, -0.08, -0.21, 0.21) * f03 + vec4(-0.34, -3.28, 0.43, -0.52)) + f03;
  vec4 f20 = sin(mat4(-0.72, 0.23, -0.89, 0.52, 0.38, 0.19, -0.16, -0.88, 0.26, -0.37, 0.09, 0.63, 0.29, -0.72, 0.3, -0.95) * f10 + mat4(-0.22, -0.51, -0.42, -0.73, -0.32, 0.0, -1.03, 1.17, -0.2, -0.03, -0.13, -0.16, -0.41, 0.09, 0.36, -0.84) * f11 + mat4(-0.21, 0.01, 0.33, 0.47, 0.05, 0.2, -0.44, -1.04, 0.13, 0.12, -0.13, 0.31, 0.01, -0.34, 0.41, -0.34) * f12 + mat4(-0.13, -0.06, -0.39, -0.22, 0.48, 0.25, 0.24, -0.97, -0.34, 0.14, 0.42, -0.0, -0.44, 0.05, 0.09, -0.95) * f13 + vec4(0.48, 0.87, -0.87, -2.06)) / 1.4 + f10;
  vec4 f21 = sin(mat4(-0.27, 0.29, -0.21, 0.15, 0.34, -0.23, 0.85, -0.09, -1.15, -0.24, -0.05, -0.25, -0.12, -0.73, -0.17, -0.37) * f10 + mat4(-1.11, 0.35, -0.93, -0.06, -0.79, -0.03, -0.46, -0.37, 0.6, -0.37, -0.14, 0.45, -0.03, -0.21, 0.02, 0.59) * f11 + mat4(-0.92, -0.17, -0.58, -0.18, 0.58, 0.6, 0.83, -1.04, -0.8, -0.16, 0.23, -0.11, 0.08, 0.16, 0.76, 0.61) * f12 + mat4(0.29, 0.45, 0.3, 0.39, -0.91, 0.66, -0.35, -0.35, 0.21, 0.16, -0.54, -0.63, 1.1, -0.38, 0.2, 0.15) * f13 + vec4(-1.72, -0.14, 1.92, 2.08)) / 1.4 + f11;
  vec4 f22 = sin(mat4(1.0, 0.66, 1.3, -0.51, 0.88, 0.25, -0.67, 0.03, -0.68, -0.08, -0.12, -0.14, 0.46, 1.15, 0.38, -0.1) * f10 + mat4(0.51, -0.57, 0.41, -0.09, 0.68, -0.5, -0.04, -1.01, 0.2, 0.44, -0.6, 0.46, -0.09, -0.37, -1.3, 0.04) * f11 + mat4(0.14, 0.29, -0.45, -0.06, -0.65, 0.33, -0.37, -0.95, 0.71, -0.07, 1.0, -0.6, -1.68, -0.2, -0.0, -0.7) * f12 + mat4(-0.31, 0.69, 0.56, 0.13, 0.95, 0.36, 0.56, 0.59, -0.63, 0.52, -0.3, 0.17, 1.23, 0.72, 0.95, 0.75) * f13 + vec4(-0.9, -3.26, -0.44, -3.11)) / 1.4 + f12;
  vec4 f23 = sin(mat4(0.51, -0.98, -0.28, 0.16, -0.22, -0.17, -1.03, 0.22, 0.7, -0.15, 0.12, 0.43, 0.78, 0.67, -0.85, -0.25) * f10 + mat4(0.81, 0.6, -0.89, 0.61, -1.03, -0.33, 0.6, -0.11, -0.06, 0.01, -0.02, -0.44, 0.73, 0.69, 1.02, 0.62) * f11 + mat4(-0.1, 0.52, 0.8, -0.65, 0.4, -0.75, 0.47, 1.56, 0.03, 0.05, 0.08, 0.31, -0.03, 0.22, -1.63, 0.07) * f12 + mat4(-0.18, -0.07, -1.22, 0.48, -0.01, 0.56, 0.07, 0.15, 0.24, 0.25, -0.09, -0.54, 0.23, -0.08, 0.2, 0.36) * f13 + vec4(-1.11, -4.28, 1.02, -0.23)) / 1.4 + f13;
  return dot(f20, vec4(0.09, 0.12, -0.07, -0.03)) + dot(f21, vec4(-0.04, 0.07, -0.08, 0.05)) + dot(f22, vec4(-0.01, 0.06, -0.02, 0.07)) + dot(f23, vec4(-0.05, 0.07, 0.03, 0.04)) - 0.16;
}`,uses:[]}},A3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:C3,FUNCTIONS:R3},Symbol.toStringTag,{value:"Module"})),O3="",E3={opUnion:{code:`float opUnion(float d1, float d2) {
  return min(d1, d2);
}`,uses:[]},opSubtract:{code:`float opSubtract(float d1, float d2) {
  return max(d1, -d2);
}`,uses:[]},opIntersect:{code:`float opIntersect(float d1, float d2) {
  return max(d1, d2);
}`,uses:[]},opChamferUnion:{code:`float opChamferUnion(float d1, float d2, float r) {
  return min(min(d1, d2), (d1 - r + d2) * 0.5);
}`,uses:[]},opChamferSubtract:{code:`float opChamferSubtract(float d1, float d2, float r) {
  return max(max(d1, -d2), (d1 + r - d2) * 0.5);
}`,uses:[]},opChamferIntersect:{code:`float opChamferIntersect(float d1, float d2, float r) {
  return max(max(d1, d2), (d1 + r + d2) * 0.5);
}`,uses:[]},blend:{code:`float blend(float gap, float k) {
  float h = max(k - abs(gap), 0.0);
  return h * h * 0.25 / max(k, 1.0e-30);
}`,uses:[]},opSmoothUnion:{code:`float opSmoothUnion(float d1, float d2, float k) {
  return min(d1, d2) - blend(d1 - d2, k);
}`,uses:["blend"]},opSmoothSubtract:{code:`float opSmoothSubtract(float d1, float d2, float k) {
  return max(d1, -d2) + blend(d1 + d2, k);
}`,uses:["blend"]},opSmoothIntersect:{code:`float opSmoothIntersect(float d1, float d2, float k) {
  return max(d1, d2) + blend(d1 - d2, k);
}`,uses:["blend"]},opDisplace:{code:`float opDisplace(float d1, float d2) {
  return d1 + d2;
}`,uses:[]},opUnionShare:{code:`float opUnionShare(float d1, float d2, float k) {
  return (d1 < d2 ? 1.0 : 0.0);
}`,uses:[]},opSubtractShare:{code:`float opSubtractShare(float d1, float d2, float k) {
  return 1.0;
}`,uses:[]},opIntersectShare:{code:`float opIntersectShare(float d1, float d2, float k) {
  return (d1 > d2 ? 1.0 : 0.0);
}`,uses:[]},opSmoothUnionShare:{code:`float opSmoothUnionShare(float d1, float d2, float k) {
  return clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
}`,uses:[]},opSmoothSubtractShare:{code:`float opSmoothSubtractShare(float d1, float d2, float k) {
  return 1.0;
}`,uses:[]},opSmoothIntersectShare:{code:`float opSmoothIntersectShare(float d1, float d2, float k) {
  return clamp(0.5 - 0.5 * (d2 - d1) / k, 0.0, 1.0);
}`,uses:[]},opChamferUnionShare:{code:`float opChamferUnionShare(float d1, float d2, float k) {
  return (d1 < d2 ? 1.0 : 0.0);
}`,uses:[]},opChamferSubtractShare:{code:`float opChamferSubtractShare(float d1, float d2, float k) {
  return 1.0;
}`,uses:[]},opChamferIntersectShare:{code:`float opChamferIntersectShare(float d1, float d2, float k) {
  return (d1 > d2 ? 1.0 : 0.0);
}`,uses:[]},opDisplaceShare:{code:`float opDisplaceShare(float d1, float d2, float k) {
  return 1.0;
}`,uses:[]}},q3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:O3,FUNCTIONS:E3},Symbol.toStringTag,{value:"Module"})),P3="",$3={sdLpBox:{code:`float sdLpBox(vec3 p, vec3 b, vec4 r, vec2 e) {
  vec2 rx = (p.x > 0.0 ? r.xy : r.zw);
  float k = (p.z > 0.0 ? rx.x : rx.y);
  vec2 q = abs(p.xz) - b.xz + k;
  float d = min(max(q.x, q.y), 0.0) + length(max(q, vec2(0.0))) - k;
  float er = (p.y > 0.0 ? e.x : e.y);
  vec2 w = vec2(d + er, abs(p.y) - (b.y - er));
  return min(max(w.x, w.y), 0.0) + length(max(w, vec2(0.0))) - er;
}`,uses:[]},sdLpCone:{code:`float sdLpCone(vec3 p, float r, float h) {
  vec2 w = vec2(length(p.xz) - r, p.y + h);
  vec2 e = vec2(-r, 2.0 * h);
  vec2 q = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
  float d = length(q);
  if (max(q.x, q.y) > 0.0) {
    return d;
  }
  return -min(d, w.y);
}`,uses:[]},opScSmoothUnion:{code:`float opScSmoothUnion(float d1, float d2, float k) {
  float h = max(k - abs(d1 - d2), 0.0) / k;
  return (min(d1, d2) - h * h * h * k * (1.0 / 6.0)) / max(1.0, k);
}`,uses:[]},opScSmoothIntersect:{code:`float opScSmoothIntersect(float d1, float d2, float k) {
  return -opScSmoothUnion(-d1, -d2, k);
}`,uses:["opScSmoothUnion"]},opScSmoothSubtract:{code:`float opScSmoothSubtract(float d1, float d2, float k) {
  return -opScSmoothUnion(-d1, d2, k);
}`,uses:["opScSmoothUnion"]},opScSmoothUnionShare:{code:`float opScSmoothUnionShare(float d1, float d2, float k) {
  return clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
}`,uses:[]},opScSmoothIntersectShare:{code:`float opScSmoothIntersectShare(float d1, float d2, float k) {
  return clamp(0.5 - 0.5 * (d2 - d1) / k, 0.0, 1.0);
}`,uses:[]},opScSmoothSubtractShare:{code:`float opScSmoothSubtractShare(float d1, float d2, float k) {
  return 1.0;
}`,uses:[]},polarAngle:{code:`float polarAngle(float x, float y, float r) {
  float a = (r > 0.0 ? acos(clamp(x / r, -1.0, 1.0)) : 0.0);
  return (y < 0.0 ? 2.0 * 3.14159 - a : a);
}`,uses:[]},polarFold:{code:`vec2 polarFold(vec2 q) {
  float r = length(q);
  float a = polarAngle(q.x, q.y, r);
  float m = a - 1.0472 * floor(a / 1.0472);
  float f = (m > 0.5 * 1.0472 ? 1.0472 - m : m);
  return vec2(r * cos(f), r * sin(f));
}`,uses:["polarAngle"]},opScPolarFold:{code:`vec3 opScPolarFold(vec3 p) {
  return vec3(polarFold(p.xy), p.z);
}`,uses:["polarFold"]},opScWaveZ:{code:`vec3 opScWaveZ(vec3 p, float o, float f, float a) {
  return vec3(p.x, p.y, p.z - sin((p.y + o) * f) * a);
}`,uses:[]},sdScWave:{code:`float sdScWave(vec3 p, float r, float a, float f, float ph) {
  return length(p.xz) - r - sin(p.y * f + ph) * a;
}`,uses:[]},sdScWaveShell:{code:`float sdScWaveShell(vec3 p, float r, float a, float f, float ph, float t) {
  return abs(sdScWave(p, r, a, f, ph)) - t;
}`,uses:["sdScWave"]},box2:{code:`float box2(vec2 q, vec2 c, vec2 d) {
  vec2 w = abs(q - c) - d;
  return length(max(w, vec2(0.0, 0.0))) + min(max(w.x, w.y), 0.0);
}`,uses:[]},sdScCylinders:{code:`float sdScCylinders(vec3 p, vec3 a, vec3 axis, float l, float ri, float re, float e) {
  vec3 n = p - a;
  float y = abs(dot(axis, n));
  float x = sqrt(dot(n, n) - y * y);
  vec2 q = vec2(x, y);
  return min(box2(q, vec2(0.0, 0.0), vec2(ri, l)), box2(q, vec2(0.0, l - e / 2.0), vec2(re, e / 2.0)));
}`,uses:["box2"]},sdScTubular:{code:`float sdScTubular(vec3 p, vec3 a, vec3 axis, float mr, float ht, float l) {
  vec3 q = p - a;
  float t = dot(q, axis);
  float s = (t > l / 2.0 ? t - l : -t);
  float y = abs(length(q - axis * t) - mr) - ht;
  if (s > 0.0) {
    return sqrt(s * s + max(y, 0.0) * max(y, 0.0));
  }
  return max(y, s);
}`,uses:[]},extrudeZ:{code:`float extrudeZ(float d, float z, float z0, float h) {
  float s = z - z0;
  if (s <= 0.0) {
    return length(vec2(s, max(d, 0.0)));
  }
  if (s >= h) {
    return length(vec2(s - h, max(d, 0.0)));
  }
  return max(d, max(-s, s - h));
}`,uses:[]},sdScHub:{code:`float sdScHub(vec3 p, float z0, float h, float R, vec2 c, float r, float k) {
  vec2 q = p.xy;
  float d = opScSmoothUnion(length(q) - R, length(polarFold(q) - c) - r, k);
  return extrudeZ(d, p.z, z0, h);
}`,uses:["polarFold","opScSmoothUnion","extrudeZ"]},triangle2:{code:`float triangle2(vec2 q, vec2 a, vec2 b, vec2 c) {
  vec2 ab = b - a;
  vec2 ap = q - a;
  vec2 bc = c - b;
  vec2 bp = q - b;
  vec2 ca = a - c;
  vec2 cp = q - c;
  float nab = dot(vec2(ab.y, -ab.x), ap);
  float nbc = dot(vec2(bc.y, -bc.x), bp);
  float nca = dot(vec2(ca.y, -ca.x), cp);
  if (nab > 0.0 || nbc > 0.0 || nca > 0.0) {
    float dab = distance(ab * clamp(dot(ab, ap) / dot(ab, ab), 0.0, 1.0), ap);
    float dbc = distance(bc * clamp(dot(bc, bp) / dot(bc, bc), 0.0, 1.0), bp);
    float dca = distance(ca * clamp(dot(ca, cp) / dot(ca, ca), 0.0, 1.0), cp);
    return min(min(dab, dbc), dca);
  }
  return max(max(nab / length(ab), nbc / length(bc)), nca / length(ca));
}`,uses:[]},sdScTriangleExtrusion:{code:`float sdScTriangleExtrusion(vec3 p, vec2 a, vec2 b, vec2 c, float z0, float h, float g) {
  return extrudeZ(triangle2(p.xy, a, b, c), p.z, z0, h) - g;
}`,uses:["triangle2","extrudeZ"]}},I3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:P3,FUNCTIONS:$3},Symbol.toStringTag,{value:"Module"})),D3="",B3={sdSphere:{code:`float sdSphere(vec3 p, float r) {
  return length(p) - r;
}`,uses:[]},sdEllipsoid:{code:`float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / k1;
}`,uses:[]},sdBox:{code:`float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, vec3(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0);
}`,uses:[]},sdRoundBox:{code:`float sdRoundBox(vec3 p, vec3 b, float r) {
  return sdBox(p, b) - r;
}`,uses:["sdBox"]},sdTaperedBox:{code:`float sdTaperedBox(vec3 p, vec2 b1, vec2 b2, vec2 o, float h, float r) {
  vec4 b = vec4(b1.x, b1.x, b1.y, b1.y);
  vec4 k = (vec4(b2.x, b2.x, b2.y, b2.y) + vec4(-o.x, o.x, -o.y, o.y) - b) / h;
  vec4 k2 = k * k;
  vec4 n = vec4(1.0) / sqrt(vec4(1.0) + k2);
  vec4 e = vec4(1.0) / (vec4(1.0) + vec4(k2.x, k2.x, k2.y, k2.y) + vec4(k2.z, k2.w, k2.z, k2.w));
  vec4 q0 = vec4(-p.x, p.x, -p.z, p.z) - b;
  vec4 q = q0 - k * p.y;
  vec4 v = q * n;
  float x = max(v.x, v.y);
  float y = max(v.z, v.w);
  float side = max(x, y);
  float cap = max(-p.y, p.y - h);
  float d = max(side, cap);
  if (d <= 0.0) {
    return d - r;
  }
  if (side >= cap) {
    bool axisX = x >= y;
    vec2 vv = (axisX ? v.xy : v.zw);
    vec2 kk = (axisX ? k.xy : k.zw);
    vec2 nn = (axisX ? n.xy : n.zw);
    float dz = side * ((vv.x >= vv.y ? kk.x * nn.x : kk.y * nn.y));
    float z = p.y + dz;
    vec2 other = ((axisX ? q.zw : q.xy)) - ((axisX ? k.zw : k.xy)) * dz;
    if (z >= 0.0 && z <= h && max(other.x, other.y) <= 0.0) {
      return d - r;
    }
  } else {
    float z = (p.y < 0.0 ? 0.0 : h);
    vec4 c = q0 - k * z;
    if (max(max(c.x, c.y), max(c.z, c.w)) <= 0.0) {
      return d - r;
    }
  }
  vec4 q1 = q0 - k * h;
  vec2 c0 = max(max(q0.xz, q0.yw), vec2(0.0));
  vec2 c1 = max(max(q1.xz, q1.yw), vec2(0.0));
  float z1 = p.y - h;
  float d2 = min(dot(c0, c0) + p.y * p.y, dot(c1, c1) + z1 * z1);
  vec4 u = vec4(k.x, k.x, k.y, k.y);
  vec4 w = vec4(k.z, k.w, k.z, k.w);
  vec4 a0 = vec4(q0.x, q0.x, q0.y, q0.y);
  vec4 b0 = vec4(q0.z, q0.w, q0.z, q0.w);
  vec4 t = clamp((a0 * u + b0 * w + p.y) * e, vec4(0.0), vec4(h));
  vec4 ea = a0 - u * t;
  vec4 eb = b0 - w * t;
  vec4 et = t - p.y;
  vec4 l = ea * ea + eb * eb + et * et;
  return sqrt(min(d2, min(min(l.x, l.y), min(l.z, l.w)))) - r;
}`,uses:[]},sdBoxFrame:{code:`float sdBoxFrame(vec3 p, vec3 b, float e) {
  vec3 q = abs(p) - b;
  vec3 w = abs(q + e) - e;
  return min(min(length(max(vec3(q.x, w.y, w.z), vec3(0.0))) + min(max(q.x, max(w.y, w.z)), 0.0), length(max(vec3(w.x, q.y, w.z), vec3(0.0))) + min(max(w.x, max(q.y, w.z)), 0.0)), length(max(vec3(w.x, w.y, q.z), vec3(0.0))) + min(max(w.x, max(w.y, q.z)), 0.0));
}`,uses:[]},sdGyroid:{code:`float sdGyroid(vec3 p, float h) {
  return abs(dot(sin(p), cos(p.zxy))) - h;
}`,uses:[]},sdTorus:{code:`float sdTorus(vec3 p, float R, float r) {
  return length(vec2(length(p.xz) - R, p.y)) - r;
}`,uses:[]},sdCappedTorus:{code:`float sdCappedTorus(vec3 p, float R, float r, vec2 sincos) {
  vec3 q = vec3(abs(p.x), p.y, p.z);
  float k = (sincos.y * q.x > sincos.x * q.y ? dot(q.xy, sincos) : length(q.xy));
  return sqrt(dot(q, q) + R * R - 2.0 * R * k) - r;
}`,uses:[]},sdLink:{code:`float sdLink(vec3 p, float R, float r, float le) {
  vec3 q = vec3(p.x, max(abs(p.y) - le, 0.0), p.z);
  return length(vec2(length(q.xy) - R, q.z)) - r;
}`,uses:[]},sdCapsule:{code:`float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}`,uses:[]},sdVerticalCapsule:{code:`float sdVerticalCapsule(vec3 p, float h, float r) {
  return length(vec3(p.x, p.y - clamp(p.y, 0.0, h), p.z)) - r;
}`,uses:[]},sdCylinder:{code:`float sdCylinder(vec3 p, vec3 a, vec3 b, float r) {
  vec3 ba = b - a;
  vec3 pa = p - a;
  float baba = dot(ba, ba);
  float paba = dot(pa, ba);
  float x = length(pa * baba - ba * paba) - r * baba;
  float y = abs(paba - baba * 0.5) - baba * 0.5;
  float x2 = x * x;
  float y2 = y * y * baba;
  float d = (max(x, y) < 0.0 ? -min(x2, y2) : x2 * step(0.0, x) + y2 * step(0.0, y));
  return sign(d) * sqrt(abs(d)) / baba;
}`,uses:[]},sdVerticalCylinder:{code:`float sdVerticalCylinder(vec3 p, float h, float r) {
  vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h);
  return min(max(d.x, d.y), 0.0) + length(max(d, vec2(0.0)));
}`,uses:[]},sdRoundedCylinder:{code:`float sdRoundedCylinder(vec3 p, float h, float r, float re) {
  vec2 d = vec2(length(p.xz) - 2.0 * r + re, abs(p.y) - h);
  return min(max(d.x, d.y), 0.0) + length(max(d, vec2(0.0))) - re;
}`,uses:[]},sdInfiniteCylinder:{code:`float sdInfiniteCylinder(vec3 p, vec3 c) {
  return length(p.xz - c.xy) - c.z;
}`,uses:[]},sdCone:{code:`float sdCone(vec3 p, float h, vec2 sincos) {
  vec2 q = vec2(sincos.x / sincos.y, -1.0) * h;
  vec2 w = vec2(length(p.xz), p.y);
  vec2 a = w - q * clamp(dot(w, q) / dot(q, q), 0.0, 1.0);
  vec2 b = w - q * vec2(clamp(w.x / q.x, 0.0, 1.0), 1.0);
  float k = sign(q.y);
  float d = min(dot(a, a), dot(b, b));
  float s = max(k * (w.x * q.y - w.y * q.x), k * (w.y - q.y));
  return sqrt(d) * sign(s);
}`,uses:[]},sdConeBound:{code:`float sdConeBound(vec3 p, float h, vec2 sincos) {
  return max(dot(sincos.yx, vec2(length(p.xz), p.y)), -h - p.y);
}`,uses:[]},sdInfiniteCone:{code:`float sdInfiniteCone(vec3 p, vec2 sincos) {
  vec2 q = vec2(length(p.xz), -p.y);
  float d = length(q - sincos * max(dot(q, sincos), 0.0));
  return (q.x * sincos.y - q.y * sincos.x > 0.0 ? d : -d);
}`,uses:[]},sdCappedVerticalCone:{code:`float sdCappedVerticalCone(vec3 p, float h, float r1, float r2) {
  vec2 q = vec2(length(p.xz), p.y);
  vec2 k1 = vec2(r2, h);
  vec2 k2 = vec2(r2 - r1, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0 ? r1 : r2)), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot(k2, k2), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0 ? -1.0 : 1.0);
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}`,uses:[]},sdCappedCone:{code:`float sdCappedCone(vec3 p, vec3 a, vec3 b, float ra, float rb) {
  float rba = rb - ra;
  float baba = dot(b - a, b - a);
  float papa = dot(p - a, p - a);
  float paba = dot(p - a, b - a) / baba;
  float x = sqrt(papa - paba * paba * baba);
  float cax = max(0.0, x - ((paba < 0.5 ? ra : rb)));
  float cay = abs(paba - 0.5) - 0.5;
  float k = rba * rba + baba;
  float f = clamp((rba * (x - ra) + paba * baba) / k, 0.0, 1.0);
  float cbx = x - ra - f * rba;
  float cby = paba - f;
  float s = (cbx < 0.0 && cay < 0.0 ? -1.0 : 1.0);
  return s * sqrt(min(cax * cax + cay * cay * baba, cbx * cbx + cby * cby * baba));
}`,uses:[]},sdRoundVerticalCone:{code:`float sdRoundVerticalCone(vec3 p, float h, float r1, float r2) {
  vec2 q = vec2(length(p.xz), p.y);
  float b = (r1 - r2) / h;
  float a = sqrt(1.0 - b * b);
  float k = dot(q, vec2(-b, a));
  if (k < 0.0) {
    return length(q) - r1;
  }
  if (k > a * h) {
    return length(q - vec2(0.0, h)) - r2;
  }
  return dot(q, vec2(a, b)) - r1;
}`,uses:[]},sdRoundCone:{code:`float sdRoundCone(vec3 p, vec3 a, vec3 b, float r1, float r2) {
  vec3 ba = b - a;
  float l2 = dot(ba, ba);
  float rr = r1 - r2;
  float a2 = l2 - rr * rr;
  vec3 pa = p - a;
  if (a2 <= 0.0) {
    return min(length(pa) - r1, length(p - b) - r2);
  }
  float il2 = 1.0 / l2;
  float y = dot(pa, ba);
  float z = y - l2;
  vec3 w = pa * l2 - ba * y;
  float x2 = dot(w, w);
  float y2 = y * y * l2;
  float z2 = z * z * l2;
  float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) {
    return sqrt(x2 + z2) * il2 - r2;
  }
  if (sign(y) * a2 * y2 < k) {
    return sqrt(x2 + y2) * il2 - r1;
  }
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}`,uses:[]},sdSolidAngle:{code:`float sdSolidAngle(vec3 p, vec2 sincos, float r) {
  vec2 q = vec2(length(p.xz), p.y);
  float l = length(q) - r;
  float m = length(q - sincos * clamp(dot(q, sincos), 0.0, r));
  return max(l, m * sign(sincos.y * q.x - sincos.x * q.y));
}`,uses:[]},sdPlane:{code:`float sdPlane(vec3 p, vec3 n, float h) {
  return dot(p, n) + h;
}`,uses:[]},sdOctahedron:{code:`float sdOctahedron(vec3 p, float s) {
  vec3 q = abs(p);
  float m = q.x + q.y + q.z - s;
  if (3.0 * q.x < m) {
    q = q.xyz;
  } else {
    if (3.0 * q.y < m) {
      q = q.yzx;
    } else {
      if (3.0 * q.z < m) {
        q = q.zxy;
      } else {
        return m * 0.57735027;
      }
    }
  }
  float k = clamp(0.5 * (q.z - q.y + s), 0.0, s);
  return length(vec3(q.x, q.y - s + k, q.z - k));
}`,uses:[]},sdOctahedronBound:{code:`float sdOctahedronBound(vec3 p, float s) {
  vec3 q = abs(p);
  return (q.x + q.y + q.z - s) * 0.57735027;
}`,uses:[]},sdPyramid:{code:`float sdPyramid(vec3 p, float h) {
  float m2 = h * h + 0.25;
  vec2 xz = abs(p.xz);
  xz = (xz.y > xz.x ? xz.yx : xz);
  xz = xz - 0.5;
  vec3 q = vec3(xz.y, h * p.y - 0.5 * xz.x, h * xz.x + 0.5 * p.y);
  float s = max(-q.x, 0.0);
  float t = clamp((q.y - 0.5 * xz.y) / (m2 + 0.25), 0.0, 1.0);
  float a = m2 * (q.x + s) * (q.x + s) + q.y * q.y;
  float b = m2 * (q.x + 0.5 * t) * (q.x + 0.5 * t) + (q.y - m2 * t) * (q.y - m2 * t);
  float d2 = min(a, b) * step(min(q.y, -q.x * m2 - q.y * 0.5), 0.0);
  return sqrt((d2 + q.z * q.z) / m2) * sign(max(q.z, -p.y));
}`,uses:[]},sdHexPrism:{code:`float sdHexPrism(vec3 p, vec2 h) {
  vec3 k = vec3(-0.8660254, 0.5, 0.57735);
  vec3 a = abs(p);
  vec2 v = a.xy - k.xy * (2.0 * min(dot(k.xy, a.xy), 0.0));
  float d1 = length(v - vec2(clamp(v.x, -k.z * h.x, k.z * h.x), h.x)) * sign(v.y - h.x);
  float d2 = a.z - h.y;
  return min(max(d1, d2), 0.0) + length(max(vec2(d1, d2), vec2(0.0)));
}`,uses:[]},sdTriPrism:{code:`float sdTriPrism(vec3 p, vec2 h) {
  vec3 q = abs(p);
  return max(q.z - h.y, max(q.x * 0.866025 + p.y * 0.5, -p.y) - h.x * 0.5);
}`,uses:[]},sdBezier:{code:`float sdBezier(vec3 p, vec3 A, vec3 B, vec3 C) {
  vec3 a = B - A;
  vec3 b = A - B * 2.0 + C;
  vec3 c = a * 2.0;
  vec3 d = A - p;
  float kk = 1.0 / dot(b, b);
  float kx = kk * dot(a, b);
  float ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
  float kz = kk * dot(d, a);
  float p1 = ky - kx * kx;
  float p3 = p1 * p1 * p1;
  float q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
  float h = q * q + 4.0 * p3;
  if (h >= 0.0) {
    float sh = sqrt(h);
    vec2 x = (vec2(sh, -sh) - q) / 2.0;
    vec2 uv = sign(x) * pow(abs(x), vec2(1.0 / 3.0));
    float t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
    vec3 f = d + (c + b * t) * t;
    return length(f);
  }
  float z = sqrt(-p1);
  float v = acos(q / (p1 * z * 2.0)) / 3.0;
  float m = cos(v);
  float n = sin(v) * 1.732050808;
  vec2 t = clamp(vec2(m + m, -n - m) * z - kx, vec2(0.0), vec2(1.0));
  vec3 f = d + (c + b * t.x) * t.x;
  vec3 g = d + (c + b * t.y) * t.y;
  return sqrt(min(dot(f, f), dot(g, g)));
}`,uses:[]},udTriangle:{code:`float udTriangle(vec3 p, vec3 a, vec3 b, vec3 c) {
  vec3 ba = b - a;
  vec3 pa = p - a;
  vec3 cb = c - b;
  vec3 pb = p - b;
  vec3 ac = a - c;
  vec3 pc = p - c;
  vec3 nor = cross(ba, ac);
  vec3 d1 = ba * clamp(dot(ba, pa) / dot(ba, ba), 0.0, 1.0) - pa;
  vec3 d2 = cb * clamp(dot(cb, pb) / dot(cb, cb), 0.0, 1.0) - pb;
  vec3 d3 = ac * clamp(dot(ac, pc) / dot(ac, ac), 0.0, 1.0) - pc;
  float k0 = min(min(dot(d1, d1), dot(d2, d2)), dot(d3, d3));
  float k1 = dot(nor, pa) * dot(nor, pa) / dot(nor, nor);
  float t = sign(dot(cross(ba, nor), pa)) + sign(dot(cross(cb, nor), pb)) + sign(dot(cross(ac, nor), pc));
  return sqrt((t < 2.0 ? k0 : k1));
}`,uses:[]}},N3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:D3,FUNCTIONS:B3},Symbol.toStringTag,{value:"Module"})),F3="",V3={opTranslate:{code:`vec3 opTranslate(vec3 p, vec3 t) {
  return p - t;
}`,uses:[]},op90RotateX:{code:`vec3 op90RotateX(vec3 p) {
  return vec3(p.x, p.z, -p.y);
}`,uses:[]},op90RotateY:{code:`vec3 op90RotateY(vec3 p) {
  return vec3(-p.z, p.y, p.x);
}`,uses:[]},op90RotateZ:{code:`vec3 op90RotateZ(vec3 p) {
  return vec3(p.y, -p.x, p.z);
}`,uses:[]},opRotateX:{code:`vec3 opRotateX(vec3 p, float a) {
  float s = sin(a);
  float c = cos(a);
  return vec3(p.x, c * p.y + s * p.z, -s * p.y + c * p.z);
}`,uses:[]},opRotateY:{code:`vec3 opRotateY(vec3 p, float a) {
  float s = sin(a);
  float c = cos(a);
  return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
}`,uses:[]},opRotateZ:{code:`vec3 opRotateZ(vec3 p, float a) {
  float s = sin(a);
  float c = cos(a);
  return vec3(c * p.x + s * p.y, -s * p.x + c * p.y, p.z);
}`,uses:[]},opRotateE:{code:`vec3 opRotateE(vec3 p, vec3 e, float a) {
  float c = cos(a);
  return e * (dot(e, p) * (1.0 - c)) - cross(e, p) * sin(a) + p * c;
}`,uses:[]},opScale:{code:`vec3 opScale(vec3 p, float s) {
  return p / s;
}`,uses:[]},opTransform:{code:`vec3 opTransform(vec3 p, vec4 c0, vec4 c1, vec4 c2, vec4 c3) {
  return c0.xyz * p.x + c1.xyz * p.y + c2.xyz * p.z + c3.xyz;
}`,uses:[]},opSymmetryX:{code:`vec3 opSymmetryX(vec3 p) {
  return vec3(abs(p.x), p.y, p.z);
}`,uses:[]},opSymmetryY:{code:`vec3 opSymmetryY(vec3 p) {
  return vec3(p.x, abs(p.y), p.z);
}`,uses:[]},opSymmetryZ:{code:`vec3 opSymmetryZ(vec3 p) {
  return vec3(p.x, p.y, abs(p.z));
}`,uses:[]},opInfArray:{code:`vec3 opInfArray(vec3 p, vec3 c) {
  return p - c * round(p / c);
}`,uses:[]},opLimArray:{code:`vec3 opLimArray(vec3 p, float c, vec3 lim) {
  return p - clamp(round(p / c), -lim, lim) * c;
}`,uses:[]},opElongate:{code:`vec3 opElongate(vec3 p, vec3 h) {
  return p - clamp(p, -h, h);
}`,uses:[]},opTwist:{code:`vec3 opTwist(vec3 p, float k) {
  float s = sin(k * p.y);
  float c = cos(k * p.y);
  return vec3(c * p.x - s * p.z, s * p.x + c * p.z, p.y);
}`,uses:[]},opCheapBend:{code:`vec3 opCheapBend(vec3 p, float k) {
  float s = sin(k * p.x);
  float c = cos(k * p.x);
  return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z);
}`,uses:[]},opRound:{code:`float opRound(float d, float r) {
  return d - r;
}`,uses:[]},opOnion:{code:`float opOnion(float d, float thickness) {
  return abs(d) - thickness;
}`,uses:[]},opAffine:{code:`vec3 opAffine(vec3 p, vec4 r0, vec4 r1, vec4 r2) {
  return vec3(dot(r0.xyz, p) + r0.w, dot(r1.xyz, p) + r1.w, dot(r2.xyz, p) + r2.w);
}`,uses:[]}},L3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:F3,FUNCTIONS:V3},Symbol.toStringTag,{value:"Module"})),G3="",U3={opUnionWeights:{code:`vec2 opUnionWeights(float d1, float d2, float k) {
  float s = (d1 < d2 ? 1.0 : 0.0);
  return vec2(s, 1.0 - s);
}`,uses:[]},opIntersectWeights:{code:`vec2 opIntersectWeights(float d1, float d2, float k) {
  float s = (d1 > d2 ? 1.0 : 0.0);
  return vec2(s, 1.0 - s);
}`,uses:[]},opSubtractWeights:{code:`vec2 opSubtractWeights(float d1, float d2, float k) {
  return (d1 > -d2 ? vec2(1.0, 0.0) : vec2(0.0, -1.0));
}`,uses:[]},opSmoothUnionWeights:{code:`vec2 opSmoothUnionWeights(float d1, float d2, float k) {
  float s = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return vec2(s, 1.0 - s);
}`,uses:[]},opSmoothIntersectWeights:{code:`vec2 opSmoothIntersectWeights(float d1, float d2, float k) {
  float s = clamp(0.5 - 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return vec2(s, 1.0 - s);
}`,uses:[]},opSmoothSubtractWeights:{code:`vec2 opSmoothSubtractWeights(float d1, float d2, float k) {
  float u = d1 + d2;
  float b = max(k - abs(u), 0.0) * 0.5 / max(k, 1.0e-30);
  return (u > 0.0 ? vec2(1.0 - b, -b) : vec2(b, b - 1.0));
}`,uses:[]}},j3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:G3,FUNCTIONS:U3},Symbol.toStringTag,{value:"Module"})),W3="",H3={along:{code:`vec3 along(vec3 v) {
  float l = length(v);
  return (l > 0.0 ? v / l : vec3(0.0, 1.0, 0.0));
}`,uses:[]},sdSphereGradient:{code:`vec4 sdSphereGradient(vec3 p, float r) {
  return vec4(length(p) - r, along(p));
}`,uses:["along"]},sdBoxGradient:{code:`vec4 sdBoxGradient(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  vec3 s = vec3((p.x < 0.0 ? -1.0 : 1.0), (p.y < 0.0 ? -1.0 : 1.0), (p.z < 0.0 ? -1.0 : 1.0));
  float m = max(q.x, max(q.y, q.z));
  if (m > 0.0) {
    vec3 w = max(q, vec3(0.0));
    return vec4(length(w), along(w * s));
  }
  vec3 face = (q.x >= m ? vec3(s.x, 0.0, 0.0) : (q.y >= m ? vec3(0.0, s.y, 0.0) : vec3(0.0, 0.0, s.z)));
  return vec4(m, face);
}`,uses:["along"]},sdRoundBoxGradient:{code:`vec4 sdRoundBoxGradient(vec3 p, vec3 b, float r) {
  vec4 g = sdBoxGradient(p, b);
  return vec4(g.x - r, g.yzw);
}`,uses:["sdBoxGradient"]},sdCapsuleGradient:{code:`vec4 sdCapsuleGradient(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  vec3 v = pa - ba * h;
  return vec4(length(v) - r, along(v));
}`,uses:["along"]},sdVerticalCapsuleGradient:{code:`vec4 sdVerticalCapsuleGradient(vec3 p, float h, float r) {
  vec3 v = vec3(p.x, p.y - clamp(p.y, 0.0, h), p.z);
  return vec4(length(v) - r, along(v));
}`,uses:["along"]},sdRoundConeGradient:{code:`vec4 sdRoundConeGradient(vec3 p, vec3 a, vec3 b, float r1, float r2) {
  vec3 ba = b - a;
  float l2 = dot(ba, ba);
  float rr = r1 - r2;
  float a2 = l2 - rr * rr;
  float il2 = 1.0 / l2;
  vec3 pa = p - a;
  float y = dot(pa, ba);
  float z = y - l2;
  vec3 w = pa * l2 - ba * y;
  float x2 = dot(w, w);
  float y2 = y * y * l2;
  float z2 = z * z * l2;
  float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) {
    return vec4(sqrt(x2 + z2) * il2 - r2, along(p - b));
  }
  if (sign(y) * a2 * y2 < k) {
    return vec4(sqrt(x2 + y2) * il2 - r1, along(pa));
  }
  float l = sqrt(l2);
  return vec4((sqrt(x2 * a2 * il2) + y * rr) * il2 - r1, along(w) * (sqrt(a2) / l) + ba * (rr * il2));
}`,uses:["along"]},sdPlaneGradient:{code:`vec4 sdPlaneGradient(vec3 p, vec3 n, float h) {
  return vec4(dot(p, n) + h, n);
}`,uses:[]},sdTaperedBoxGradient:{code:`vec4 sdTaperedBoxGradient(vec3 p, vec2 b1, vec2 b2, vec2 o, float h, float r) {
  vec4 b = vec4(b1.x, b1.x, b1.y, b1.y);
  vec4 k = (vec4(b2.x, b2.x, b2.y, b2.y) + vec4(-o.x, o.x, -o.y, o.y) - b) / h;
  vec4 k2 = k * k;
  vec4 n = vec4(1.0) / sqrt(vec4(1.0) + k2);
  vec4 e = vec4(1.0) / (vec4(1.0) + vec4(k2.x, k2.x, k2.y, k2.y) + vec4(k2.z, k2.w, k2.z, k2.w));
  vec4 q0 = vec4(-p.x, p.x, -p.z, p.z) - b;
  vec4 q = q0 - k * p.y;
  vec4 v = q * n;
  float x = max(v.x, v.y);
  float y = max(v.z, v.w);
  float side = max(x, y);
  float cap = max(-p.y, p.y - h);
  float d = max(side, cap);
  vec3 g0 = vec3(-1.0, -k.x, 0.0) * n.x;
  vec3 g1 = vec3(1.0, -k.y, 0.0) * n.y;
  vec3 g2 = vec3(0.0, -k.z, -1.0) * n.z;
  vec3 g3 = vec3(0.0, -k.w, 1.0) * n.w;
  vec3 gx = (v.x >= v.y ? g0 : g1);
  vec3 gz = (v.z >= v.w ? g2 : g3);
  vec3 gSide = (x >= y ? gx : gz);
  vec3 gCap = (-p.y >= p.y - h ? vec3(0.0, -1.0, 0.0) : vec3(0.0, 1.0, 0.0));
  vec3 gPlane = (side >= cap ? gSide : gCap);
  if (d <= 0.0) {
    return vec4(d - r, gPlane);
  }
  if (side >= cap) {
    bool axisX = x >= y;
    vec2 vv = (axisX ? v.xy : v.zw);
    vec2 kk = (axisX ? k.xy : k.zw);
    vec2 nn = (axisX ? n.xy : n.zw);
    float dz = side * ((vv.x >= vv.y ? kk.x * nn.x : kk.y * nn.y));
    float z = p.y + dz;
    vec2 other = ((axisX ? q.zw : q.xy)) - ((axisX ? k.zw : k.xy)) * dz;
    if (z >= 0.0 && z <= h && max(other.x, other.y) <= 0.0) {
      return vec4(d - r, gPlane);
    }
  } else {
    float z = (p.y < 0.0 ? 0.0 : h);
    vec4 c = q0 - k * z;
    if (max(max(c.x, c.y), max(c.z, c.w)) <= 0.0) {
      return vec4(d - r, gPlane);
    }
  }
  vec4 q1 = q0 - k * h;
  vec2 c0 = max(max(q0.xz, q0.yw), vec2(0.0));
  vec2 c1 = max(max(q1.xz, q1.yw), vec2(0.0));
  float z1 = p.y - h;
  vec3 o0 = vec3((q0.y >= q0.x ? c0.x : -c0.x), p.y, (q0.w >= q0.z ? c0.y : -c0.y));
  vec3 o1 = vec3((q1.y >= q1.x ? c1.x : -c1.x), z1, (q1.w >= q1.z ? c1.y : -c1.y));
  vec4 u = vec4(k.x, k.x, k.y, k.y);
  vec4 w = vec4(k.z, k.w, k.z, k.w);
  vec4 a0 = vec4(q0.x, q0.x, q0.y, q0.y);
  vec4 b0 = vec4(q0.z, q0.w, q0.z, q0.w);
  vec4 t = clamp((a0 * u + b0 * w + p.y) * e, vec4(0.0), vec4(h));
  vec4 ea = a0 - u * t;
  vec4 eb = b0 - w * t;
  vec4 et = t - p.y;
  vec4 l = ea * ea + eb * eb + et * et;
  vec3 e0 = vec3(-ea.x, -et.x, -eb.x);
  vec3 e1 = vec3(-ea.y, -et.y, eb.y);
  vec3 e2 = vec3(ea.z, -et.z, -eb.z);
  vec3 e3 = vec3(ea.w, -et.w, eb.w);
  float lo = min(min(l.x, l.y), min(l.z, l.w));
  vec3 edge = (l.x <= lo ? e0 : (l.y <= lo ? e1 : (l.z <= lo ? e2 : e3)));
  float d0 = dot(o0, o0);
  float d1 = dot(o1, o1);
  float cap2 = min(d0, d1);
  float best = min(cap2, lo);
  vec3 off = (lo <= cap2 ? edge : (d0 <= d1 ? o0 : o1));
  return vec4(sqrt(best) - r, along(off));
}`,uses:["along"]}},K3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:W3,FUNCTIONS:H3},Symbol.toStringTag,{value:"Module"})),X3="",Y3={opTranslateAlong:{code:`vec3 opTranslateAlong(vec3 p, vec3 v, vec3 t) {
  return v;
}`,uses:[]},op90RotateXAlong:{code:`vec3 op90RotateXAlong(vec3 p, vec3 v) {
  return vec3(v.x, v.z, -v.y);
}`,uses:[]},op90RotateYAlong:{code:`vec3 op90RotateYAlong(vec3 p, vec3 v) {
  return vec3(-v.z, v.y, v.x);
}`,uses:[]},op90RotateZAlong:{code:`vec3 op90RotateZAlong(vec3 p, vec3 v) {
  return vec3(v.y, -v.x, v.z);
}`,uses:[]},opRotateXAlong:{code:`vec3 opRotateXAlong(vec3 p, vec3 v, float a) {
  float s = sin(a);
  float c = cos(a);
  return vec3(v.x, c * v.y + s * v.z, -s * v.y + c * v.z);
}`,uses:[]},opRotateYAlong:{code:`vec3 opRotateYAlong(vec3 p, vec3 v, float a) {
  float s = sin(a);
  float c = cos(a);
  return vec3(c * v.x - s * v.z, v.y, s * v.x + c * v.z);
}`,uses:[]},opRotateZAlong:{code:`vec3 opRotateZAlong(vec3 p, vec3 v, float a) {
  float s = sin(a);
  float c = cos(a);
  return vec3(c * v.x + s * v.y, -s * v.x + c * v.y, v.z);
}`,uses:[]},opRotateEAlong:{code:`vec3 opRotateEAlong(vec3 p, vec3 v, vec3 e, float a) {
  float c = cos(a);
  return e * (dot(e, v) * (1.0 - c)) - cross(e, v) * sin(a) + v * c;
}`,uses:[]},opScaleAlong:{code:`vec3 opScaleAlong(vec3 p, vec3 v, float s) {
  return v / s;
}`,uses:[]},opTransformAlong:{code:`vec3 opTransformAlong(vec3 p, vec3 v, vec4 c0, vec4 c1, vec4 c2, vec4 c3) {
  return c0.xyz * v.x + c1.xyz * v.y + c2.xyz * v.z;
}`,uses:[]},opSymmetryXAlong:{code:`vec3 opSymmetryXAlong(vec3 p, vec3 v) {
  return vec3((p.x < 0.0 ? -v.x : v.x), v.y, v.z);
}`,uses:[]},opSymmetryYAlong:{code:`vec3 opSymmetryYAlong(vec3 p, vec3 v) {
  return vec3(v.x, (p.y < 0.0 ? -v.y : v.y), v.z);
}`,uses:[]},opSymmetryZAlong:{code:`vec3 opSymmetryZAlong(vec3 p, vec3 v) {
  return vec3(v.x, v.y, (p.z < 0.0 ? -v.z : v.z));
}`,uses:[]},opAffineAlong:{code:`vec3 opAffineAlong(vec3 p, vec3 v, vec4 r0, vec4 r1, vec4 r2) {
  return vec3(dot(r0.xyz, v), dot(r1.xyz, v), dot(r2.xyz, v));
}`,uses:[]},opRoundWeight:{code:`float opRoundWeight(float d, float r) {
  return 1.0;
}`,uses:[]}},Q3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:X3,FUNCTIONS:Y3},Symbol.toStringTag,{value:"Module"})),eg=[A3,q3,I3,N3,L3,j3,K3,Q3],Z3="",J3={sdBunny:{code:`fn sdBunny(p: vec3f) -> f32 {
  if (dot(p, p) > 1.0) {
    return length(p) - 0.8;
  }
  let q: vec4f = vec4f(p, 1.0);
  let f00: vec4f = sin(mat4x4f(-3.02, 1.95, -3.42, -0.6, 3.08, 0.85, -2.25, -0.24, -0.29, 1.16, -3.74, 2.89, -0.71, 4.5, -3.24, -3.5) * q);
  let f01: vec4f = sin(mat4x4f(-0.4, -3.61, 3.23, -0.14, -0.36, 3.64, -3.91, 2.66, 2.9, -0.54, -2.75, 2.71, 7.02, -5.41, -1.12, -7.41) * q);
  let f02: vec4f = sin(mat4x4f(-1.77, -1.28, -4.29, -3.2, -3.49, -2.81, -0.64, 2.79, 3.15, 2.14, -3.85, 1.83, -2.07, 4.49, 5.33, -2.17) * q);
  let f03: vec4f = sin(mat4x4f(-0.49, 0.68, 3.05, 0.42, -2.87, 0.78, 3.78, -3.41, -2.65, 0.33, 0.07, -0.64, -3.24, -5.9, 1.14, -4.71) * q);
  let f10: vec4f = sin(mat4x4f(-0.34, 0.06, -0.59, -0.76, 0.1, -0.19, -0.12, 0.44, 0.64, -0.02, -0.26, 0.15, -0.16, 0.21, 0.91, 0.15) * f00 + mat4x4f(0.01, 0.54, -0.77, 0.11, 0.06, -0.14, 0.43, 0.51, -0.18, 0.08, 0.39, 0.2, 0.33, -0.49, -0.1, 0.19) * f01 + mat4x4f(0.27, 0.22, 0.43, 0.53, 0.18, -0.17, 0.23, -0.64, -0.14, 0.02, -0.1, 0.16, -0.13, -0.06, -0.04, -0.36) * f02 + mat4x4f(-0.13, 0.29, -0.29, 0.08, 1.13, 0.02, -0.83, 0.32, -0.32, 0.04, -0.31, -0.16, 0.14, -0.03, -0.2, 0.39) * f03 + vec4f(0.73, -4.28, -1.56, -1.8)) + f00;
  let f11: vec4f = sin(mat4x4f(-1.11, 0.55, -0.12, -1.0, 0.16, 0.15, -0.3, 0.31, -0.01, 0.01, 0.31, -0.42, -0.29, 0.38, -0.04, 0.71) * f00 + mat4x4f(0.96, -0.02, 0.86, 0.52, -0.14, 0.6, 0.44, 0.43, 0.02, -0.15, -0.49, -0.05, -0.06, -0.25, -0.03, -0.22) * f01 + mat4x4f(0.52, 0.44, -0.05, -0.11, -0.56, -0.1, -0.61, -0.4, -0.04, 0.55, 0.32, -0.07, -0.02, 0.28, 0.26, -0.49) * f02 + mat4x4f(0.02, -0.32, 0.06, -0.17, -0.59, 0.0, -0.24, 0.6, -0.06, 0.13, -0.21, -0.27, -0.12, -0.14, 0.58, -0.55) * f03 + vec4f(-2.24, -3.48, -0.8, 1.41)) + f01;
  let f12: vec4f = sin(mat4x4f(0.44, -0.06, -0.79, -0.46, 0.05, -0.6, 0.3, 0.36, 0.35, 0.12, 0.02, 0.12, 0.4, -0.26, 0.63, -0.21) * f00 + mat4x4f(-0.48, 0.43, -0.73, -0.4, 0.11, -0.01, 0.71, 0.05, -0.25, 0.25, -0.28, -0.2, 0.32, -0.02, -0.84, 0.16) * f01 + mat4x4f(0.39, -0.07, 0.9, 0.36, -0.38, -0.27, -1.86, -0.39, 0.48, -0.2, -0.05, 0.1, -0.0, -0.21, 0.29, 0.63) * f02 + mat4x4f(0.46, -0.32, 0.06, 0.09, 0.72, -0.47, 0.81, 0.78, 0.9, 0.02, -0.21, 0.08, -0.16, 0.22, 0.32, -0.13) * f03 + vec4f(3.38, 1.2, 0.84, 1.41)) + f02;
  let f13: vec4f = sin(mat4x4f(-0.41, -0.24, -0.71, -0.25, -0.24, -0.75, -0.09, 0.02, -0.27, -0.42, 0.02, 0.03, -0.01, 0.51, -0.12, -1.24) * f00 + mat4x4f(0.64, 0.31, -1.36, 0.61, -0.34, 0.11, 0.14, 0.79, 0.22, -0.16, -0.29, -0.7, 0.02, -0.37, 0.49, 0.39) * f01 + mat4x4f(0.79, 0.47, 0.54, -0.47, -1.13, -0.35, -1.03, -0.22, -0.67, -0.26, 0.1, 0.21, -0.07, -0.73, -0.11, 0.72) * f02 + mat4x4f(0.43, -0.23, 0.13, 0.09, 1.38, -0.63, 1.57, -0.2, 0.39, -0.14, 0.42, 0.13, -0.57, -0.08, -0.21, 0.21) * f03 + vec4f(-0.34, -3.28, 0.43, -0.52)) + f03;
  let f20: vec4f = sin(mat4x4f(-0.72, 0.23, -0.89, 0.52, 0.38, 0.19, -0.16, -0.88, 0.26, -0.37, 0.09, 0.63, 0.29, -0.72, 0.3, -0.95) * f10 + mat4x4f(-0.22, -0.51, -0.42, -0.73, -0.32, 0.0, -1.03, 1.17, -0.2, -0.03, -0.13, -0.16, -0.41, 0.09, 0.36, -0.84) * f11 + mat4x4f(-0.21, 0.01, 0.33, 0.47, 0.05, 0.2, -0.44, -1.04, 0.13, 0.12, -0.13, 0.31, 0.01, -0.34, 0.41, -0.34) * f12 + mat4x4f(-0.13, -0.06, -0.39, -0.22, 0.48, 0.25, 0.24, -0.97, -0.34, 0.14, 0.42, -0.0, -0.44, 0.05, 0.09, -0.95) * f13 + vec4f(0.48, 0.87, -0.87, -2.06)) / 1.4 + f10;
  let f21: vec4f = sin(mat4x4f(-0.27, 0.29, -0.21, 0.15, 0.34, -0.23, 0.85, -0.09, -1.15, -0.24, -0.05, -0.25, -0.12, -0.73, -0.17, -0.37) * f10 + mat4x4f(-1.11, 0.35, -0.93, -0.06, -0.79, -0.03, -0.46, -0.37, 0.6, -0.37, -0.14, 0.45, -0.03, -0.21, 0.02, 0.59) * f11 + mat4x4f(-0.92, -0.17, -0.58, -0.18, 0.58, 0.6, 0.83, -1.04, -0.8, -0.16, 0.23, -0.11, 0.08, 0.16, 0.76, 0.61) * f12 + mat4x4f(0.29, 0.45, 0.3, 0.39, -0.91, 0.66, -0.35, -0.35, 0.21, 0.16, -0.54, -0.63, 1.1, -0.38, 0.2, 0.15) * f13 + vec4f(-1.72, -0.14, 1.92, 2.08)) / 1.4 + f11;
  let f22: vec4f = sin(mat4x4f(1.0, 0.66, 1.3, -0.51, 0.88, 0.25, -0.67, 0.03, -0.68, -0.08, -0.12, -0.14, 0.46, 1.15, 0.38, -0.1) * f10 + mat4x4f(0.51, -0.57, 0.41, -0.09, 0.68, -0.5, -0.04, -1.01, 0.2, 0.44, -0.6, 0.46, -0.09, -0.37, -1.3, 0.04) * f11 + mat4x4f(0.14, 0.29, -0.45, -0.06, -0.65, 0.33, -0.37, -0.95, 0.71, -0.07, 1.0, -0.6, -1.68, -0.2, -0.0, -0.7) * f12 + mat4x4f(-0.31, 0.69, 0.56, 0.13, 0.95, 0.36, 0.56, 0.59, -0.63, 0.52, -0.3, 0.17, 1.23, 0.72, 0.95, 0.75) * f13 + vec4f(-0.9, -3.26, -0.44, -3.11)) / 1.4 + f12;
  let f23: vec4f = sin(mat4x4f(0.51, -0.98, -0.28, 0.16, -0.22, -0.17, -1.03, 0.22, 0.7, -0.15, 0.12, 0.43, 0.78, 0.67, -0.85, -0.25) * f10 + mat4x4f(0.81, 0.6, -0.89, 0.61, -1.03, -0.33, 0.6, -0.11, -0.06, 0.01, -0.02, -0.44, 0.73, 0.69, 1.02, 0.62) * f11 + mat4x4f(-0.1, 0.52, 0.8, -0.65, 0.4, -0.75, 0.47, 1.56, 0.03, 0.05, 0.08, 0.31, -0.03, 0.22, -1.63, 0.07) * f12 + mat4x4f(-0.18, -0.07, -1.22, 0.48, -0.01, 0.56, 0.07, 0.15, 0.24, 0.25, -0.09, -0.54, 0.23, -0.08, 0.2, 0.36) * f13 + vec4f(-1.11, -4.28, 1.02, -0.23)) / 1.4 + f13;
  return dot(f20, vec4f(0.09, 0.12, -0.07, -0.03)) + dot(f21, vec4f(-0.04, 0.07, -0.08, 0.05)) + dot(f22, vec4f(-0.01, 0.06, -0.02, 0.07)) + dot(f23, vec4f(-0.05, 0.07, 0.03, 0.04)) - 0.16;
}`,uses:[]}},e_=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:Z3,FUNCTIONS:J3},Symbol.toStringTag,{value:"Module"})),t_="",n_={opUnion:{code:`fn opUnion(d1: f32, d2: f32) -> f32 {
  return min(d1, d2);
}`,uses:[]},opSubtract:{code:`fn opSubtract(d1: f32, d2: f32) -> f32 {
  return max(d1, -d2);
}`,uses:[]},opIntersect:{code:`fn opIntersect(d1: f32, d2: f32) -> f32 {
  return max(d1, d2);
}`,uses:[]},opChamferUnion:{code:`fn opChamferUnion(d1: f32, d2: f32, r: f32) -> f32 {
  return min(min(d1, d2), (d1 - r + d2) * 0.5);
}`,uses:[]},opChamferSubtract:{code:`fn opChamferSubtract(d1: f32, d2: f32, r: f32) -> f32 {
  return max(max(d1, -d2), (d1 + r - d2) * 0.5);
}`,uses:[]},opChamferIntersect:{code:`fn opChamferIntersect(d1: f32, d2: f32, r: f32) -> f32 {
  return max(max(d1, d2), (d1 + r + d2) * 0.5);
}`,uses:[]},blend:{code:`fn blend(gap: f32, k: f32) -> f32 {
  let h: f32 = max(k - abs(gap), 0.0);
  return h * h * 0.25 / max(k, 1.0e-30);
}`,uses:[]},opSmoothUnion:{code:`fn opSmoothUnion(d1: f32, d2: f32, k: f32) -> f32 {
  return min(d1, d2) - blend(d1 - d2, k);
}`,uses:["blend"]},opSmoothSubtract:{code:`fn opSmoothSubtract(d1: f32, d2: f32, k: f32) -> f32 {
  return max(d1, -d2) + blend(d1 + d2, k);
}`,uses:["blend"]},opSmoothIntersect:{code:`fn opSmoothIntersect(d1: f32, d2: f32, k: f32) -> f32 {
  return max(d1, d2) + blend(d1 - d2, k);
}`,uses:["blend"]},opDisplace:{code:`fn opDisplace(d1: f32, d2: f32) -> f32 {
  return d1 + d2;
}`,uses:[]},opUnionShare:{code:`fn opUnionShare(d1: f32, d2: f32, k: f32) -> f32 {
  return select(0.0, 1.0, d1 < d2);
}`,uses:[]},opSubtractShare:{code:`fn opSubtractShare(d1: f32, d2: f32, k: f32) -> f32 {
  return 1.0;
}`,uses:[]},opIntersectShare:{code:`fn opIntersectShare(d1: f32, d2: f32, k: f32) -> f32 {
  return select(0.0, 1.0, d1 > d2);
}`,uses:[]},opSmoothUnionShare:{code:`fn opSmoothUnionShare(d1: f32, d2: f32, k: f32) -> f32 {
  return clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
}`,uses:[]},opSmoothSubtractShare:{code:`fn opSmoothSubtractShare(d1: f32, d2: f32, k: f32) -> f32 {
  return 1.0;
}`,uses:[]},opSmoothIntersectShare:{code:`fn opSmoothIntersectShare(d1: f32, d2: f32, k: f32) -> f32 {
  return clamp(0.5 - 0.5 * (d2 - d1) / k, 0.0, 1.0);
}`,uses:[]},opChamferUnionShare:{code:`fn opChamferUnionShare(d1: f32, d2: f32, k: f32) -> f32 {
  return select(0.0, 1.0, d1 < d2);
}`,uses:[]},opChamferSubtractShare:{code:`fn opChamferSubtractShare(d1: f32, d2: f32, k: f32) -> f32 {
  return 1.0;
}`,uses:[]},opChamferIntersectShare:{code:`fn opChamferIntersectShare(d1: f32, d2: f32, k: f32) -> f32 {
  return select(0.0, 1.0, d1 > d2);
}`,uses:[]},opDisplaceShare:{code:`fn opDisplaceShare(d1: f32, d2: f32, k: f32) -> f32 {
  return 1.0;
}`,uses:[]}},o_=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:t_,FUNCTIONS:n_},Symbol.toStringTag,{value:"Module"})),a_="",s_={sdLpBox:{code:`fn sdLpBox(p: vec3f, b: vec3f, r: vec4f, e: vec2f) -> f32 {
  let rx: vec2f = select(r.zw, r.xy, p.x > 0.0);
  let k: f32 = select(rx.y, rx.x, p.z > 0.0);
  let q: vec2f = abs(p.xz) - b.xz + k;
  let d: f32 = min(max(q.x, q.y), 0.0) + length(max(q, vec2f(0.0))) - k;
  let er: f32 = select(e.y, e.x, p.y > 0.0);
  let w: vec2f = vec2f(d + er, abs(p.y) - (b.y - er));
  return min(max(w.x, w.y), 0.0) + length(max(w, vec2f(0.0))) - er;
}`,uses:[]},sdLpCone:{code:`fn sdLpCone(p: vec3f, r: f32, h: f32) -> f32 {
  let w: vec2f = vec2f(length(p.xz) - r, p.y + h);
  let e: vec2f = vec2f(-r, 2.0 * h);
  let q: vec2f = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
  let d: f32 = length(q);
  if (max(q.x, q.y) > 0.0) {
    return d;
  }
  return -min(d, w.y);
}`,uses:[]},opScSmoothUnion:{code:`fn opScSmoothUnion(d1: f32, d2: f32, k: f32) -> f32 {
  let h: f32 = max(k - abs(d1 - d2), 0.0) / k;
  return (min(d1, d2) - h * h * h * k * (1.0 / 6.0)) / max(1.0, k);
}`,uses:[]},opScSmoothIntersect:{code:`fn opScSmoothIntersect(d1: f32, d2: f32, k: f32) -> f32 {
  return -opScSmoothUnion(-d1, -d2, k);
}`,uses:["opScSmoothUnion"]},opScSmoothSubtract:{code:`fn opScSmoothSubtract(d1: f32, d2: f32, k: f32) -> f32 {
  return -opScSmoothUnion(-d1, d2, k);
}`,uses:["opScSmoothUnion"]},opScSmoothUnionShare:{code:`fn opScSmoothUnionShare(d1: f32, d2: f32, k: f32) -> f32 {
  return clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
}`,uses:[]},opScSmoothIntersectShare:{code:`fn opScSmoothIntersectShare(d1: f32, d2: f32, k: f32) -> f32 {
  return clamp(0.5 - 0.5 * (d2 - d1) / k, 0.0, 1.0);
}`,uses:[]},opScSmoothSubtractShare:{code:`fn opScSmoothSubtractShare(d1: f32, d2: f32, k: f32) -> f32 {
  return 1.0;
}`,uses:[]},polarAngle:{code:`fn polarAngle(x: f32, y: f32, r: f32) -> f32 {
  let a: f32 = select(0.0, acos(clamp(x / r, -1.0, 1.0)), r > 0.0);
  return select(a, 2.0 * 3.14159 - a, y < 0.0);
}`,uses:[]},polarFold:{code:`fn polarFold(q: vec2f) -> vec2f {
  let r: f32 = length(q);
  let a: f32 = polarAngle(q.x, q.y, r);
  let m: f32 = a - 1.0472 * floor(a / 1.0472);
  let f: f32 = select(m, 1.0472 - m, m > 0.5 * 1.0472);
  return vec2f(r * cos(f), r * sin(f));
}`,uses:["polarAngle"]},opScPolarFold:{code:`fn opScPolarFold(p: vec3f) -> vec3f {
  return vec3f(polarFold(p.xy), p.z);
}`,uses:["polarFold"]},opScWaveZ:{code:`fn opScWaveZ(p: vec3f, o: f32, f: f32, a: f32) -> vec3f {
  return vec3f(p.x, p.y, p.z - sin((p.y + o) * f) * a);
}`,uses:[]},sdScWave:{code:`fn sdScWave(p: vec3f, r: f32, a: f32, f: f32, ph: f32) -> f32 {
  return length(p.xz) - r - sin(p.y * f + ph) * a;
}`,uses:[]},sdScWaveShell:{code:`fn sdScWaveShell(p: vec3f, r: f32, a: f32, f: f32, ph: f32, t: f32) -> f32 {
  return abs(sdScWave(p, r, a, f, ph)) - t;
}`,uses:["sdScWave"]},box2:{code:`fn box2(q: vec2f, c: vec2f, d: vec2f) -> f32 {
  let w: vec2f = abs(q - c) - d;
  return length(max(w, vec2f(0.0, 0.0))) + min(max(w.x, w.y), 0.0);
}`,uses:[]},sdScCylinders:{code:`fn sdScCylinders(p: vec3f, a: vec3f, axis: vec3f, l: f32, ri: f32, re: f32, e: f32) -> f32 {
  let n: vec3f = p - a;
  let y: f32 = abs(dot(axis, n));
  let x: f32 = sqrt(dot(n, n) - y * y);
  let q: vec2f = vec2f(x, y);
  return min(box2(q, vec2f(0.0, 0.0), vec2f(ri, l)), box2(q, vec2f(0.0, l - e / 2.0), vec2f(re, e / 2.0)));
}`,uses:["box2"]},sdScTubular:{code:`fn sdScTubular(p: vec3f, a: vec3f, axis: vec3f, mr: f32, ht: f32, l: f32) -> f32 {
  let q: vec3f = p - a;
  let t: f32 = dot(q, axis);
  let s: f32 = select(-t, t - l, t > l / 2.0);
  let y: f32 = abs(length(q - axis * t) - mr) - ht;
  if (s > 0.0) {
    return sqrt(s * s + max(y, 0.0) * max(y, 0.0));
  }
  return max(y, s);
}`,uses:[]},extrudeZ:{code:`fn extrudeZ(d: f32, z: f32, z0: f32, h: f32) -> f32 {
  let s: f32 = z - z0;
  if (s <= 0.0) {
    return length(vec2f(s, max(d, 0.0)));
  }
  if (s >= h) {
    return length(vec2f(s - h, max(d, 0.0)));
  }
  return max(d, max(-s, s - h));
}`,uses:[]},sdScHub:{code:`fn sdScHub(p: vec3f, z0: f32, h: f32, R: f32, c: vec2f, r: f32, k: f32) -> f32 {
  let q: vec2f = p.xy;
  let d: f32 = opScSmoothUnion(length(q) - R, length(polarFold(q) - c) - r, k);
  return extrudeZ(d, p.z, z0, h);
}`,uses:["polarFold","opScSmoothUnion","extrudeZ"]},triangle2:{code:`fn triangle2(q: vec2f, a: vec2f, b: vec2f, c: vec2f) -> f32 {
  let ab: vec2f = b - a;
  let ap: vec2f = q - a;
  let bc: vec2f = c - b;
  let bp: vec2f = q - b;
  let ca: vec2f = a - c;
  let cp: vec2f = q - c;
  let nab: f32 = dot(vec2f(ab.y, -ab.x), ap);
  let nbc: f32 = dot(vec2f(bc.y, -bc.x), bp);
  let nca: f32 = dot(vec2f(ca.y, -ca.x), cp);
  if (nab > 0.0 || nbc > 0.0 || nca > 0.0) {
    let dab: f32 = distance(ab * clamp(dot(ab, ap) / dot(ab, ab), 0.0, 1.0), ap);
    let dbc: f32 = distance(bc * clamp(dot(bc, bp) / dot(bc, bc), 0.0, 1.0), bp);
    let dca: f32 = distance(ca * clamp(dot(ca, cp) / dot(ca, ca), 0.0, 1.0), cp);
    return min(min(dab, dbc), dca);
  }
  return max(max(nab / length(ab), nbc / length(bc)), nca / length(ca));
}`,uses:[]},sdScTriangleExtrusion:{code:`fn sdScTriangleExtrusion(p: vec3f, a: vec2f, b: vec2f, c: vec2f, z0: f32, h: f32, g: f32) -> f32 {
  return extrudeZ(triangle2(p.xy, a, b, c), p.z, z0, h) - g;
}`,uses:["triangle2","extrudeZ"]}},r_=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:a_,FUNCTIONS:s_},Symbol.toStringTag,{value:"Module"})),i_="",l_={sdSphere:{code:`fn sdSphere(p: vec3f, r: f32) -> f32 {
  return length(p) - r;
}`,uses:[]},sdEllipsoid:{code:`fn sdEllipsoid(p: vec3f, r: vec3f) -> f32 {
  let k0: f32 = length(p / r);
  let k1: f32 = length(p / (r * r));
  return k0 * (k0 - 1.0) / k1;
}`,uses:[]},sdBox:{code:`fn sdBox(p: vec3f, b: vec3f) -> f32 {
  let q: vec3f = abs(p) - b;
  return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0);
}`,uses:[]},sdRoundBox:{code:`fn sdRoundBox(p: vec3f, b: vec3f, r: f32) -> f32 {
  return sdBox(p, b) - r;
}`,uses:["sdBox"]},sdTaperedBox:{code:`fn sdTaperedBox(p: vec3f, b1: vec2f, b2: vec2f, o: vec2f, h: f32, r: f32) -> f32 {
  let b: vec4f = vec4f(b1.x, b1.x, b1.y, b1.y);
  let k: vec4f = (vec4f(b2.x, b2.x, b2.y, b2.y) + vec4f(-o.x, o.x, -o.y, o.y) - b) / h;
  let k2: vec4f = k * k;
  let n: vec4f = vec4f(1.0) / sqrt(vec4f(1.0) + k2);
  let e: vec4f = vec4f(1.0) / (vec4f(1.0) + vec4f(k2.x, k2.x, k2.y, k2.y) + vec4f(k2.z, k2.w, k2.z, k2.w));
  let q0: vec4f = vec4f(-p.x, p.x, -p.z, p.z) - b;
  let q: vec4f = q0 - k * p.y;
  let v: vec4f = q * n;
  let x: f32 = max(v.x, v.y);
  let y: f32 = max(v.z, v.w);
  let side: f32 = max(x, y);
  let cap: f32 = max(-p.y, p.y - h);
  let d: f32 = max(side, cap);
  if (d <= 0.0) {
    return d - r;
  }
  if (side >= cap) {
    let axisX: bool = x >= y;
    let vv: vec2f = select(v.zw, v.xy, axisX);
    let kk: vec2f = select(k.zw, k.xy, axisX);
    let nn: vec2f = select(n.zw, n.xy, axisX);
    let dz: f32 = side * (select(kk.y * nn.y, kk.x * nn.x, vv.x >= vv.y));
    let z: f32 = p.y + dz;
    let other: vec2f = (select(q.xy, q.zw, axisX)) - (select(k.xy, k.zw, axisX)) * dz;
    if (z >= 0.0 && z <= h && max(other.x, other.y) <= 0.0) {
      return d - r;
    }
  } else {
    let z: f32 = select(h, 0.0, p.y < 0.0);
    let c: vec4f = q0 - k * z;
    if (max(max(c.x, c.y), max(c.z, c.w)) <= 0.0) {
      return d - r;
    }
  }
  let q1: vec4f = q0 - k * h;
  let c0: vec2f = max(max(q0.xz, q0.yw), vec2f(0.0));
  let c1: vec2f = max(max(q1.xz, q1.yw), vec2f(0.0));
  let z1: f32 = p.y - h;
  let d2: f32 = min(dot(c0, c0) + p.y * p.y, dot(c1, c1) + z1 * z1);
  let u: vec4f = vec4f(k.x, k.x, k.y, k.y);
  let w: vec4f = vec4f(k.z, k.w, k.z, k.w);
  let a0: vec4f = vec4f(q0.x, q0.x, q0.y, q0.y);
  let b0: vec4f = vec4f(q0.z, q0.w, q0.z, q0.w);
  let t: vec4f = clamp((a0 * u + b0 * w + p.y) * e, vec4f(0.0), vec4f(h));
  let ea: vec4f = a0 - u * t;
  let eb: vec4f = b0 - w * t;
  let et: vec4f = t - p.y;
  let l: vec4f = ea * ea + eb * eb + et * et;
  return sqrt(min(d2, min(min(l.x, l.y), min(l.z, l.w)))) - r;
}`,uses:[]},sdBoxFrame:{code:`fn sdBoxFrame(p: vec3f, b: vec3f, e: f32) -> f32 {
  let q: vec3f = abs(p) - b;
  let w: vec3f = abs(q + e) - e;
  return min(min(length(max(vec3f(q.x, w.y, w.z), vec3f(0.0))) + min(max(q.x, max(w.y, w.z)), 0.0), length(max(vec3f(w.x, q.y, w.z), vec3f(0.0))) + min(max(w.x, max(q.y, w.z)), 0.0)), length(max(vec3f(w.x, w.y, q.z), vec3f(0.0))) + min(max(w.x, max(w.y, q.z)), 0.0));
}`,uses:[]},sdGyroid:{code:`fn sdGyroid(p: vec3f, h: f32) -> f32 {
  return abs(dot(sin(p), cos(p.zxy))) - h;
}`,uses:[]},sdTorus:{code:`fn sdTorus(p: vec3f, R: f32, r: f32) -> f32 {
  return length(vec2f(length(p.xz) - R, p.y)) - r;
}`,uses:[]},sdCappedTorus:{code:`fn sdCappedTorus(p: vec3f, R: f32, r: f32, sincos: vec2f) -> f32 {
  let q: vec3f = vec3f(abs(p.x), p.y, p.z);
  let k: f32 = select(length(q.xy), dot(q.xy, sincos), sincos.y * q.x > sincos.x * q.y);
  return sqrt(dot(q, q) + R * R - 2.0 * R * k) - r;
}`,uses:[]},sdLink:{code:`fn sdLink(p: vec3f, R: f32, r: f32, le: f32) -> f32 {
  let q: vec3f = vec3f(p.x, max(abs(p.y) - le, 0.0), p.z);
  return length(vec2f(length(q.xy) - R, q.z)) - r;
}`,uses:[]},sdCapsule:{code:`fn sdCapsule(p: vec3f, a: vec3f, b: vec3f, r: f32) -> f32 {
  let pa: vec3f = p - a;
  let ba: vec3f = b - a;
  let h: f32 = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}`,uses:[]},sdVerticalCapsule:{code:`fn sdVerticalCapsule(p: vec3f, h: f32, r: f32) -> f32 {
  return length(vec3f(p.x, p.y - clamp(p.y, 0.0, h), p.z)) - r;
}`,uses:[]},sdCylinder:{code:`fn sdCylinder(p: vec3f, a: vec3f, b: vec3f, r: f32) -> f32 {
  let ba: vec3f = b - a;
  let pa: vec3f = p - a;
  let baba: f32 = dot(ba, ba);
  let paba: f32 = dot(pa, ba);
  let x: f32 = length(pa * baba - ba * paba) - r * baba;
  let y: f32 = abs(paba - baba * 0.5) - baba * 0.5;
  let x2: f32 = x * x;
  let y2: f32 = y * y * baba;
  let d: f32 = select(x2 * step(0.0, x) + y2 * step(0.0, y), -min(x2, y2), max(x, y) < 0.0);
  return sign(d) * sqrt(abs(d)) / baba;
}`,uses:[]},sdVerticalCylinder:{code:`fn sdVerticalCylinder(p: vec3f, h: f32, r: f32) -> f32 {
  let d: vec2f = abs(vec2f(length(p.xz), p.y)) - vec2f(r, h);
  return min(max(d.x, d.y), 0.0) + length(max(d, vec2f(0.0)));
}`,uses:[]},sdRoundedCylinder:{code:`fn sdRoundedCylinder(p: vec3f, h: f32, r: f32, re: f32) -> f32 {
  let d: vec2f = vec2f(length(p.xz) - 2.0 * r + re, abs(p.y) - h);
  return min(max(d.x, d.y), 0.0) + length(max(d, vec2f(0.0))) - re;
}`,uses:[]},sdInfiniteCylinder:{code:`fn sdInfiniteCylinder(p: vec3f, c: vec3f) -> f32 {
  return length(p.xz - c.xy) - c.z;
}`,uses:[]},sdCone:{code:`fn sdCone(p: vec3f, h: f32, sincos: vec2f) -> f32 {
  let q: vec2f = vec2f(sincos.x / sincos.y, -1.0) * h;
  let w: vec2f = vec2f(length(p.xz), p.y);
  let a: vec2f = w - q * clamp(dot(w, q) / dot(q, q), 0.0, 1.0);
  let b: vec2f = w - q * vec2f(clamp(w.x / q.x, 0.0, 1.0), 1.0);
  let k: f32 = sign(q.y);
  let d: f32 = min(dot(a, a), dot(b, b));
  let s: f32 = max(k * (w.x * q.y - w.y * q.x), k * (w.y - q.y));
  return sqrt(d) * sign(s);
}`,uses:[]},sdConeBound:{code:`fn sdConeBound(p: vec3f, h: f32, sincos: vec2f) -> f32 {
  return max(dot(sincos.yx, vec2f(length(p.xz), p.y)), -h - p.y);
}`,uses:[]},sdInfiniteCone:{code:`fn sdInfiniteCone(p: vec3f, sincos: vec2f) -> f32 {
  let q: vec2f = vec2f(length(p.xz), -p.y);
  let d: f32 = length(q - sincos * max(dot(q, sincos), 0.0));
  return select(-d, d, q.x * sincos.y - q.y * sincos.x > 0.0);
}`,uses:[]},sdCappedVerticalCone:{code:`fn sdCappedVerticalCone(p: vec3f, h: f32, r1: f32, r2: f32) -> f32 {
  let q: vec2f = vec2f(length(p.xz), p.y);
  let k1: vec2f = vec2f(r2, h);
  let k2: vec2f = vec2f(r2 - r1, 2.0 * h);
  let ca: vec2f = vec2f(q.x - min(q.x, select(r2, r1, q.y < 0.0)), abs(q.y) - h);
  let cb: vec2f = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot(k2, k2), 0.0, 1.0);
  let s: f32 = select(1.0, -1.0, cb.x < 0.0 && ca.y < 0.0);
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}`,uses:[]},sdCappedCone:{code:`fn sdCappedCone(p: vec3f, a: vec3f, b: vec3f, ra: f32, rb: f32) -> f32 {
  let rba: f32 = rb - ra;
  let baba: f32 = dot(b - a, b - a);
  let papa: f32 = dot(p - a, p - a);
  let paba: f32 = dot(p - a, b - a) / baba;
  let x: f32 = sqrt(papa - paba * paba * baba);
  let cax: f32 = max(0.0, x - (select(rb, ra, paba < 0.5)));
  let cay: f32 = abs(paba - 0.5) - 0.5;
  let k: f32 = rba * rba + baba;
  let f: f32 = clamp((rba * (x - ra) + paba * baba) / k, 0.0, 1.0);
  let cbx: f32 = x - ra - f * rba;
  let cby: f32 = paba - f;
  let s: f32 = select(1.0, -1.0, cbx < 0.0 && cay < 0.0);
  return s * sqrt(min(cax * cax + cay * cay * baba, cbx * cbx + cby * cby * baba));
}`,uses:[]},sdRoundVerticalCone:{code:`fn sdRoundVerticalCone(p: vec3f, h: f32, r1: f32, r2: f32) -> f32 {
  let q: vec2f = vec2f(length(p.xz), p.y);
  let b: f32 = (r1 - r2) / h;
  let a: f32 = sqrt(1.0 - b * b);
  let k: f32 = dot(q, vec2f(-b, a));
  if (k < 0.0) {
    return length(q) - r1;
  }
  if (k > a * h) {
    return length(q - vec2f(0.0, h)) - r2;
  }
  return dot(q, vec2f(a, b)) - r1;
}`,uses:[]},sdRoundCone:{code:`fn sdRoundCone(p: vec3f, a: vec3f, b: vec3f, r1: f32, r2: f32) -> f32 {
  let ba: vec3f = b - a;
  let l2: f32 = dot(ba, ba);
  let rr: f32 = r1 - r2;
  let a2: f32 = l2 - rr * rr;
  let pa: vec3f = p - a;
  if (a2 <= 0.0) {
    return min(length(pa) - r1, length(p - b) - r2);
  }
  let il2: f32 = 1.0 / l2;
  let y: f32 = dot(pa, ba);
  let z: f32 = y - l2;
  let w: vec3f = pa * l2 - ba * y;
  let x2: f32 = dot(w, w);
  let y2: f32 = y * y * l2;
  let z2: f32 = z * z * l2;
  let k: f32 = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) {
    return sqrt(x2 + z2) * il2 - r2;
  }
  if (sign(y) * a2 * y2 < k) {
    return sqrt(x2 + y2) * il2 - r1;
  }
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}`,uses:[]},sdSolidAngle:{code:`fn sdSolidAngle(p: vec3f, sincos: vec2f, r: f32) -> f32 {
  let q: vec2f = vec2f(length(p.xz), p.y);
  let l: f32 = length(q) - r;
  let m: f32 = length(q - sincos * clamp(dot(q, sincos), 0.0, r));
  return max(l, m * sign(sincos.y * q.x - sincos.x * q.y));
}`,uses:[]},sdPlane:{code:`fn sdPlane(p: vec3f, n: vec3f, h: f32) -> f32 {
  return dot(p, n) + h;
}`,uses:[]},sdOctahedron:{code:`fn sdOctahedron(p: vec3f, s: f32) -> f32 {
  var q: vec3f = abs(p);
  let m: f32 = q.x + q.y + q.z - s;
  if (3.0 * q.x < m) {
    q = q.xyz;
  } else {
    if (3.0 * q.y < m) {
      q = q.yzx;
    } else {
      if (3.0 * q.z < m) {
        q = q.zxy;
      } else {
        return m * 0.57735027;
      }
    }
  }
  let k: f32 = clamp(0.5 * (q.z - q.y + s), 0.0, s);
  return length(vec3f(q.x, q.y - s + k, q.z - k));
}`,uses:[]},sdOctahedronBound:{code:`fn sdOctahedronBound(p: vec3f, s: f32) -> f32 {
  let q: vec3f = abs(p);
  return (q.x + q.y + q.z - s) * 0.57735027;
}`,uses:[]},sdPyramid:{code:`fn sdPyramid(p: vec3f, h: f32) -> f32 {
  let m2: f32 = h * h + 0.25;
  var xz: vec2f = abs(p.xz);
  xz = select(xz, xz.yx, xz.y > xz.x);
  xz = xz - 0.5;
  let q: vec3f = vec3f(xz.y, h * p.y - 0.5 * xz.x, h * xz.x + 0.5 * p.y);
  let s: f32 = max(-q.x, 0.0);
  let t: f32 = clamp((q.y - 0.5 * xz.y) / (m2 + 0.25), 0.0, 1.0);
  let a: f32 = m2 * (q.x + s) * (q.x + s) + q.y * q.y;
  let b: f32 = m2 * (q.x + 0.5 * t) * (q.x + 0.5 * t) + (q.y - m2 * t) * (q.y - m2 * t);
  let d2: f32 = min(a, b) * step(min(q.y, -q.x * m2 - q.y * 0.5), 0.0);
  return sqrt((d2 + q.z * q.z) / m2) * sign(max(q.z, -p.y));
}`,uses:[]},sdHexPrism:{code:`fn sdHexPrism(p: vec3f, h: vec2f) -> f32 {
  let k: vec3f = vec3f(-0.8660254, 0.5, 0.57735);
  let a: vec3f = abs(p);
  let v: vec2f = a.xy - k.xy * (2.0 * min(dot(k.xy, a.xy), 0.0));
  let d1: f32 = length(v - vec2f(clamp(v.x, -k.z * h.x, k.z * h.x), h.x)) * sign(v.y - h.x);
  let d2: f32 = a.z - h.y;
  return min(max(d1, d2), 0.0) + length(max(vec2f(d1, d2), vec2f(0.0)));
}`,uses:[]},sdTriPrism:{code:`fn sdTriPrism(p: vec3f, h: vec2f) -> f32 {
  let q: vec3f = abs(p);
  return max(q.z - h.y, max(q.x * 0.866025 + p.y * 0.5, -p.y) - h.x * 0.5);
}`,uses:[]},sdBezier:{code:`fn sdBezier(p: vec3f, A: vec3f, B: vec3f, C: vec3f) -> f32 {
  let a: vec3f = B - A;
  let b: vec3f = A - B * 2.0 + C;
  let c: vec3f = a * 2.0;
  let d: vec3f = A - p;
  let kk: f32 = 1.0 / dot(b, b);
  let kx: f32 = kk * dot(a, b);
  let ky: f32 = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
  let kz: f32 = kk * dot(d, a);
  let p1: f32 = ky - kx * kx;
  let p3: f32 = p1 * p1 * p1;
  let q: f32 = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
  let h: f32 = q * q + 4.0 * p3;
  if (h >= 0.0) {
    let sh: f32 = sqrt(h);
    let x: vec2f = (vec2f(sh, -sh) - q) / 2.0;
    let uv: vec2f = sign(x) * pow(abs(x), vec2f(1.0 / 3.0));
    let t: f32 = clamp(uv.x + uv.y - kx, 0.0, 1.0);
    let f: vec3f = d + (c + b * t) * t;
    return length(f);
  }
  let z: f32 = sqrt(-p1);
  let v: f32 = acos(q / (p1 * z * 2.0)) / 3.0;
  let m: f32 = cos(v);
  let n: f32 = sin(v) * 1.732050808;
  let t: vec2f = clamp(vec2f(m + m, -n - m) * z - kx, vec2f(0.0), vec2f(1.0));
  let f: vec3f = d + (c + b * t.x) * t.x;
  let g: vec3f = d + (c + b * t.y) * t.y;
  return sqrt(min(dot(f, f), dot(g, g)));
}`,uses:[]},udTriangle:{code:`fn udTriangle(p: vec3f, a: vec3f, b: vec3f, c: vec3f) -> f32 {
  let ba: vec3f = b - a;
  let pa: vec3f = p - a;
  let cb: vec3f = c - b;
  let pb: vec3f = p - b;
  let ac: vec3f = a - c;
  let pc: vec3f = p - c;
  let nor: vec3f = cross(ba, ac);
  let d1: vec3f = ba * clamp(dot(ba, pa) / dot(ba, ba), 0.0, 1.0) - pa;
  let d2: vec3f = cb * clamp(dot(cb, pb) / dot(cb, cb), 0.0, 1.0) - pb;
  let d3: vec3f = ac * clamp(dot(ac, pc) / dot(ac, ac), 0.0, 1.0) - pc;
  let k0: f32 = min(min(dot(d1, d1), dot(d2, d2)), dot(d3, d3));
  let k1: f32 = dot(nor, pa) * dot(nor, pa) / dot(nor, nor);
  let t: f32 = sign(dot(cross(ba, nor), pa)) + sign(dot(cross(cb, nor), pb)) + sign(dot(cross(ac, nor), pc));
  return sqrt(select(k1, k0, t < 2.0));
}`,uses:[]}},c_=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:i_,FUNCTIONS:l_},Symbol.toStringTag,{value:"Module"})),u_="",d_={opTranslate:{code:`fn opTranslate(p: vec3f, t: vec3f) -> vec3f {
  return p - t;
}`,uses:[]},op90RotateX:{code:`fn op90RotateX(p: vec3f) -> vec3f {
  return vec3f(p.x, p.z, -p.y);
}`,uses:[]},op90RotateY:{code:`fn op90RotateY(p: vec3f) -> vec3f {
  return vec3f(-p.z, p.y, p.x);
}`,uses:[]},op90RotateZ:{code:`fn op90RotateZ(p: vec3f) -> vec3f {
  return vec3f(p.y, -p.x, p.z);
}`,uses:[]},opRotateX:{code:`fn opRotateX(p: vec3f, a: f32) -> vec3f {
  let s: f32 = sin(a);
  let c: f32 = cos(a);
  return vec3f(p.x, c * p.y + s * p.z, -s * p.y + c * p.z);
}`,uses:[]},opRotateY:{code:`fn opRotateY(p: vec3f, a: f32) -> vec3f {
  let s: f32 = sin(a);
  let c: f32 = cos(a);
  return vec3f(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
}`,uses:[]},opRotateZ:{code:`fn opRotateZ(p: vec3f, a: f32) -> vec3f {
  let s: f32 = sin(a);
  let c: f32 = cos(a);
  return vec3f(c * p.x + s * p.y, -s * p.x + c * p.y, p.z);
}`,uses:[]},opRotateE:{code:`fn opRotateE(p: vec3f, e: vec3f, a: f32) -> vec3f {
  let c: f32 = cos(a);
  return e * (dot(e, p) * (1.0 - c)) - cross(e, p) * sin(a) + p * c;
}`,uses:[]},opScale:{code:`fn opScale(p: vec3f, s: f32) -> vec3f {
  return p / s;
}`,uses:[]},opTransform:{code:`fn opTransform(p: vec3f, c0: vec4f, c1: vec4f, c2: vec4f, c3: vec4f) -> vec3f {
  return c0.xyz * p.x + c1.xyz * p.y + c2.xyz * p.z + c3.xyz;
}`,uses:[]},opSymmetryX:{code:`fn opSymmetryX(p: vec3f) -> vec3f {
  return vec3f(abs(p.x), p.y, p.z);
}`,uses:[]},opSymmetryY:{code:`fn opSymmetryY(p: vec3f) -> vec3f {
  return vec3f(p.x, abs(p.y), p.z);
}`,uses:[]},opSymmetryZ:{code:`fn opSymmetryZ(p: vec3f) -> vec3f {
  return vec3f(p.x, p.y, abs(p.z));
}`,uses:[]},opInfArray:{code:`fn opInfArray(p: vec3f, c: vec3f) -> vec3f {
  return p - c * round(p / c);
}`,uses:[]},opLimArray:{code:`fn opLimArray(p: vec3f, c: f32, lim: vec3f) -> vec3f {
  return p - clamp(round(p / c), -lim, lim) * c;
}`,uses:[]},opElongate:{code:`fn opElongate(p: vec3f, h: vec3f) -> vec3f {
  return p - clamp(p, -h, h);
}`,uses:[]},opTwist:{code:`fn opTwist(p: vec3f, k: f32) -> vec3f {
  let s: f32 = sin(k * p.y);
  let c: f32 = cos(k * p.y);
  return vec3f(c * p.x - s * p.z, s * p.x + c * p.z, p.y);
}`,uses:[]},opCheapBend:{code:`fn opCheapBend(p: vec3f, k: f32) -> vec3f {
  let s: f32 = sin(k * p.x);
  let c: f32 = cos(k * p.x);
  return vec3f(c * p.x - s * p.y, s * p.x + c * p.y, p.z);
}`,uses:[]},opRound:{code:`fn opRound(d: f32, r: f32) -> f32 {
  return d - r;
}`,uses:[]},opOnion:{code:`fn opOnion(d: f32, thickness: f32) -> f32 {
  return abs(d) - thickness;
}`,uses:[]},opAffine:{code:`fn opAffine(p: vec3f, r0: vec4f, r1: vec4f, r2: vec4f) -> vec3f {
  return vec3f(dot(r0.xyz, p) + r0.w, dot(r1.xyz, p) + r1.w, dot(r2.xyz, p) + r2.w);
}`,uses:[]}},f_=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:u_,FUNCTIONS:d_},Symbol.toStringTag,{value:"Module"})),h_="",p_={opUnionWeights:{code:`fn opUnionWeights(d1: f32, d2: f32, k: f32) -> vec2f {
  let s: f32 = select(0.0, 1.0, d1 < d2);
  return vec2f(s, 1.0 - s);
}`,uses:[]},opIntersectWeights:{code:`fn opIntersectWeights(d1: f32, d2: f32, k: f32) -> vec2f {
  let s: f32 = select(0.0, 1.0, d1 > d2);
  return vec2f(s, 1.0 - s);
}`,uses:[]},opSubtractWeights:{code:`fn opSubtractWeights(d1: f32, d2: f32, k: f32) -> vec2f {
  return select(vec2f(0.0, -1.0), vec2f(1.0, 0.0), d1 > -d2);
}`,uses:[]},opSmoothUnionWeights:{code:`fn opSmoothUnionWeights(d1: f32, d2: f32, k: f32) -> vec2f {
  let s: f32 = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return vec2f(s, 1.0 - s);
}`,uses:[]},opSmoothIntersectWeights:{code:`fn opSmoothIntersectWeights(d1: f32, d2: f32, k: f32) -> vec2f {
  let s: f32 = clamp(0.5 - 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return vec2f(s, 1.0 - s);
}`,uses:[]},opSmoothSubtractWeights:{code:`fn opSmoothSubtractWeights(d1: f32, d2: f32, k: f32) -> vec2f {
  let u: f32 = d1 + d2;
  let b: f32 = max(k - abs(u), 0.0) * 0.5 / max(k, 1.0e-30);
  return select(vec2f(b, b - 1.0), vec2f(1.0 - b, -b), u > 0.0);
}`,uses:[]}},m_=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:h_,FUNCTIONS:p_},Symbol.toStringTag,{value:"Module"})),v_="",g_={along:{code:`fn along(v: vec3f) -> vec3f {
  let l: f32 = length(v);
  return select(vec3f(0.0, 1.0, 0.0), v / l, l > 0.0);
}`,uses:[]},sdSphereGradient:{code:`fn sdSphereGradient(p: vec3f, r: f32) -> vec4f {
  return vec4f(length(p) - r, along(p));
}`,uses:["along"]},sdBoxGradient:{code:`fn sdBoxGradient(p: vec3f, b: vec3f) -> vec4f {
  let q: vec3f = abs(p) - b;
  let s: vec3f = vec3f(select(1.0, -1.0, p.x < 0.0), select(1.0, -1.0, p.y < 0.0), select(1.0, -1.0, p.z < 0.0));
  let m: f32 = max(q.x, max(q.y, q.z));
  if (m > 0.0) {
    let w: vec3f = max(q, vec3f(0.0));
    return vec4f(length(w), along(w * s));
  }
  let face: vec3f = select(select(vec3f(0.0, 0.0, s.z), vec3f(0.0, s.y, 0.0), q.y >= m), vec3f(s.x, 0.0, 0.0), q.x >= m);
  return vec4f(m, face);
}`,uses:["along"]},sdRoundBoxGradient:{code:`fn sdRoundBoxGradient(p: vec3f, b: vec3f, r: f32) -> vec4f {
  let g: vec4f = sdBoxGradient(p, b);
  return vec4f(g.x - r, g.yzw);
}`,uses:["sdBoxGradient"]},sdCapsuleGradient:{code:`fn sdCapsuleGradient(p: vec3f, a: vec3f, b: vec3f, r: f32) -> vec4f {
  let pa: vec3f = p - a;
  let ba: vec3f = b - a;
  let h: f32 = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  let v: vec3f = pa - ba * h;
  return vec4f(length(v) - r, along(v));
}`,uses:["along"]},sdVerticalCapsuleGradient:{code:`fn sdVerticalCapsuleGradient(p: vec3f, h: f32, r: f32) -> vec4f {
  let v: vec3f = vec3f(p.x, p.y - clamp(p.y, 0.0, h), p.z);
  return vec4f(length(v) - r, along(v));
}`,uses:["along"]},sdRoundConeGradient:{code:`fn sdRoundConeGradient(p: vec3f, a: vec3f, b: vec3f, r1: f32, r2: f32) -> vec4f {
  let ba: vec3f = b - a;
  let l2: f32 = dot(ba, ba);
  let rr: f32 = r1 - r2;
  let a2: f32 = l2 - rr * rr;
  let il2: f32 = 1.0 / l2;
  let pa: vec3f = p - a;
  let y: f32 = dot(pa, ba);
  let z: f32 = y - l2;
  let w: vec3f = pa * l2 - ba * y;
  let x2: f32 = dot(w, w);
  let y2: f32 = y * y * l2;
  let z2: f32 = z * z * l2;
  let k: f32 = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) {
    return vec4f(sqrt(x2 + z2) * il2 - r2, along(p - b));
  }
  if (sign(y) * a2 * y2 < k) {
    return vec4f(sqrt(x2 + y2) * il2 - r1, along(pa));
  }
  let l: f32 = sqrt(l2);
  return vec4f((sqrt(x2 * a2 * il2) + y * rr) * il2 - r1, along(w) * (sqrt(a2) / l) + ba * (rr * il2));
}`,uses:["along"]},sdPlaneGradient:{code:`fn sdPlaneGradient(p: vec3f, n: vec3f, h: f32) -> vec4f {
  return vec4f(dot(p, n) + h, n);
}`,uses:[]},sdTaperedBoxGradient:{code:`fn sdTaperedBoxGradient(p: vec3f, b1: vec2f, b2: vec2f, o: vec2f, h: f32, r: f32) -> vec4f {
  let b: vec4f = vec4f(b1.x, b1.x, b1.y, b1.y);
  let k: vec4f = (vec4f(b2.x, b2.x, b2.y, b2.y) + vec4f(-o.x, o.x, -o.y, o.y) - b) / h;
  let k2: vec4f = k * k;
  let n: vec4f = vec4f(1.0) / sqrt(vec4f(1.0) + k2);
  let e: vec4f = vec4f(1.0) / (vec4f(1.0) + vec4f(k2.x, k2.x, k2.y, k2.y) + vec4f(k2.z, k2.w, k2.z, k2.w));
  let q0: vec4f = vec4f(-p.x, p.x, -p.z, p.z) - b;
  let q: vec4f = q0 - k * p.y;
  let v: vec4f = q * n;
  let x: f32 = max(v.x, v.y);
  let y: f32 = max(v.z, v.w);
  let side: f32 = max(x, y);
  let cap: f32 = max(-p.y, p.y - h);
  let d: f32 = max(side, cap);
  let g0: vec3f = vec3f(-1.0, -k.x, 0.0) * n.x;
  let g1: vec3f = vec3f(1.0, -k.y, 0.0) * n.y;
  let g2: vec3f = vec3f(0.0, -k.z, -1.0) * n.z;
  let g3: vec3f = vec3f(0.0, -k.w, 1.0) * n.w;
  let gx: vec3f = select(g1, g0, v.x >= v.y);
  let gz: vec3f = select(g3, g2, v.z >= v.w);
  let gSide: vec3f = select(gz, gx, x >= y);
  let gCap: vec3f = select(vec3f(0.0, 1.0, 0.0), vec3f(0.0, -1.0, 0.0), -p.y >= p.y - h);
  let gPlane: vec3f = select(gCap, gSide, side >= cap);
  if (d <= 0.0) {
    return vec4f(d - r, gPlane);
  }
  if (side >= cap) {
    let axisX: bool = x >= y;
    let vv: vec2f = select(v.zw, v.xy, axisX);
    let kk: vec2f = select(k.zw, k.xy, axisX);
    let nn: vec2f = select(n.zw, n.xy, axisX);
    let dz: f32 = side * (select(kk.y * nn.y, kk.x * nn.x, vv.x >= vv.y));
    let z: f32 = p.y + dz;
    let other: vec2f = (select(q.xy, q.zw, axisX)) - (select(k.xy, k.zw, axisX)) * dz;
    if (z >= 0.0 && z <= h && max(other.x, other.y) <= 0.0) {
      return vec4f(d - r, gPlane);
    }
  } else {
    let z: f32 = select(h, 0.0, p.y < 0.0);
    let c: vec4f = q0 - k * z;
    if (max(max(c.x, c.y), max(c.z, c.w)) <= 0.0) {
      return vec4f(d - r, gPlane);
    }
  }
  let q1: vec4f = q0 - k * h;
  let c0: vec2f = max(max(q0.xz, q0.yw), vec2f(0.0));
  let c1: vec2f = max(max(q1.xz, q1.yw), vec2f(0.0));
  let z1: f32 = p.y - h;
  let o0: vec3f = vec3f(select(-c0.x, c0.x, q0.y >= q0.x), p.y, select(-c0.y, c0.y, q0.w >= q0.z));
  let o1: vec3f = vec3f(select(-c1.x, c1.x, q1.y >= q1.x), z1, select(-c1.y, c1.y, q1.w >= q1.z));
  let u: vec4f = vec4f(k.x, k.x, k.y, k.y);
  let w: vec4f = vec4f(k.z, k.w, k.z, k.w);
  let a0: vec4f = vec4f(q0.x, q0.x, q0.y, q0.y);
  let b0: vec4f = vec4f(q0.z, q0.w, q0.z, q0.w);
  let t: vec4f = clamp((a0 * u + b0 * w + p.y) * e, vec4f(0.0), vec4f(h));
  let ea: vec4f = a0 - u * t;
  let eb: vec4f = b0 - w * t;
  let et: vec4f = t - p.y;
  let l: vec4f = ea * ea + eb * eb + et * et;
  let e0: vec3f = vec3f(-ea.x, -et.x, -eb.x);
  let e1: vec3f = vec3f(-ea.y, -et.y, eb.y);
  let e2: vec3f = vec3f(ea.z, -et.z, -eb.z);
  let e3: vec3f = vec3f(ea.w, -et.w, eb.w);
  let lo: f32 = min(min(l.x, l.y), min(l.z, l.w));
  let edge: vec3f = select(select(select(e3, e2, l.z <= lo), e1, l.y <= lo), e0, l.x <= lo);
  let d0: f32 = dot(o0, o0);
  let d1: f32 = dot(o1, o1);
  let cap2: f32 = min(d0, d1);
  let best: f32 = min(cap2, lo);
  let off: vec3f = select(select(o1, o0, d0 <= d1), edge, lo <= cap2);
  return vec4f(sqrt(best) - r, along(off));
}`,uses:["along"]}},y_=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:v_,FUNCTIONS:g_},Symbol.toStringTag,{value:"Module"})),b_="",x_={opTranslateAlong:{code:`fn opTranslateAlong(p: vec3f, v: vec3f, t: vec3f) -> vec3f {
  return v;
}`,uses:[]},op90RotateXAlong:{code:`fn op90RotateXAlong(p: vec3f, v: vec3f) -> vec3f {
  return vec3f(v.x, v.z, -v.y);
}`,uses:[]},op90RotateYAlong:{code:`fn op90RotateYAlong(p: vec3f, v: vec3f) -> vec3f {
  return vec3f(-v.z, v.y, v.x);
}`,uses:[]},op90RotateZAlong:{code:`fn op90RotateZAlong(p: vec3f, v: vec3f) -> vec3f {
  return vec3f(v.y, -v.x, v.z);
}`,uses:[]},opRotateXAlong:{code:`fn opRotateXAlong(p: vec3f, v: vec3f, a: f32) -> vec3f {
  let s: f32 = sin(a);
  let c: f32 = cos(a);
  return vec3f(v.x, c * v.y + s * v.z, -s * v.y + c * v.z);
}`,uses:[]},opRotateYAlong:{code:`fn opRotateYAlong(p: vec3f, v: vec3f, a: f32) -> vec3f {
  let s: f32 = sin(a);
  let c: f32 = cos(a);
  return vec3f(c * v.x - s * v.z, v.y, s * v.x + c * v.z);
}`,uses:[]},opRotateZAlong:{code:`fn opRotateZAlong(p: vec3f, v: vec3f, a: f32) -> vec3f {
  let s: f32 = sin(a);
  let c: f32 = cos(a);
  return vec3f(c * v.x + s * v.y, -s * v.x + c * v.y, v.z);
}`,uses:[]},opRotateEAlong:{code:`fn opRotateEAlong(p: vec3f, v: vec3f, e: vec3f, a: f32) -> vec3f {
  let c: f32 = cos(a);
  return e * (dot(e, v) * (1.0 - c)) - cross(e, v) * sin(a) + v * c;
}`,uses:[]},opScaleAlong:{code:`fn opScaleAlong(p: vec3f, v: vec3f, s: f32) -> vec3f {
  return v / s;
}`,uses:[]},opTransformAlong:{code:`fn opTransformAlong(p: vec3f, v: vec3f, c0: vec4f, c1: vec4f, c2: vec4f, c3: vec4f) -> vec3f {
  return c0.xyz * v.x + c1.xyz * v.y + c2.xyz * v.z;
}`,uses:[]},opSymmetryXAlong:{code:`fn opSymmetryXAlong(p: vec3f, v: vec3f) -> vec3f {
  return vec3f(select(v.x, -v.x, p.x < 0.0), v.y, v.z);
}`,uses:[]},opSymmetryYAlong:{code:`fn opSymmetryYAlong(p: vec3f, v: vec3f) -> vec3f {
  return vec3f(v.x, select(v.y, -v.y, p.y < 0.0), v.z);
}`,uses:[]},opSymmetryZAlong:{code:`fn opSymmetryZAlong(p: vec3f, v: vec3f) -> vec3f {
  return vec3f(v.x, v.y, select(v.z, -v.z, p.z < 0.0));
}`,uses:[]},opAffineAlong:{code:`fn opAffineAlong(p: vec3f, v: vec3f, r0: vec4f, r1: vec4f, r2: vec4f) -> vec3f {
  return vec3f(dot(r0.xyz, v), dot(r1.xyz, v), dot(r2.xyz, v));
}`,uses:[]},opRoundWeight:{code:`fn opRoundWeight(d: f32, r: f32) -> f32 {
  return 1.0;
}`,uses:[]}},__=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:b_,FUNCTIONS:x_},Symbol.toStringTag,{value:"Module"})),Bl=[e_,o_,r_,c_,f_,m_,y_,__],Bc={shadertoy:"Shadertoy",computetoys:"compute.toys"},tg={inlined:"Inlined",colours:"Inlined with colours",specialised:"Specialised",interpreter:"Interpreter"},ng={shaded:"Shaded",normals:"Normals",distance:"Distance slice",steps:"Steps"},lc={target:[0,0,0],alpha:Math.PI/2+Math.PI/7,beta:Math.PI/2,radius:2,fov:.8},w_=100,S_={f32:1,vec2:2,vec3:3,vec4:4},pi={glsl:{target:mh,library:eg,type:{f32:"float",vec2:"vec2",vec3:"vec3",vec4:"vec4",mat3:"mat3"},local:(e,t,n)=>`${e} ${t} = ${n};`,constant:(e,t,n)=>`const ${e} ${t} = ${n};`,fn:(e,t,n,o)=>`${n} ${e}(${t.map(([a,s])=>`${s} ${a}`).join(", ")}) {
${o}
}`,array:(e,t)=>`const vec4 ${e}[${t.length}] = vec4[${t.length}](
${t.join(`,
`)}
);`},wgsl:{target:hi,library:Bl,type:{f32:"f32",vec2:"vec2f",vec3:"vec3f",vec4:"vec4f",mat3:"mat3x3f"},local:(e,t,n)=>`let ${t} = ${n};`,constant:(e,t,n)=>`const ${t} = ${n};`,fn:(e,t,n,o)=>`fn ${e}(${t.map(([a,s])=>`${a}: ${s}`).join(", ")}) -> ${n} {
${o}
}`,array:(e,t)=>`var<private> ${e}: array<vec4f, ${t.length}> = array<vec4f, ${t.length}>(
${t.join(`,
`)}
);`}},k_={shadertoy:"glsl",computetoys:"wgsl"};function og(e,t=0){if(Math.abs(e)<t)return"0.0";const n=String(Number(e.toPrecision(6)));if(n.includes("e")){const[o,a]=n.split("e");return`${o.includes(".")?o:`${o}.0`}e${a.replace("+","")}`}return n.includes(".")?n:`${n}.0`}const jr=1e-6,Yo=e=>og(e,jr),ar=(e,t)=>{const n=t.map(Yo);if(n.length===1)return n[0];const o=n.every(a=>a===n[0]);return`${e.type[`vec${n.length}`]}(${o?n[0]:n.join(", ")})`},z_=new Set(`map colourAt march normalAt occlusion shadow filmic skyLight skyColour render distanceColour heat mainImage main_image main p q d k
  time mouse custom screen dispatch keyboard nearest bilinear trilinear pass_in pass_out channel0 channel1
  iResolution iTime iTimeDelta iFrame iFrameRate iMouse iDate iSampleRate iChannel0 iChannel1 iChannel2 iChannel3
  int uint float bool int2 int3 int4 uint2 uint3 uint4 float2 float3 float4 bool2 bool3 bool4 float2x2 float3x3 float4x4
  ${Object.keys(nt).join(" ")}`.split(/\s+/));function T_(){const e=new Map;return t=>{const n=/^[a-zA-Z]/.test(t)?t:`n${t}`,o=(e.get(n)??0)+1;return e.set(n,o),o===1&&!z_.has(n)&&!mh.ident(n).endsWith("_")?n:`${n}${o===1?2:o}`}}const cc=e=>(e.name||Ur[e.op]?.title||e.op).replace(/[^a-zA-Z0-9]+/g," ").trim().split(" ").filter(Boolean),Tp=e=>e.map((t,n)=>n?t[0].toUpperCase()+t.slice(1):t[0].toLowerCase()+t.slice(1)).join(""),Mp=e=>e.map(t=>t[0].toUpperCase()+t.slice(1)).join(""),cl=(e,t,n="")=>({fn:e,args:t,suffix:n}),vh=e=>typeof e=="string"?e:`${e.fn}(${e.args.map(vh).join(", ")})${e.suffix}`;function ag(e,t,n=0){const o=vh(e);if(typeof e=="string"||t+n+o.length<=w_)return o;const a=" ".repeat(t+2);return`${e.fn}(
${e.args.map(s=>a+ag(s,t+2)).join(`,
`)}
${" ".repeat(t)})${e.suffix}`}function Cp(e,t,n={}){return nt[t].params.map(([o,a])=>{const s=n[o]??0;return ar(e,(Array.isArray(s)?s:[s]).slice(0,S_[a]))})}function M_(e,t,{colours:n=!1}={}){const o=pi[t],a=o.type,s=T_(),r=[],i=[],l=new Set,u=new Map,c=new Set,d=b=>/^[a-zA-Z_]\w*$/.test(b),h=(b,z)=>{const O=s(b);return i.push(o.local(a.vec3,O,z)),O};function f(b,{m:z,scale:O},D){const S=[0,1,2].map(T=>z.slice(4*T,4*T+3)),E=[z[3],z[7],z[11]],C=1/O,y=S.map(T=>T.map(V=>V/C)),A=[0,1,2].every(T=>[0,1,2].every(V=>Math.abs(y[T].reduce((q,N,H)=>q+y[T][H]*y[V][H],0)-(T===V?1:0))<1e-5)),M=T=>T.every((V,q)=>V.every((N,H)=>Math.abs(N-(q===H?1:0))<jr)),F=(T,V)=>{const q=s(`${Tp(cc(D))}${T}`),N=[0,1,2].map(H=>V.map(J=>Yo(J[H])).join(", "));return r.push(o.constant(a.mat3,q,`${a.mat3}(
  ${N.join(`,
  `)}
)`)),q};if(!A){const T=E.every(V=>Math.abs(V)<jr)?"":` + ${ar(o,E)}`;return`${F("Transform",S)} * ${b}${T}`}const $=[0,1,2].map(T=>-(y[0][T]*E[0]+y[1][T]*E[1]+y[2][T]*E[2])/C),W=$.every(T=>Math.abs(T)<jr)?b:`${b} - ${ar(o,$)}`,B=M(y)?W:`${F("Rotation",y)} * ${W===b?b:`(${W})`}`;return Math.abs(C-1)<=jr?B:`${B===W&&W!==b?`(${W})`:B} / ${Yo(1/C)}`}const p=b=>{const{r:z=1,g:O=1,b:D=1}=b.material??{},S=ar(o,[z,O,D]);if(!u.has(S)){const E=s(`${Tp(cc(b))}Colour`);u.set(S,E),r.push(o.constant(a.vec3,E,S))}return u.get(S)};function v(b,z,O){let D=null;const S=()=>{D&&(z=f(z,D,b),O*=D.scale,D=null)};for(const $ of b.modifiers??[])ch.has($.op)?D=D?f0(D,au($.op,$.args)):{...au($.op,$.args),folded:!0}:nt[$.op]?.kind==="warp"&&(S(),l.add($.op),z=h(`p${Mp(cc(b))}`,vh(cl($.op,[z,...Cp(o,$.op,$.args)]))));S();const E=nt[b.op]?.kind,C=(b.modifiers??[]).filter($=>nt[$.op]?.kind==="modify"),y=($,W="")=>C.reduce((B,T)=>(l.add(T.op),W&&c.add(T.op),cl(`${T.op}${W}`,[B,...nt[T.op].params.map(([V])=>Yo((T.args?.[V]??0)*O))])),$);if(E==="shape"){l.add(b.op);const $=y(cl(b.op,[z,...Cp(o,b.op,b.args)],Math.abs(O-1)>jr?` * ${Yo(O)}`:""));return n?cl(a.vec4,[$,p(b)]):$}if(E!=="combine"||!b.children?.length)throw new Error(`no shape or combination ${b.op}`);b.children.length>1&&l.add(b.op),b.children.length>1&&!d(z)&&(z=h(`p${Mp(cc(b))}`,z));const[A]=nt[b.op].params,M=A?[Yo((b.args?.[A[0]]??0)*O)]:[],F=n?`${b.op}Colour`:b.op;return y(b.children.map($=>v($,z,O)).reduce(($,W)=>cl(F,[$,W,...M])),n?"Colour":"")}const m=v(e,"p",1),g=[...i,`return ${ag(m,0,9)};`].map(b=>b.replace(/^/gm,"  ")).join(`
`),x=[...l].filter(b=>nt[b].kind==="combine"),_=[...l,...n?x.map(b=>`${b}Share`):[]],k=n?[...x.map(b=>C_(o,b)),...[...c].map(b=>R_(o,b)),o.fn("scene",[["p",a.vec3]],a.vec4,g),o.fn("map",[["p",a.vec3]],a.f32,"  return scene(p).x;"),o.fn("colourAt",[["p",a.vec3]],a.vec3,"  return scene(p).yzw;")]:[o.fn("map",[["p",a.vec3]],a.f32,g),o.fn("colourAt",[["p",a.vec3]],a.vec3,`  return ${a.vec3}(0.9);`)];return{library:A_(o,_),scene:[r.join(`
`),...k].filter(Boolean).join(`

`)}}function C_(e,t){const n=e.type,o=nt[t].params.length?["k"]:[],a=`${t}Share(a.x, b.x, ${o[0]??"0.0"})`,s=[e.local(n.f32,"share",a),`  return ${n.vec4}(${t}(a.x, b.x${o.map(r=>`, ${r}`).join("")}), mix(b.yzw, a.yzw, share));`];return e.fn(`${t}Colour`,[["a",n.vec4],["b",n.vec4],...o.map(r=>[r,n.f32])],n.vec4,[`  ${s[0]}`,s[1]].join(`
`))}function R_(e,t){const n=e.type,o=nt[t].params.map(([a])=>a);return e.fn(`${t}Colour`,[["a",n.vec4],...o.map(a=>[a,n.f32])],n.vec4,`  return ${n.vec4}(${t}(a.x, ${o.join(", ")}), a.yzw);`)}function A_(e,t){const n=Object.assign({},...e.library.map(s=>s.FUNCTIONS)),o=new Set,a=s=>{o.has(s)||!n[s]||(n[s].uses.forEach(a),o.add(s))};return t.forEach(a),[...e.library.map(s=>s.CONSTANTS).filter(Boolean),...[...o].map(s=>n[s].code)].join(`

`)}function O_(e,t,n){const o=pi[t],a=hr(e),s=[];for(let c=0;c<a.texels.length;c+=4)s.push(`  ${o.type.vec4}(${[...a.texels.subarray(c,c+4)].map(d=>og(d)).join(", ")})`);const r={...o.target,texels:()=>[o.array("sdfProgramTexels",s),o.fn("sdfTexel",[["i",t==="glsl"?"int":"i32"]],o.type.vec4,"  return sdfProgramTexels[i];")]},i=n==="interpreter"?hh(r,o.library,a.ops):ph(r,o.library,a),l=o.type,u=[o.fn("map",[["p",l.vec3]],l.f32,"  return sdfDistance(p);"),o.fn("colourAt",[["p",l.vec3]],l.vec3,"  return sdfSurface(p).colour.rgb;")];return{library:i,scene:u.join(`

`)}}function E_(e,t){if(t)return{...lc,...t};const n=e.bound;return n?{...lc,target:n.slice(0,3),radius:1.15*n[3]/Math.sin(lc.fov/2)}:lc}function sg(e,{platform:t="shadertoy",form:n="colours",view:o="shaded",camera:a,title:s,world:r}={}){const i=k_[t],l=n==="inlined"||n==="colours"?M_(e,i,{colours:n==="colours"}):O_(e,i,n),u=hr(e),c={...E_(u,a),bound:u.bound,view:Object.keys(ng).indexOf(o)},d=`// ${s??"A scene"} from the SDF Editor: ${tg[n]}, for ${Bc[t]}.`,h=`// the world: the sky behind the scene, its sun, ambient light and fog
${ox(i,$l(r))}`;return[d,q_(i,c.view),uc("Library"),l.library,uc("Scene"),l.scene,uc("World"),h,uc("Render"),I_[i](c)].join(`

`)+`
`}const uc=e=>`// ---- ${e} ${"-".repeat(Math.max(0,108-e.length))}`,q_=(e,t)=>`// The view: 0 shaded, 1 normals, 2 distance on a slice (the mouse moves it), 3 march steps
${e==="glsl"?`#define VIEW ${t}`:`const VIEW = ${t};`}`;function Rp(e,{target:t,alpha:n,beta:o,radius:a,fov:s,bound:r}){const i=e.type,[l,u]=r?[r[3],[...r.slice(0,3),r[3]+Ap]]:[1,[0,0,0,Op]];return["// the camera orbits TARGET at RADIUS from it; drag the mouse to turn it",e.constant(i.vec3,"TARGET",ar(e,t)),e.constant(i.f32,"RADIUS",Yo(a)),e.constant(i.vec2,"ANGLES",ar(e,[n,o])),e.constant(i.f32,"FOV",Yo(s)),"// a sphere holding the scene, where the march starts and ends, and its size",e.constant(i.vec4,"BOUND",ar(e,u)),e.constant(i.f32,"SIZE",Yo(l)),e.constant(e===pi.glsl?"int":"i32","MAX_STEPS",String(P_)),e.constant(i.f32,"EPS",Yo(Ap)),e.constant(i.f32,"FAR",Yo(Op)),e.constant(e===pi.glsl?"int":"i32","SHADOW_STEPS",String($_))].join(`
`)}const P_=70,Ap=.005,Op=300,$_=32,I_={glsl:e=>`${Rp(pi.glsl,e)}

// the march from ro along rd within BOUND: (distance travelled, steps taken), the distance -1 on a miss. A hit is
// nearer than EPS or the pixel's cone, which widens by spread a unit
vec2 march(vec3 ro, vec3 rd, float spread) {
  vec3 oc = ro - BOUND.xyz;
  float b = dot(oc, rd);
  float h = b * b - dot(oc, oc) + BOUND.w * BOUND.w;
  if (h < 0.0) return vec2(-1.0, 0.0);
  float t = max(-b - sqrt(h), 0.0);
  float end = min(-b + sqrt(h), FAR);
  for (int i = 0; i < MAX_STEPS; i++) {
    float d = map(ro + rd * t);
    if (d < max(EPS, spread * t)) return vec2(t, float(i + 1));
    t += d;
    if (t > end) return vec2(-1.0, float(i + 1));
  }
  return vec2(-1.0, float(MAX_STEPS));
}

// the normal from four taps on a tetrahedron's corners
vec3 normalAt(vec3 p) {
  const float h = 0.001;
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * map(p + k.xyy * h) + k.yyx * map(p + k.yyx * h) + k.yxy * map(p + k.yxy * h) + k.xxx * map(p + k.xxx * h));
}

// how open the surface is: steps out along the normal, each counting by how much nearer the surface lies than it
float occlusion(vec3 p, vec3 n) {
  // measured from the surface: the march stops short of it by as much as its tolerance, unevenly, which would band
  float shortfall = map(p);
  float closed = 0.0;
  float total = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 16; i++) {
    float reach = 0.1 * float(i) / 16.0;
    closed += clamp((reach - (map(p + n * reach) - shortfall)) / reach, 0.0, 1.0) * weight;
    total += weight;
    weight *= 0.85;
  }
  return clamp(1.0 - closed / total, 0.0, 1.0);
}

// the share of the sun reaching p: a march toward it keeping the least of 8 times each distance over the way gone
// (Quilez's soft shadow)
float shadow(vec3 p, vec3 n) {
  float lit = 1.0;
  float along = 0.02;
  for (int i = 0; i < SHADOW_STEPS; i++) {
    float d = map(p + n * 0.01 + SUN_DIR * along);
    lit = min(lit, 8.0 * d / along);
    along += clamp(d, 0.02, 0.5);
    if (lit < 0.01 || along > FAR) break;
  }
  return clamp(lit, 0.0, 1.0);
}

// distance as Quilez colours it: orange outside, blue inside, rings a step apart, white at the surface
vec3 distanceColour(float d) {
  vec3 col = d > 0.0 ? vec3(0.9, 0.6, 0.3) : vec3(0.65, 0.85, 1.0);
  col *= 1.0 - exp(-6.0 * abs(d));
  col *= 0.8 + 0.2 * cos(150.0 * d);
  return mix(col, vec3(1.0), 1.0 - smoothstep(0.0, 0.01, abs(d)));
}

// a count from 0 to 1 on a log scale, black through blue, green and yellow to red
vec3 heat(float steps) {
  float t = clamp(log2(1.0 + steps) / log2(1.0 + float(MAX_STEPS)), 0.0, 1.0);
  return clamp(vec3(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), 0.0, 1.0) * min(1.0, 4.0 * t);
}

vec3 render(vec2 fragCoord, vec2 size, vec2 mouse) {
  vec2 angles = VIEW == 2 ? ANGLES : ANGLES - (mouse - 0.5) * vec2(6.2831853, 3.1415927);
  angles.y = clamp(angles.y, 0.01, 3.13);
  vec3 ro = TARGET + RADIUS * vec3(cos(angles.x) * sin(angles.y), cos(angles.y), sin(angles.x) * sin(angles.y));
  vec3 forward = normalize(TARGET - ro);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), forward));
  vec3 up = cross(forward, right);
  vec2 uv = (2.0 * fragCoord - size) / size.y;
  vec3 rd = normalize(forward + tan(FOV / 2.0) * (uv.x * right + uv.y * up));
  if (VIEW == 2) {
    // a plane facing the view through TARGET, moved nearer or further by the mouse
    float depth = RADIUS + (mouse.x - 0.5) * 2.0 * SIZE;
    return distanceColour(map(ro + rd * depth / dot(rd, forward)) / SIZE);
  }
  float c = dot(rd, forward);
  vec2 hit = march(ro, rd, tan(FOV / 2.0) / size.y * c * c);
  if (VIEW == 3) return heat(hit.y);
  if (hit.x < 0.0) return filmic(skyColour(rd));
  vec3 p = ro + rd * hit.x;
  vec3 n = normalAt(p);
  if (VIEW == 1) return n * 0.5 + 0.5;
  // in linear light: the sun under its soft shadow, the sky's light by how open the surface is, then the fog
  vec3 lit = pow(max(colourAt(p), 0.0), vec3(2.2)) * (SUN_COLOUR * max(dot(n, SUN_DIR), 0.0) * shadow(p, n) + AMBIENT * skyLight(n) * occlusion(p, n));
  return filmic(mix(FOG_COLOUR, lit, exp(-FOG_DENSITY * hit.x)));
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 mouse = iMouse.xy == vec2(0.0) ? vec2(0.5) : iMouse.xy / iResolution.xy;
  fragColor = vec4(render(fragCoord, iResolution.xy, mouse), 1.0);
}`,wgsl:e=>`${Rp(pi.wgsl,e)}

// the march from ro along rd within BOUND: (distance travelled, steps taken), the distance -1 on a miss. A hit is
// nearer than EPS or the pixel's cone, which widens by spread a unit
fn march(ro: vec3f, rd: vec3f, spread: f32) -> vec2f {
  let oc = ro - BOUND.xyz;
  let b = dot(oc, rd);
  let h = b * b - dot(oc, oc) + BOUND.w * BOUND.w;
  if (h < 0.0) { return vec2f(-1.0, 0.0); }
  var t = max(-b - sqrt(h), 0.0);
  let end = min(-b + sqrt(h), FAR);
  for (var i = 0; i < MAX_STEPS; i++) {
    let d = map(ro + rd * t);
    if (d < max(EPS, spread * t)) { return vec2f(t, f32(i + 1)); }
    t += d;
    if (t > end) { return vec2f(-1.0, f32(i + 1)); }
  }
  return vec2f(-1.0, f32(MAX_STEPS));
}

// the normal from four taps on a tetrahedron's corners
fn normalAt(p: vec3f) -> vec3f {
  let h = 0.001;
  let k = vec2f(1.0, -1.0);
  return normalize(k.xyy * map(p + k.xyy * h) + k.yyx * map(p + k.yyx * h) + k.yxy * map(p + k.yxy * h) + k.xxx * map(p + k.xxx * h));
}

// how open the surface is: steps out along the normal, each counting by how much nearer the surface lies than it
fn occlusion(p: vec3f, n: vec3f) -> f32 {
  // measured from the surface: the march stops short of it by as much as its tolerance, unevenly, which would band
  let shortfall = map(p);
  var closed = 0.0;
  var total = 0.0;
  var weight = 1.0;
  for (var i = 1; i <= 16; i++) {
    let reach = 0.1 * f32(i) / 16.0;
    closed += clamp((reach - (map(p + n * reach) - shortfall)) / reach, 0.0, 1.0) * weight;
    total += weight;
    weight *= 0.85;
  }
  return clamp(1.0 - closed / total, 0.0, 1.0);
}

// the share of the sun reaching p: a march toward it keeping the least of 8 times each distance over the way gone
// (Quilez's soft shadow)
fn shadow(p: vec3f, n: vec3f) -> f32 {
  var lit = 1.0;
  var along = 0.02;
  for (var i = 0; i < SHADOW_STEPS; i++) {
    let d = map(p + n * 0.01 + SUN_DIR * along);
    lit = min(lit, 8.0 * d / along);
    along += clamp(d, 0.02, 0.5);
    if (lit < 0.01 || along > FAR) { break; }
  }
  return clamp(lit, 0.0, 1.0);
}

// distance as Quilez colours it: orange outside, blue inside, rings a step apart, white at the surface
fn distanceColour(d: f32) -> vec3f {
  var col = select(vec3f(0.65, 0.85, 1.0), vec3f(0.9, 0.6, 0.3), d > 0.0);
  col *= 1.0 - exp(-6.0 * abs(d));
  col *= 0.8 + 0.2 * cos(150.0 * d);
  return mix(col, vec3f(1.0), 1.0 - smoothstep(0.0, 0.01, abs(d)));
}

// a count from 0 to 1 on a log scale, black through blue, green and yellow to red
fn heat(steps: f32) -> vec3f {
  let t = clamp(log2(1.0 + steps) / log2(1.0 + f32(MAX_STEPS)), 0.0, 1.0);
  return clamp(vec3f(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), vec3f(0.0), vec3f(1.0)) * min(1.0, 4.0 * t);
}

fn render(fragCoord: vec2f, size: vec2f, turn: vec2f) -> vec3f {
  var angles = ANGLES;
  if (VIEW != 2) { angles -= (turn - 0.5) * vec2f(6.2831853, 3.1415927); }
  angles.y = clamp(angles.y, 0.01, 3.13);
  let ro = TARGET + RADIUS * vec3f(cos(angles.x) * sin(angles.y), cos(angles.y), sin(angles.x) * sin(angles.y));
  let forward = normalize(TARGET - ro);
  let right = normalize(cross(vec3f(0.0, 1.0, 0.0), forward));
  let up = cross(forward, right);
  let uv = (2.0 * fragCoord - size) / size.y;
  let rd = normalize(forward + tan(FOV / 2.0) * (uv.x * right + uv.y * up));
  if (VIEW == 2) {
    // a plane facing the view through TARGET, moved nearer or further by the mouse
    let depth = RADIUS + (turn.x - 0.5) * 2.0 * SIZE;
    return distanceColour(map(ro + rd * depth / dot(rd, forward)) / SIZE);
  }
  let c = dot(rd, forward);
  let hit = march(ro, rd, tan(FOV / 2.0) / size.y * c * c);
  if (VIEW == 3) { return heat(hit.y); }
  if (hit.x < 0.0) { return filmic(skyColour(rd)); }
  let p = ro + rd * hit.x;
  let n = normalAt(p);
  if (VIEW == 1) { return n * 0.5 + 0.5; }
  // in linear light: the sun under its soft shadow, the sky's light by how open the surface is, then the fog
  let lit = pow(max(colourAt(p), vec3f(0.0)), vec3f(2.2)) * (SUN_COLOUR * max(dot(n, SUN_DIR), 0.0) * shadow(p, n) + AMBIENT * skyLight(n) * occlusion(p, n));
  return filmic(mix(FOG_COLOUR, lit, exp(-FOG_DENSITY * hit.x)));
}

@compute @workgroup_size(16, 16)
fn main_image(@builtin(global_invocation_id) id: vec3u) {
  let screen_size = textureDimensions(screen);
  if (id.x >= screen_size.x || id.y >= screen_size.y) { return; }
  let size = vec2f(screen_size);
  let fragCoord = vec2f(f32(id.x) + 0.5, size.y - f32(id.y) - 0.5);
  let pointer = vec2f(mouse.pos);
  let turn = select(vec2f(pointer.x, size.y - pointer.y) / size, vec2f(0.5), all(pointer == vec2f(0.0)));
  // compute.toys shows linear colour
  textureStore(screen, id.xy, vec4f(pow(render(fragCoord, size, turn), vec3f(2.2)), 1.0));
}`},rg=e=>e?.name||e?.def?.title||e?.op||"Scene";function ig(e){const t=e?.scenes?.[0]?.activeCamera;if(t?.alpha===void 0)return null;const{x:n,y:o,z:a}=t.target;return{target:[n,o,a],alpha:t.alpha,beta:t.beta,radius:t.radius,fov:t.fov}}const Ep=(e,t,n)=>sg(e.serialize(!0),{platform:t,title:rg(e),camera:e.parent?null:ig(n),world:e.scene?.world}),cn=Pt({name:"QCardSection",props:{tag:{type:String,default:"div"},horizontal:Boolean},setup(e,{slots:t}){const n=I(()=>`q-card__section q-card__section--${e.horizontal===!0?"horiz row no-wrap":"vert"}`);return()=>oe(e.tag,{class:n.value},Yt(t.default))}}),lg=Pt({name:"QBtnGroup",props:{unelevated:Boolean,outline:Boolean,flat:Boolean,rounded:Boolean,square:Boolean,push:Boolean,stretch:Boolean,glossy:Boolean,spread:Boolean},setup(e,{slots:t}){const n=I(()=>{const o=["unelevated","outline","flat","rounded","square","push","stretch","glossy"].filter(a=>e[a]===!0).map(a=>`q-btn-group--${a}`).join(" ");return`q-btn-group row no-wrap${o.length!==0?" "+o:""}`+(e.spread===!0?" q-btn-group--spread":" inline")});return()=>oe("div",{class:n.value},Yt(t.default))}}),p0=Pt({name:"QBtnToggle",props:{...mi,modelValue:{required:!0},options:{type:Array,required:!0,validator:e=>e.every(t=>("label"in t||"icon"in t||"slot"in t)&&"value"in t)},color:String,textColor:String,toggleColor:{type:String,default:"primary"},toggleTextColor:String,outline:Boolean,flat:Boolean,unelevated:Boolean,rounded:Boolean,push:Boolean,glossy:Boolean,size:String,padding:String,noCaps:Boolean,noWrap:Boolean,dense:Boolean,readonly:Boolean,disable:Boolean,stack:Boolean,stretch:Boolean,spread:Boolean,clearable:Boolean,ripple:{type:[Boolean,Object],default:!0}},emits:["update:modelValue","clear","click"],setup(e,{slots:t,emit:n}){const o=I(()=>e.options.find(h=>h.value===e.modelValue)!==void 0),a=I(()=>({type:"hidden",name:e.name,value:e.modelValue})),s=_u(a),r=I(()=>e2(e)),i=I(()=>({rounded:e.rounded,dense:e.dense,...r.value})),l=I(()=>e.options.map((h,f)=>{const{attrs:p,value:v,slot:m,...g}=h;return{slot:m,props:{key:f,"aria-pressed":v===e.modelValue?"true":"false",...p,...g,...i.value,disable:e.disable===!0||g.disable===!0,color:v===e.modelValue?c(g,"toggleColor"):c(g,"color"),textColor:v===e.modelValue?c(g,"toggleTextColor"):c(g,"textColor"),noCaps:c(g,"noCaps")===!0,noWrap:c(g,"noWrap")===!0,size:c(g,"size"),padding:c(g,"padding"),ripple:c(g,"ripple"),stack:c(g,"stack")===!0,stretch:c(g,"stretch")===!0,onClick(x){u(v,h,x)}}}}));function u(h,f,p){e.readonly!==!0&&(e.modelValue===h?e.clearable===!0&&(n("update:modelValue",null,null),n("clear")):n("update:modelValue",h,f),n("click",p))}function c(h,f){return h[f]===void 0?e[f]:h[f]}function d(){const h=l.value.map(f=>oe(We,f.props,f.slot!==void 0?t[f.slot]:void 0));return e.name!==void 0&&e.disable!==!0&&o.value===!0&&s(h,"push"),mr(t.default,h)}return()=>oe(lg,{class:"q-btn-toggle",...r.value,rounded:e.rounded,stretch:e.stretch,glossy:e.glossy,spread:e.spread},d)}});function cg(e,t){const n=ae(null),o=I(()=>e.disable===!0?null:oe("span",{ref:n,class:"no-outline",tabindex:-1}));function a(s){const r=t.value;s?.qAvoidFocus!==!0&&(s?.type.indexOf("key")===0?document.activeElement!==r&&r?.contains(document.activeElement)===!0&&r.focus():n.value!==null&&(s===void 0||r?.contains(s.target)===!0)&&n.value.focus())}return{refocusTargetEl:o,refocusTarget:a}}const ug={xs:30,sm:35,md:40,lg:50,xl:60},dg={...oo,...O0,...mi,modelValue:{required:!0,default:null},val:{},trueValue:{default:!0},falseValue:{default:!1},indeterminateValue:{default:null},checkedIcon:String,uncheckedIcon:String,indeterminateIcon:String,toggleOrder:{type:String,validator:e=>e==="tf"||e==="ft"},toggleIndeterminate:Boolean,label:String,leftLabel:Boolean,color:String,keepColor:Boolean,dense:Boolean,disable:Boolean,tabindex:[String,Number]},fg=["update:modelValue"];function hg(e,t){const{props:n,slots:o,emit:a,proxy:s}=wt(),{$q:r}=s,i=ao(n,r),l=ae(null),{refocusTargetEl:u,refocusTarget:c}=cg(n,l),d=E0(n,ug),h=I(()=>n.val!==void 0&&Array.isArray(n.modelValue)),f=I(()=>{const y=us(n.val);return h.value===!0?n.modelValue.findIndex(A=>us(A)===y):-1}),p=I(()=>h.value===!0?f.value!==-1:us(n.modelValue)===us(n.trueValue)),v=I(()=>h.value===!0?f.value===-1:us(n.modelValue)===us(n.falseValue)),m=I(()=>p.value===!1&&v.value===!1),g=I(()=>n.disable===!0?-1:n.tabindex||0),x=I(()=>`q-${e} cursor-pointer no-outline row inline no-wrap items-center`+(n.disable===!0?" disabled":"")+(i.value===!0?` q-${e}--dark`:"")+(n.dense===!0?` q-${e}--dense`:"")+(n.leftLabel===!0?" reverse":"")),_=I(()=>{const y=p.value===!0?"truthy":v.value===!0?"falsy":"indet",A=n.color!==void 0&&(n.keepColor===!0||(e==="toggle"?p.value===!0:v.value!==!0))?` text-${n.color}`:"";return`q-${e}__inner relative-position non-selectable q-${e}__inner--${y}${A}`}),k=I(()=>{const y={type:"checkbox"};return n.name!==void 0&&Object.assign(y,{".checked":p.value,"^checked":p.value===!0?"checked":void 0,name:n.name,value:h.value===!0?n.val:n.trueValue}),y}),b=_u(k),z=I(()=>{const y={tabindex:g.value,role:e==="toggle"?"switch":"checkbox","aria-label":n.label,"aria-checked":m.value===!0?"mixed":p.value===!0?"true":"false"};return n.disable===!0&&(y["aria-disabled"]="true"),y});function O(y){y!==void 0&&(un(y),c(y)),n.disable!==!0&&a("update:modelValue",D(),y)}function D(){if(h.value===!0){if(p.value===!0){const y=n.modelValue.slice();return y.splice(f.value,1),y}return n.modelValue.concat([n.val])}if(p.value===!0){if(n.toggleOrder!=="ft"||n.toggleIndeterminate===!1)return n.falseValue}else if(v.value===!0){if(n.toggleOrder==="ft"||n.toggleIndeterminate===!1)return n.trueValue}else return n.toggleOrder!=="ft"?n.trueValue:n.falseValue;return n.indeterminateValue}function S(y){(y.keyCode===13||y.keyCode===32)&&un(y)}function E(y){(y.keyCode===13||y.keyCode===32)&&O(y)}const C=t(p,m);return Object.assign(s,{toggle:O}),()=>{const y=C();n.disable!==!0&&b(y,"unshift",` q-${e}__native absolute q-ma-none q-pa-none`);const A=[oe("div",{class:_.value,style:d.value,"aria-hidden":"true"},y)];u.value!==null&&A.push(u.value);const M=n.label!==void 0?mr(o.default,[n.label]):Yt(o.default);return M!==void 0&&A.push(oe("div",{class:`q-${e}__label q-anchor--skip`},M)),oe("div",{ref:l,class:x.value,...z.value,onClick:O,onKeydown:S,onKeyup:E},A)}}const Ht=Pt({name:"QToggle",props:{...dg,icon:String,iconColor:String},emits:fg,setup(e){function t(n,o){const a=I(()=>(n.value===!0?e.checkedIcon:o.value===!0?e.indeterminateIcon:e.uncheckedIcon)||e.icon),s=I(()=>n.value===!0?e.iconColor:null);return()=>[oe("div",{class:"q-toggle__track"}),oe("div",{class:"q-toggle__thumb absolute flex flex-center no-wrap"},a.value!==void 0?[oe(Bn,{name:a.value,color:s.value})]:void 0)]}return hg("toggle",t)}}),va=Pt({name:"QCardActions",props:{...t2,vertical:Boolean},setup(e,{slots:t}){const n=n2(e),o=I(()=>`q-card__actions ${n.value} q-card__actions--${e.vertical===!0?"vert column":"horiz row"}`);return()=>oe("div",{class:o.value},Yt(t.default))}}),Co=Pt({name:"QCard",props:{...oo,tag:{type:String,default:"div"},square:Boolean,flat:Boolean,bordered:Boolean},setup(e,{slots:t}){const{proxy:{$q:n}}=wt(),o=ao(e,n),a=I(()=>"q-card"+(o.value===!0?" q-card--dark q-dark":"")+(e.bordered===!0?" q-card--bordered":"")+(e.square===!0?" q-card--square no-border-radius":"")+(e.flat===!0?" q-card--flat no-shadow":""));return()=>oe(e.tag,{class:a.value},Yt(t.default))}});function D_(e,t,n){let o;function a(){o!==void 0&&(Dh.remove(o),o=void 0)}return It(()=>{e.value===!0&&a()}),{removeFromHistory:a,addToHistory(){o={condition:()=>n.value===!0,handler:t},Dh.add(o)}}}let ul=0,gf,yf,_l,bf=!1,qp,Pp,$p,Ls=null;function B_(e){N_(e)&&un(e)}function N_(e){if(e.target===document.body||e.target.classList.contains("q-layout__backdrop"))return!0;const t=o2(e),n=e.shiftKey&&!e.deltaX,o=!n&&Math.abs(e.deltaX)<=Math.abs(e.deltaY),a=n||o?e.deltaY:e.deltaX;for(let s=0;s<t.length;s++){const r=t[s];if(F1(r,o))return o?a<0&&r.scrollTop===0?!0:a>0&&r.scrollTop+r.clientHeight===r.scrollHeight:a<0&&r.scrollLeft===0?!0:a>0&&r.scrollLeft+r.clientWidth===r.scrollWidth}return!0}function Ip(e){e.target===document&&(document.scrollingElement.scrollTop=document.scrollingElement.scrollTop)}function dc(e){bf!==!0&&(bf=!0,requestAnimationFrame(()=>{bf=!1;const{height:t}=e.target,{clientHeight:n,scrollTop:o}=document.scrollingElement;(_l===void 0||t!==window.innerHeight)&&(_l=n-t,document.scrollingElement.scrollTop=o),o>_l&&(document.scrollingElement.scrollTop-=Math.ceil((o-_l)/8))}))}function Dp(e){const t=document.body,n=window.visualViewport!==void 0;if(e==="add"){const{overflowY:o,overflowX:a}=window.getComputedStyle(t);gf=B1(window),yf=N1(window),qp=t.style.left,Pp=t.style.top,$p=window.location.href,t.style.left=`-${gf}px`,t.style.top=`-${yf}px`,a!=="hidden"&&(a==="scroll"||t.scrollWidth>window.innerWidth)&&t.classList.add("q-body--force-scrollbar-x"),o!=="hidden"&&(o==="scroll"||t.scrollHeight>window.innerHeight)&&t.classList.add("q-body--force-scrollbar-y"),t.classList.add("q-body--prevent-scroll"),document.qScrollPrevented=!0,qn.is.ios===!0&&(n===!0?(window.scrollTo(0,0),window.visualViewport.addEventListener("resize",dc,ha.passiveCapture),window.visualViewport.addEventListener("scroll",dc,ha.passiveCapture),window.scrollTo(0,0)):window.addEventListener("scroll",Ip,ha.passiveCapture))}qn.is.desktop===!0&&qn.is.mac===!0&&window[`${e}EventListener`]("wheel",B_,ha.notPassive),e==="remove"&&(qn.is.ios===!0&&(n===!0?(window.visualViewport.removeEventListener("resize",dc,ha.passiveCapture),window.visualViewport.removeEventListener("scroll",dc,ha.passiveCapture)):window.removeEventListener("scroll",Ip,ha.passiveCapture)),t.classList.remove("q-body--prevent-scroll"),t.classList.remove("q-body--force-scrollbar-x"),t.classList.remove("q-body--force-scrollbar-y"),document.qScrollPrevented=!1,t.style.left=qp,t.style.top=Pp,window.location.href===$p&&window.scrollTo(gf,yf),_l=void 0)}function F_(e){let t="add";if(e===!0){if(ul++,Ls!==null){clearTimeout(Ls),Ls=null;return}if(ul>1)return}else{if(ul===0||(ul--,ul>0))return;if(t="remove",qn.is.ios===!0&&qn.is.nativeMobile===!0){Ls!==null&&clearTimeout(Ls),Ls=setTimeout(()=>{Dp(t),Ls=null},100);return}}Dp(t)}function V_(){let e;return{preventBodyScroll(t){t!==e&&(e!==void 0||t===!0)&&(e=t,F_(t))}}}let fc=0;const L_={standard:"fixed-full flex-center",top:"fixed-top justify-center",bottom:"fixed-bottom justify-center",right:"fixed-right items-center",left:"fixed-left items-center"},Bp={standard:["scale","scale"],top:["slide-down","slide-up"],bottom:["slide-up","slide-down"],right:["slide-left","slide-right"],left:["slide-right","slide-left"]},Ro=Pt({name:"QDialog",inheritAttrs:!1,props:{...B0,...Sl,transitionShow:String,transitionHide:String,persistent:Boolean,autoClose:Boolean,allowFocusOutside:Boolean,noEscDismiss:Boolean,noBackdropDismiss:Boolean,noRouteDismiss:Boolean,noRefocus:Boolean,noFocus:Boolean,noShake:Boolean,seamless:Boolean,maximized:Boolean,fullWidth:Boolean,fullHeight:Boolean,square:Boolean,backdropFilter:String,position:{type:String,default:"standard",validator:e=>["standard","top","bottom","left","right"].includes(e)}},emits:[...N0,"shake","click","escapeKey"],setup(e,{slots:t,emit:n,attrs:o}){const a=wt(),s=ae(null),r=ae(!1),i=ae(!1);let l=null,u=null,c,d;const h=I(()=>e.persistent!==!0&&e.noRouteDismiss!==!0&&e.seamless!==!0),{preventBodyScroll:f}=V_(),{registerTimeout:p}=di(),{registerTick:v,removeTick:m}=ni(),{transitionProps:g,transitionStyle:x}=L0(e,()=>Bp[e.position][0],()=>Bp[e.position][1]),_=I(()=>x.value+(e.backdropFilter!==void 0?`;backdrop-filter:${e.backdropFilter};-webkit-backdrop-filter:${e.backdropFilter}`:"")),{showPortal:k,hidePortal:b,portalIsAccessible:z,renderPortal:O}=V0(a,s,re,"dialog"),{hide:D}=F0({showing:r,hideOnRouteChange:h,handleShow:F,handleHide:$,processOnMount:!0}),{addToHistory:S,removeFromHistory:E}=D_(r,D,h),C=I(()=>`q-dialog__inner flex no-pointer-events q-dialog__inner--${e.maximized===!0?"maximized":"minimized"} q-dialog__inner--${e.position} ${L_[e.position]}`+(i.value===!0?" q-dialog__inner--animating":"")+(e.fullWidth===!0?" q-dialog__inner--fullwidth":"")+(e.fullHeight===!0?" q-dialog__inner--fullheight":"")+(e.square===!0?" q-dialog__inner--square":"")),y=I(()=>r.value===!0&&e.seamless!==!0),A=I(()=>e.autoClose===!0?{onClick:N}:{}),M=I(()=>[`q-dialog fullscreen no-pointer-events q-dialog--${y.value===!0?"modal":"seamless"}`,o.class]);Ce(()=>e.maximized,Z=>{r.value===!0&&q(Z)}),Ce(y,Z=>{f(Z),Z===!0?(G0(J),uv(T)):(Hc(J),Wc(T))});function F(Z){S(),u=e.noRefocus===!1&&document.activeElement!==null?document.activeElement:null,q(e.maximized),k(),i.value=!0,e.noFocus!==!0?(document.activeElement?.blur(),v(W)):m(),p(()=>{if(a.proxy.$q.platform.is.ios===!0){if(e.seamless!==!0&&document.activeElement){const{top:ue,bottom:ie}=document.activeElement.getBoundingClientRect(),{innerHeight:te}=window,de=window.visualViewport!==void 0?window.visualViewport.height:te;ue>0&&ie>de/2&&(document.scrollingElement.scrollTop=Math.min(document.scrollingElement.scrollHeight-de,ie>=te?1/0:Math.ceil(document.scrollingElement.scrollTop+ie-de/2))),document.activeElement.scrollIntoView()}d=!0,s.value.click(),d=!1}k(!0),i.value=!1,n("show",Z)},e.transitionDuration)}function $(Z){m(),E(),V(!0),i.value=!0,b(),u!==null&&(((Z?.type.indexOf("key")===0?u.closest('[tabindex]:not([tabindex^="-"])'):void 0)||u).focus(),u=null),p(()=>{b(!0),i.value=!1,n("hide",Z)},e.transitionDuration)}function W(Z){Gl(()=>{let ue=s.value;if(ue!==null){if(Z!==void 0){const ie=ue.querySelector(Z);if(ie!==null){ie.focus({preventScroll:!0});return}}ue.contains(document.activeElement)!==!0&&(ue=ue.querySelector("[autofocus][tabindex], [data-autofocus][tabindex]")||ue.querySelector("[autofocus] [tabindex], [data-autofocus] [tabindex]")||ue.querySelector("[autofocus], [data-autofocus]")||ue,ue.focus({preventScroll:!0}))}})}function B(Z){Z&&typeof Z.focus=="function"?Z.focus({preventScroll:!0}):W(),n("shake");const ue=s.value;ue!==null&&(ue.classList.remove("q-animate--scale"),ue.classList.add("q-animate--scale"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,s.value!==null&&(ue.classList.remove("q-animate--scale"),W())},170))}function T(){e.seamless!==!0&&(e.persistent===!0||e.noEscDismiss===!0?e.maximized!==!0&&e.noShake!==!0&&B():(n("escapeKey"),D()))}function V(Z){l!==null&&(clearTimeout(l),l=null),(Z===!0||r.value===!0)&&(q(!1),e.seamless!==!0&&(f(!1),Hc(J),Wc(T))),Z!==!0&&(u=null)}function q(Z){Z===!0?c!==!0&&(fc<1&&document.body.classList.add("q-body--dialog"),fc++,c=!0):c===!0&&(fc<2&&document.body.classList.remove("q-body--dialog"),fc--,c=!1)}function N(Z){d!==!0&&(D(Z),n("click",Z))}function H(Z){e.persistent!==!0&&e.noBackdropDismiss!==!0?D(Z):e.noShake!==!0&&B()}function J(Z){e.allowFocusOutside!==!0&&z.value===!0&&Um(s.value,Z.target)!==!0&&W('[tabindex]:not([tabindex="-1"])')}Object.assign(a.proxy,{focus:W,shake:B,__updateRefocusTarget(Z){u=Z||null}}),It(V);function re(){return oe("div",{role:"dialog","aria-modal":y.value===!0?"true":"false",...o,class:M.value},[oe(ui,{name:"q-transition--fade",appear:!0},()=>y.value===!0?oe("div",{class:"q-dialog__backdrop fixed-full",style:_.value,"aria-hidden":"true",tabindex:-1,onClick:H}):null),oe(ui,g.value,()=>r.value===!0?oe("div",{ref:s,class:C.value,style:x.value,tabindex:-1,...A.value},Yt(t.default)):null)])}return O}}),G_=new Set("if else for while loop break continue return const let var fn struct switch case default discard in out inout uniform select true false".split(" ")),U_=/^(void|bool|int|uint|float|[iu]?vec[234][fiu]?|mat[234](x[234])?f?|f32|i32|u32|array|vec[234]|sampler2D|texture_\w+)$/,j_=/(\/\/[^\n]*)|(#\w+)|(\b\d+\.?\d*(?:e[+-]?\d+)?[fu]?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/g,Nc=e=>e.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),Dr=(e,t)=>`<span class="hl-${e}">${Nc(t)}</span>`;function W_(e){let t="",n=0;for(const o of e.matchAll(j_)){t+=Nc(e.slice(n,o.index));const[a,s,r,i,l,u]=o,c=l??u;s?t+=Dr("comment",a):r?t+=Dr("directive",a):i?t+=Dr("number",a):U_.test(c)?t+=Dr("type",a):G_.has(c)?t+=Dr("keyword",a):t+=l?Dr("call",a):Nc(a),n=o.index+a.length}return t+Nc(e.slice(n))}const H_={class:"text-subtitle1"},K_={class:"export-note"},X_={key:0,class:"text-negative"},Y_=["innerHTML"],Q_={__name:"ExportDialog",props:{node:{type:Object,default:null}},emits:["close"],setup(e){const t=e,n=Q0(),o=Bt("engine",null),a={shadertoy:"https://www.shadertoy.com/new",computetoys:"https://compute.toys/new"},s=ae("shadertoy"),r=ae("colours"),i=ae("shaded"),l=ae(!0),u=[{label:"Platform",model:s,names:Bc},{label:"Form",model:r,names:tg},{label:"View",model:i,names:ng}],c={inlined:"Readable: library, nested scene, render; one grey material.",colours:"Readable: library, nested scene with its colours, render.",specialised:"The editor's shader for this structure, its numbers in a constant array.",interpreter:"The editor's interpreter for any program of these ops, the program in a constant array."},d=k=>Object.entries(k).map(([b,z])=>({value:b,label:z})),h=I(()=>rg(t.node)),f=I(()=>t.node?.parent?null:ig(o?.value)),p=I(()=>{try{const k=l.value?f.value:null;return{code:sg(t.node.serialize(!0),{platform:s.value,form:r.value,view:i.value,camera:k,title:h.value,world:t.node.scene?.world})}}catch(k){return{failure:`This node cannot be exported: ${k.message}`}}}),v=I(()=>p.value.code),m=I(()=>p.value.failure),g=I(()=>v.value?.split(`
`).length??0),x=I(()=>W_(v.value??""));function _(){Y0(v.value).then(()=>n.notify({message:`Copied for ${Bc[s.value]}`}))}return(k,b)=>(G(),Se(Ro,{"model-value":!!e.node,"onUpdate:modelValue":b[1]||(b[1]=z=>!z&&k.$emit("close"))},{default:P(()=>[e.node?(G(),Se(Co,{key:0,dark:"",class:"export-card"},{default:P(()=>[w(cn,{class:"row items-center q-gutter-sm q-pb-sm"},{default:P(()=>[L("div",H_,"Export "+we(h.value),1),w(El),et(w(We,{flat:"",round:"",dense:"",icon:"mdi-close"},null,512),[[bt]])]),_:1}),w(cn,{class:"q-pt-none export-options"},{default:P(()=>[(G(),se(Xe,null,ht(u,z=>L("div",{key:z.label,class:"export-choice"},[L("span",null,we(z.label),1),w(p0,{modelValue:z.model.value,"onUpdate:modelValue":O=>z.model.value=O,options:d(z.names),spread:"",dense:"",dark:"","no-caps":"",unelevated:"","toggle-color":"primary",class:"segmented"},null,8,["modelValue","onUpdate:modelValue","options"])])),64)),L("div",K_,[L("span",null,we(c[r.value])+" "+we(g.value)+" lines.",1),w(Ht,{modelValue:l.value,"onUpdate:modelValue":b[0]||(b[0]=z=>l.value=z),disable:!f.value,dense:"",dark:"",size:"sm",label:"Editor's camera"},null,8,["modelValue","disable"])])]),_:1}),w(cn,{class:"q-pt-none code-section"},{default:P(()=>[m.value?(G(),se("div",X_,we(m.value),1)):(G(),se("pre",{key:1,class:"export-code",innerHTML:x.value},null,8,Y_))]),_:1}),w(va,{align:"right"},{default:P(()=>[w(We,{flat:"","no-caps":"",icon:"mdi-open-in-new",label:`Open ${Q(Bc)[s.value]}`,href:a[s.value],target:"_blank"},null,8,["label","href"]),w(We,{unelevated:"","no-caps":"",color:"primary",icon:"mdi-content-copy",label:"Copy",disable:!!m.value,onClick:_},null,8,["disable"])]),_:1})]),_:1})):Ne("",!0)]),_:1},8,["model-value"]))}},pg=$t(Q_,[["__scopeId","data-v-364aff5b"]]),m0=64*256,Np=64,xf=8,Fp=32,Z_=(e,t)=>{const{code:n,dispatch:o}=k3(hi,Bl,e),a=s=>`(${s} == ${Fa} || ${s} == ${co} || ${s} == ${to})`;return`
// a cell to make children for: its list, its children's first record, and whether its list and children are as they
// were before an edit (patch)
struct Parent { list: u32, count: u32, children: u32, same: u32, low: vec3f, side: f32 }
struct Params { region: vec4f, lipschitz: f32, split: u32, level: u32, depth: u32, records: u32, pool: u32, poolTexel: u32, changes: u32 }
@group(0) @binding(0) var<storage, read> sdfProgram: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> cells: array<u32>;
@group(0) @binding(2) var<storage, read_write> counters: array<atomic<u32>>;
@group(0) @binding(3) var<storage, read> parents: array<Parent>;
@group(0) @binding(4) var<storage, read_write> children: array<Parent>;
@group(0) @binding(5) var<uniform> params: Params;
// the texels an edit changed, sorted (patch)
@group(0) @binding(6) var<storage, read> changed: array<i32>;
// the bounds open around the instruction a centre run is at: each one's texel, the distance so far, whether single,
// and its end
var<private> stack: array<vec4f, ${Np}>;
fn openAt(i: i32) -> i32 { return i32(stack[i].x); }
fn sdfTexel(i: i32) -> vec4f { return sdfProgram[i]; }
${n}
fn entry(i: u32) -> i32 { return i32(cells[4u * params.poolTexel + i]); }
// a bound's end: past its header and what it guards
fn past(at: i32) -> i32 { return at + ${Qn} + i32(sdfTexel(at).z); }
fn boundIndex(at: i32) -> u32 { return u32(sdfTexel(at + 2).x); }
// the bounds pruned over the cell at hand, a bit each
var<private> mask: array<u32, ${t}>;
fn masked(i: u32) -> bool { return ((mask[i / 32u] >> (i % 32u)) & 1u) == 1u; }
fn prune(i: u32) { mask[i / 32u] = mask[i / 32u] | (1u << (i % 32u)); }
fn keep(i: u32) { mask[i / 32u] = mask[i / 32u] & ~(1u << (i % 32u)); }

// the parent's list run at p, setting in the mask each bound pruned over the cell (h_ its half diagonal). One loop
// walks the list's ranges and closes the bounds that end as it passes them, at a pruned first or at the end
fn centre(list: u32, count: u32, p: vec3f, h_: f32) -> f32 {
  var points: array<vec3f, ${In}>;
  var distances: array<f32, ${In}>;
  points[0] = p;
  var open = 0;
  var other = 0;
  // a bound that did not fit the open stack: no reset may run after it, as it could prune what is still open
  var overflowed = false;
  var resetUnion: array<i32, ${xf}>;
  var resetTo: array<i32, ${xf}>;
  var resets = 0;
  var at = 0;
  var r = 0u;
  var start = 0;
  var end = 0;
  // whether the range at r is read: its start and end
  var read = false;
  loop {
    if (!read && r < count) {
      start = entry(list + r);
      end = entry(list + r + 1u);
      read = true;
      if (end != 0) { at = max(at, start); }
    }
    let done = r >= count;
    let marker = !done && end == 0;
    // a pruned first already passed by a skip is no more than a range that ends here
    if (marker && start < at) {
      r = r + 2u;
      read = false;
      continue;
    }
    if (!done && !marker && at >= end) {
      r = r + 2u;
      read = false;
      continue;
    }
    let until = select(select(at, start, marker), 1 << 30, done);
    loop {
      if (open == 0 || i32(stack[open - 1].w) > until) { break; }
      open = open - 1;
      let top = stack[open];
      let b = i32(top.x);
      let info = sdfTexel(b + 2);
      if (top.z == 1.0 && distances[other] - info.y * h_ - sdfTexel(b).w > top.y + info.z * h_) { prune(u32(info.x)); }
    }
    if (done) { break; }
    if (marker) {
      distances[i32(sdfTexel(start).y)] = ${hi.float(ku)};
      at = past(start);
      r = r + 2u;
      read = false;
      continue;
    }
    let h = sdfTexel(at);
    let op = i32(h.x);
    if (op == ${to}) {
      at = at + ${Qn};
      continue;
    }
    if (op == ${Fa} || op == ${co}) {
      let sphere = sdfTexel(at + 1);
      let info = sdfTexel(at + 2);
      let soFar = select(1.0, -1.0, op == ${co}) * distances[i32(h.y)];
      if (length(p - sphere.xyz) - sphere.w - h_ - h.w > soFar + info.z * h_) {
        prune(u32(info.x));
        at = past(at);
      } else {
        if (open < ${Np}) {
          let next = i32(sdfTexel(at + ${Qn}).x);
          stack[open] = vec4f(f32(at), soFar, select(1.0, 0.0, next == ${Fa} || next == ${co}), f32(past(at)));
          open = open + 1;
        } else {
          overflowed = true;
        }
        at = at + ${Qn};
      }
      continue;
    }
    if (op < 0) { r = count; continue; }
    let size = 1 + sdfLength(op);
    let isCombine = ${J_(e)};
    if (isCombine && open > 0 && !overflowed) {
      let child = openAt(open - 1);
      let info = sdfTexel(child + 2);
      let group = i32(info.w);
      if (group >= 0 && i32(stack[open - 1].w) == at + size &&
          distances[i32(sdfTexel(child).y)] - info.z * h_ - sdfTexel(child).w > distances[i32(h.z)] + info.y * h_) {
        let to = i32(info.x);
        var lowest = group;
        var slot = -1;
        for (var k = 0; k < resets; k = k + 1) {
          if (resetUnion[k] == group) { lowest = max(resetTo[k], group); slot = k; }
        }
        for (var i = lowest; i < to; i = i + 1) { prune(u32(i)); }
        for (var o = 0; o < open; o = o + 1) { keep(boundIndex(openAt(o))); }
        if (slot < 0 && resets < ${xf}) { slot = resets; resets = resets + 1; }
        if (slot >= 0) { resetUnion[slot] = group; resetTo[slot] = to; }
      }
    }
    if (isCombine) { other = i32(h.z); }
${o("at").map(s=>`    ${s}`).join(`
`)}
    at = at + size;
  }
  return distances[0];
}

// the list being written: its entries so far, where it is written from and whether, and the end of its last range
var<private> listed: u32;
var<private> listFirst: u32;
var<private> writing: bool;
var<private> lastEnd: i32;
fn put(at: u32, value: i32) {
  if (writing) { cells[4u * params.poolTexel + listFirst + at] = u32(value); }
}
// a range of texels, joined to the last when it starts where that ends
fn putRange(start: i32, end: i32) {
  if (start >= end) { return; }
  if (lastEnd == start) {
    put(listed - 1u, end);
  } else {
    put(listed, start);
    put(listed + 1u, end);
    listed = listed + 2u;
  }
  lastEnd = end;
}
fn putFirst(at: i32) {
  put(listed, at);
  put(listed + 1u, 0);
  listed = listed + 2u;
  lastEnd = -1;
}

// the parent's list less what the mask prunes: how many entries, written from first when write is set
fn walk(list: u32, count: u32, write: bool, first: u32) -> u32 {
  listed = 0u;
  listFirst = first;
  writing = write;
  lastEnd = -1;
  var at = 0;
  var r = 0u;
  var kept = 0;
  var end = 0;
  var inRange = false;
  loop {
    if (!inRange) {
      if (r >= count) { break; }
      let start = entry(list + r);
      end = entry(list + r + 1u);
      r = r + 2u;
      if (end == 0) {
        if (start >= at) {
          putFirst(start);
          at = past(start);
        }
      } else {
        at = max(at, start);
        kept = at;
        inRange = true;
      }
    } else if (at >= end) {
      putRange(kept, end);
      inRange = false;
    } else {
      let op = i32(sdfTexel(at).x);
      if (!${a("op")}) {
        at = at + 1 + sdfLength(op);
      } else if (!masked(boundIndex(at))) {
        at = at + ${Qn};
      } else {
        putRange(kept, at);
        if (op == ${to}) { putFirst(at); }
        at = past(at);
        kept = at;
      }
    }
  }
  return listed;
}

fn record(i: u32, distance: f32, list: u32, count: u32, kids: u32) {
  let at = 4u * (${Ko}u + i);
  cells[at] = bitcast<u32>(distance);
  cells[at + 1u] = list;
  cells[at + 2u] = count;
  cells[at + 3u] = kids;
}

@compute @workgroup_size(64) fn level(@builtin(global_invocation_id) id: vec3u) {
  let s = params.split;
  let total = atomicLoad(&counters[2u + params.level]) * s * s * s;
  for (var t = id.x; t < total; t = t + ${m0}u) {
    let parent = parents[t / (s * s * s)];
    let c = t % (s * s * s);
    let side = parent.side / f32(s);
    let low = parent.low + vec3f(f32(c % s), f32((c / s) % s), f32(c / (s * s))) * side;
    let h_ = side * 0.8660254;
    for (var w = 0; w < ${t}; w = w + 1) { mask[w] = 0u; }
    let distance = centre(parent.list, parent.count, low + side * 0.5, h_);
    let at = parent.children + c;
    if (abs(distance) > 2.0 * params.lipschitz * h_) {
      record(at, distance, 0u, 0u, 0u);
      continue;
    }
    let n = walk(parent.list, parent.count, false, 0u);
    let first = atomicAdd(&counters[1], n);
    if (first + n > params.pool) {
      record(at, distance, parent.list, parent.count, 0u);
      continue;
    }
    walk(parent.list, parent.count, true, first);
    var kids = 0u;
    if (params.level < params.depth) {
      let k = atomicAdd(&counters[0], 64u);
      if (k + 64u <= params.records) {
        kids = ${Ko}u + k;
        children[atomicAdd(&counters[3u + params.level], 1u)] = Parent(first, n, k, 0u, low, side);
      }
    }
    record(at, distance, first, n, kids);
  }
}

// whether a list's ranges hold a texel the edit changed
fn readsChanged(list: u32, count: u32) -> bool {
  for (var r = 0u; r < count; r = r + 2u) {
    let start = entry(list + r);
    let end = entry(list + r + 1u);
    if (end == 0) { continue; }
    var lo = 0u;
    var hi = params.changes;
    while (lo < hi) {
      let m = (lo + hi) / 2u;
      if (changed[m] < start) { lo = m + 1u; } else { hi = m; }
    }
    if (lo < params.changes && changed[lo] < end) { return true; }
  }
  return false;
}

// a level of cells after an edit, in place: a cell whose parent's list is as it was and reads nothing the edit changed
// is as it was, with all below it; any other is run again where its record is, its list kept where it is unchanged
@compute @workgroup_size(64) fn refresh(@builtin(global_invocation_id) id: vec3u) {
  let s = params.split;
  let total = atomicLoad(&counters[2u + params.level]) * s * s * s;
  for (var t = id.x; t < total; t = t + ${m0}u) {
    let parent = parents[t / (s * s * s)];
    if (parent.same == 1u && !readsChanged(parent.list, parent.count)) { continue; }
    let c = t % (s * s * s);
    let side = parent.side / f32(s);
    let low = parent.low + vec3f(f32(c % s), f32((c / s) % s), f32(c / (s * s))) * side;
    let h_ = side * 0.8660254;
    for (var w = 0; w < ${t}; w = w + 1) { mask[w] = 0u; }
    let distance = centre(parent.list, parent.count, low + side * 0.5, h_);
    let at = parent.children + c;
    if (abs(distance) > 2.0 * params.lipschitz * h_) {
      record(at, distance, 0u, 0u, 0u);
      continue;
    }
    let was = 4u * (${Ko}u + at);
    let oldList = cells[was + 1u];
    let oldCount = cells[was + 2u];
    let oldKids = cells[was + 3u];
    let n = walk(parent.list, parent.count, false, 0u);
    let first = atomicAdd(&counters[1], n);
    if (first + n > params.pool) {
      record(at, distance, parent.list, parent.count, 0u);
      continue;
    }
    walk(parent.list, parent.count, true, first);
    var same = n == oldCount;
    for (var i = 0u; same && i < n; i = i + 1u) { same = entry(first + i) == entry(oldList + i); }
    let list = select(first, oldList, same);
    var kids = 0u;
    if (params.level < params.depth) {
      var k = oldKids - ${Ko}u;
      if (oldKids == 0u) { k = atomicAdd(&counters[0], 64u); }
      if (k + 64u <= params.records) {
        kids = ${Ko}u + k;
        children[atomicAdd(&counters[3u + params.level], 1u)] = Parent(list, n, k, select(0u, 1u, same && oldKids != 0u), low, side);
      }
    }
    record(at, distance, list, n, kids);
  }
}
`},J_=e=>[...e].filter(t=>nt[t]?.kind==="combine").map(t=>`op == ${nt[t].code}`).join(" || ")||"false";function Vp(e,{rows:t=4096,n=16,depth:o=2}={}){const a=new Map,s=(S,E)=>{const C=[...S].sort().join()+E;if(!a.has(C)){const y=e.createShaderModule({code:Z_(S,E)}),A=M=>e.createComputePipeline({layout:"auto",compute:{module:y,entryPoint:M}});a.set(C,{module:y,pipeline:A("level"),patching:A("refresh")})}return a.get(C)},r=Xo*t,i=Math.floor((r-Ko)/5/64)*64,l=Ko+i,u=4*(r-l),c=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,d=e.createBuffer({size:16*r,usage:c}),h=e.createBuffer({size:16*4,usage:c}),f=[0,1].map(()=>e.createBuffer({size:(i/64+1)*Fp,usage:c})),p=e.createTexture({size:[Xo,t],format:"rgba32uint",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC});let v=null;const m=Array.from({length:o+1},()=>e.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}));let g=null;const x=S=>{(!v||v.size<S.texels.byteLength)&&(v?.destroy(),v=e.createBuffer({size:S.texels.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),e.queue.writeBuffer(v,0,S.texels)},_=(S,E,C,y,A,M=0)=>{for(let F=0;F<=o;F++){const $=new ArrayBuffer(48);new Float32Array($,0,5).set([...E,S.lipschitz]),new Uint32Array($,20,7).set([F?4:n,F,o,i,u,l,M]),e.queue.writeBuffer(m[F],0,$);const W=A.beginComputePass();W.setPipeline(C);const B=[v,d,h,f[F%2],f[(F+1)%2],m[F],...M?[g]:[]];W.setBindGroup(0,e.createBindGroup({layout:C.getBindGroupLayout(0),entries:B.map((T,V)=>({binding:V,resource:{buffer:T}}))})),W.dispatchWorkgroups(m0/64),W.end()}return A.copyBufferToTexture({buffer:d,bytesPerRow:16*Xo},{texture:y},[Xo,t]),e.queue.submit([A.finish()]),y},k=([S,E,C,y],A)=>{const M=new ArrayBuffer(Fp);return new Uint32Array(M,0,4).set([0,2,0,A]),new Float32Array(M,16,4).set([S-y,E-y,C-y,2*y]),M};function b(S,{region:E=S.bound,into:C=p,encoder:y=e.createCommandEncoder()}={}){return x(S),e.queue.writeBuffer(d,0,Uint32Array.from([...E.map(Sp),n,4,Sp(S.lipschitz),l])),e.queue.writeBuffer(d,16*l,Uint32Array.from([0,S.length])),e.queue.writeBuffer(h,0,Uint32Array.from([n**3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0])),e.queue.writeBuffer(f[0],0,k(E,0)),_(S,E,s(S.ops,Math.max(1,Math.ceil(S.bounds/32))).pipeline,C,y)}function z(S,E,{region:C=S.bound,into:y=p,encoder:A=e.createCommandEncoder()}={}){return E.length?(x(S),(!g||g.size<E.byteLength)&&(g?.destroy(),g=e.createBuffer({size:Math.max(256,2*E.byteLength),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),e.queue.writeBuffer(g,0,E),e.queue.writeBuffer(h,8,Uint32Array.from([1,0,0,0,0,0,0,0,0,0,0,0,0,0])),e.queue.writeBuffer(f[0],0,k(C,1)),_(S,C,s(S.ops,Math.max(1,Math.ceil(S.bounds/32))).patching,y,A,E.length)):y}async function O(){const S=e.createBuffer({size:8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),E=e.createCommandEncoder();E.copyBufferToBuffer(h,0,S,0,8),e.queue.submit([E.finish()]),await S.mapAsync(GPUMapMode.READ);const[C,y]=new Uint32Array(S.getMappedRange());return S.destroy(),Math.max(C/i,y/u)}function D(){for(const S of[d,h,...f,...m,v,g])S?.destroy();p.destroy()}return{build:b,patch:z,needed:O,destroy:D,rows:t,depth:o,texture:p,cells:d,counters:h,compilation:S=>s(S.ops,Math.max(1,Math.ceil(S.bounds/32))).module.getCompilationInfo()}}function ew(e){if(e._asyncPipelines)return e._asyncPipelines;const t=e._cacheRenderPipeline,n=e._device,o=new Map,a=t.getRenderPipeline.bind(t);function s(r,i,l,u){const c=n.createRenderPipeline;let d=null;n.createRenderPipeline=h=>(d=h,null);try{t._setVertexState(r),t._createRenderPipeline(r,t.constructor._GetTopology(i),l)}finally{n.createRenderPipeline=c,t._setVertexState(u)}return d}return t.getRenderPipeline=(r,i,l,u)=>{const c=a(r,i,l,u);for(const[d,h]of o){if(h.beside!==i||!d.isReady())continue;o.delete(d);const f=s(d,r,c?l:1,i);n.createRenderPipelineAsync(f).then(()=>h.done(!0),()=>h.done(!1))}return c},e._asyncPipelines=(r,i)=>new Promise(l=>o.set(r,{beside:i,done:l}))}const v0=`fn trace(origin: vec3f, dir: vec3f, near: f32, far: f32, eps: f32, radius: f32, spread: f32, steps: f32, relax: f32, lipschitz: f32, taps: f32, h: f32, samples: f32, reach: f32, light: vec3f, shadows: f32, every: f32, phase: f32) -> mat4x4f {
  let occluding: f32 = floor((max(samples - phase, 0.0) + max(every, 1.0) - 1.0) / max(every, 1.0));
  var t: f32 = near;
  var omega: f32 = relax;
  var previous: f32 = 0.0;
  var stride: f32 = 0.0;
  var hit: f32 = 0.0;
  var taken: f32 = 0.0;
  var k: f32 = -1.0;
  var at: vec3f = origin;
  var n: vec3f = vec3f(0.0);
  var normal: vec3f = vec3f(0.0);
  var closed: f32 = 0.0;
  var weight: f32 = 1.0;
  var total: f32 = 0.0;
  var lit: f32 = 1.0;
  var along: f32 = 0.02;
  var shortfall: f32 = 0.0;
  for (var i: f32 = 0.0; i < steps + taps + occluding + shadows; i = i + 1.0) {
    let y: f32 = sign(k - 1.5);
    let z: f32 = fract(k * 0.5) * 4.0 - 1.0;
    let corner: vec3f = vec3f(y * z, y, z);
    let j: f32 = (k - taps) * max(every, 1.0) + phase;
    let out_: f32 = reach * (j + 1.0) / max(samples, 1.0);
    let q: vec3f = select(select(select(at + normal * (0.01 - shortfall) + light * along, at + normal * out_, k < taps + occluding), at + corner * h, k < taps), origin + dir * t, k < 0.0);
    let fine: f32 = select(0.0, 1.0, k >= 0.0 && k < taps);
    let d: f32 = sdfAt(q, fine);
    let safe: f32 = d / lipschitz;
    if (k < 0.0) {
      taken = i + 1.0;
      if (d < max(eps, radius + spread * t)) {
        hit = 1.0;
        at = q;
        shortfall = d;
        k = 0.0;
        if (taps < 0.5) {
          break;
        }
      } else {
        let overshot: bool = omega > 1.0 && safe + previous < stride;
        if (overshot) {
          stride = stride - omega * stride;
          omega = 1.0;
        } else {
          stride = safe * omega;
        }
        previous = safe;
        t = t + stride;
        if (t > far || taken >= steps) {
          break;
        }
      }
    } else {
      if (k < taps) {
        n = n + corner * d;
        normal = normalize(n);
      } else {
        if (k < taps + occluding) {
          weight = pow(0.85, j);
          closed = closed + clamp((out_ - (d - shortfall)) / out_, 0.0, 1.0) * weight;
          total = total + weight;
        } else {
          lit = min(lit, 8.0 * d / along);
          along = along + clamp(safe, 0.02, 0.5);
          if (lit < 0.01 || along > far) {
            break;
          }
        }
      }
      k = k + 1.0;
      if (k >= taps + occluding + shadows) {
        break;
      }
    }
  }
  let open: f32 = select(1.0, clamp(1.0 - closed / max(total, 0.000001), 0.0, 1.0), total > 0.0);
  return mat4x4f(t, hit, taken, open, normal.x, normal.y, normal.z, clamp(lit, 0.0, 1.0), shortfall, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
}
fn clipped(origin: vec3f, dir: vec3f, bound: vec4f, far: f32) -> vec2f {
  let oc: vec3f = origin - bound.xyz;
  let b: f32 = dot(oc, dir);
  let h: f32 = b * b - dot(oc, oc) + bound.w * bound.w;
  if (h < 0.0) {
    return vec2f(1.0, 0.0);
  }
  let s: f32 = sqrt(h);
  return vec2f(max(-b - s, 0.0), min(-b + s, far));
}
fn lit(colour: vec3f, n: vec3f, dir: vec3f, light: vec3f, open: f32) -> vec3f {
  let sky: vec3f = mix(vec3f(0.1, 0.1, 0.4), vec3f(0.4, 0.4, 0.8), vec3f(clamp(dir.y, 0.0, 1.0)));
  return (colour * clamp(dot(n, light), 0.3, 1.0) + sky * 0.2) * open;
}`,Lp=`mat4 trace(vec3 origin, vec3 dir, float near, float far, float eps, float radius, float spread, float steps, float relax, float lipschitz, float taps, float h, float samples, float reach, vec3 light, float shadows, float every, float phase) {
  float occluding = floor((max(samples - phase, 0.0) + max(every, 1.0) - 1.0) / max(every, 1.0));
  float t = near;
  float omega = relax;
  float previous = 0.0;
  float stride = 0.0;
  float hit = 0.0;
  float taken = 0.0;
  float k = -1.0;
  vec3 at = origin;
  vec3 n = vec3(0.0);
  vec3 normal = vec3(0.0);
  float closed = 0.0;
  float weight = 1.0;
  float total = 0.0;
  float lit = 1.0;
  float along = 0.02;
  float shortfall = 0.0;
  for (float i = 0.0; i < steps + taps + occluding + shadows; i = i + 1.0) {
    float y = sign(k - 1.5);
    float z = fract(k * 0.5) * 4.0 - 1.0;
    vec3 corner = vec3(y * z, y, z);
    float j = (k - taps) * max(every, 1.0) + phase;
    float out_ = reach * (j + 1.0) / max(samples, 1.0);
    vec3 q = (k < 0.0 ? origin + dir * t : (k < taps ? at + corner * h : (k < taps + occluding ? at + normal * out_ : at + normal * (0.01 - shortfall) + light * along)));
    float fine = (k >= 0.0 && k < taps ? 1.0 : 0.0);
    float d = sdfAt(q, fine);
    float safe = d / lipschitz;
    if (k < 0.0) {
      taken = i + 1.0;
      if (d < max(eps, radius + spread * t)) {
        hit = 1.0;
        at = q;
        shortfall = d;
        k = 0.0;
        if (taps < 0.5) {
          break;
        }
      } else {
        bool overshot = omega > 1.0 && safe + previous < stride;
        if (overshot) {
          stride = stride - omega * stride;
          omega = 1.0;
        } else {
          stride = safe * omega;
        }
        previous = safe;
        t = t + stride;
        if (t > far || taken >= steps) {
          break;
        }
      }
    } else {
      if (k < taps) {
        n = n + corner * d;
        normal = normalize(n);
      } else {
        if (k < taps + occluding) {
          weight = pow(0.85, j);
          closed = closed + clamp((out_ - (d - shortfall)) / out_, 0.0, 1.0) * weight;
          total = total + weight;
        } else {
          lit = min(lit, 8.0 * d / along);
          along = along + clamp(safe, 0.02, 0.5);
          if (lit < 0.01 || along > far) {
            break;
          }
        }
      }
      k = k + 1.0;
      if (k >= taps + occluding + shadows) {
        break;
      }
    }
  }
  float open = (total > 0.0 ? clamp(1.0 - closed / max(total, 0.000001), 0.0, 1.0) : 1.0);
  return mat4(t, hit, taken, open, normal.x, normal.y, normal.z, clamp(lit, 0.0, 1.0), shortfall, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
}
vec2 clipped(vec3 origin, vec3 dir, vec4 bound, float far) {
  vec3 oc = origin - bound.xyz;
  float b = dot(oc, dir);
  float h = b * b - dot(oc, oc) + bound.w * bound.w;
  if (h < 0.0) {
    return vec2(1.0, 0.0);
  }
  float s = sqrt(h);
  return vec2(max(-b - s, 0.0), min(-b + s, far));
}
vec3 lit(vec3 colour, vec3 n, vec3 dir, vec3 light, float open) {
  vec3 sky = mix(vec3(0.1, 0.1, 0.4), vec3(0.4, 0.4, 0.8), vec3(clamp(dir.y, 0.0, 1.0)));
  return (colour * clamp(dot(n, light), 0.3, 1.0) + sky * 0.2) * open;
}`,mg=["skyKind","zenith","horizon","ground","sunDirection","sunColour","sunDisc"],vg=["skyKind","zenith","horizon","ground","sunDirection","sunColour","ambient","fogColour","fogDensity"],g0=new Set(["camPosition","camForward","camRight","camUp","light","zenith","horizon","ground","sunDirection","sunColour","fogColour"]),tw={solid:0,wireframe:1,rendered:2},nw={skyKind:0,zenith:[.2,.2,.2],horizon:[.2,.2,.2],ground:[.2,.2,.2],sunDirection:[.4,.8,.45],sunColour:[1,1,1],sunDisc:1,ambient:.3,fogColour:[.5,.5,.5],fogDensity:0},ow=[57/255,57/255,57/255],hc={wgsl:`fn skyLight(d: vec3f) -> vec3f {
  if (uniforms.skyKind < 0.5) { return uniforms.horizon; }
  let up = clamp(d.y, -1.0, 1.0);
  var c = select(mix(uniforms.horizon, uniforms.ground, smoothstep(0.0, 1.0, min(1.0, -up * 4.0))), mix(uniforms.horizon, uniforms.zenith, select(smoothstep(0.0, 1.0, up), sqrt(max(up, 0.0)), uniforms.skyKind > 1.5)), up >= 0.0);
  if (uniforms.skyKind > 1.5 && up >= 0.0) { c = c + uniforms.sunColour * 0.25 * pow(max(dot(d, uniforms.sunDirection), 0.0), 8.0); }
  return c;
}`,glsl:`vec3 skyLight(vec3 d) {
  if (skyKind < 0.5) return horizon;
  float up = clamp(d.y, -1.0, 1.0);
  vec3 c = up >= 0.0 ? mix(horizon, zenith, skyKind > 1.5 ? sqrt(max(up, 0.0)) : smoothstep(0.0, 1.0, up)) : mix(horizon, ground, smoothstep(0.0, 1.0, min(1.0, -up * 4.0)));
  if (skyKind > 1.5 && up >= 0.0) c += sunColour * 0.25 * pow(max(dot(d, sunDirection), 0.0), 8.0);
  return c;
}`},aw=.18,sw=32,y0=32,gg=1,rw=new Set([0,gg,2]),b0=["camInverse","camPosition","camForward","camRight","camUp","ortho","orthoHalf","near","far","eps","pixel","steps","relax","lipschitz","aoSamples","aoEvery","aoPhase","light","bound","slice","jitter","refine","warm","volume","volumeBox","region","baseRegion","shading","shadows","rim","pbr","thick","rays","raySizes","raySteps","meshShadow",...vg],iw=(e,t)=>!!e?.bound&&e.structure===t.structure&&e.lipschitz===t.lipschitz&&t.bound?.every((n,o)=>n===e.bound[o]);function lw(e,t){const n=[];for(let o=0;o<t.length;o++)for(let a=4*o;a<4*o+4;a++)if(e.texels[a]!==t.texels[a]){n.push(o);break}return Int32Array.from(n)}const cw=1e4,Gp=5e3,Up=(e,t)=>e.includes("sdfFloor")?`  sdfFloor = ${t};`:"",_f=2048,Br="1.0, 0.667, 0.251",Nr="0.945, 0.345, 0.0",ln=256,uw={},jp={wgsl:`const FEEDBACK_LEAST = 0.08;
const FEEDBACK_MOST = 0.6;
fn unpackColour(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn premultiplied(m: vec4f) -> vec4f {
  let a = select(0.0, m.y, m.z > 0.5);
  return vec4f(unpackColour(m.x) * a, a);
}
fn tent(x: f32) -> f32 {
  return max(0.0, 1.0 - abs(x));
}`,glsl:`const float FEEDBACK_LEAST = 0.08;
const float FEEDBACK_MOST = 0.6;
vec3 unpackColour(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec4 premultiplied(vec4 m) {
  float a = m.z > 0.5 ? m.y : 0.0;
  return vec4(unpackColour(m.x) * a, a);
}
float tent(float x) {
  return max(0.0, 1.0 - abs(x));
}`},dw=["region","view","jitter","eyeInverse","eye","eyeForward","previous","fresh"],fw=["blank","selectionShown","overlay","overlayMetric","gapBelow","gapAbove","hiddenOn","selected","hovered","outline","debugScale","region","accumRegion","view","edges","eyeInverse","eye","eyeForward","gridAxis","gridBehind","grid","shading","background","wire",...mg],x0=["sdfProgram","sdfCells","sdfBase","sdfVolume"],hw=[...x0,"sdfHit","sdfHitSurface","meshDepth"],pw=[0,0,0,5],iu={steps:"m.z",nodes:"sdfNodes"},mw=300,vw=3,Zt=256,Da=16,wf=Zt/Da,gw=e=>({width:Da*Zt/(e?1:4),height:Zt/Da*Zt}),yw=[0,0,1,0],fa={width:48,height:48},bw=.002,dl=[{label:"as made"},{label:"scalars",scalars:!0},{label:"no bound skips",skips:!1},{label:"no cells",cells:!1},{label:"plain",scalars:!0,skips:!1,cells:!1}];function Wp(e,t){let n=0;for(let o=0;o<e.length;o+=4)(e[o+2]!==t[o+2]||e[o+2]>.5&&(xw(e[o],t[o])>12||Math.abs(e[o+3]-t[o+3])>.01*Math.abs(e[o+3])+.001))&&n++;return n}function pc(e,t){let n=1,o=0;for(;e>0;e=Math.floor(e/t))n/=t,o+=n*(e%t);return o}const xw=(e,t)=>Math.max(Math.abs(e%256-t%256),Math.abs(Math.floor(e/256)%256-Math.floor(t/256)%256),Math.abs(Math.floor(e/65536)-Math.floor(t/65536))),_w={wgsl:{target:hi,library:Bl,raymarch:v0,march:(e,t,n=!1)=>`varying vUV: vec2f;
${[...new Set(b0)].map(o=>`uniform ${o}: ${g0.has(o)?"vec3f":{camInverse:"mat4x4f",rays:"mat4x4f",raySizes:"vec4f",orthoHalf:"vec2f",bound:"vec4f",volumeBox:"vec4f",slice:"vec4f",jitter:"vec2f",region:"vec2f",baseRegion:"vec2f"}[o]??"f32"};`).join(`
`)}
var sdfProgram: texture_2d<f32>;
var sdfCells: texture_2d<u32>;
var sdfBase: texture_2d<f32>;
var sdfVolume: texture_3d<f32>;
var sdfVolumeSampler: sampler;
// the view depth of Babylon's meshes, for the SDF's shadows on them (meshShadow)
var meshDepth: texture_2d<f32>;
${e.replace(/\bsdfDistance\b/g,"sdfExact")}
// the pixel's ray from origin and its cone (radius, spread): a far cell answers its bound only beyond the hit tolerance
var<private> sdfRay: vec3f;
var<private> sdfCone: vec2f;
// the scene's distance: within the volume (volume > 0.5), unless asked fine, its voxels' trilinear blend, else the
// program's own
fn sdfAt(p: vec3f, fine: f32) -> f32 {
${Up(e,"max(uniforms.eps, sdfCone.x + sdfCone.y * length(p - sdfRay))")}
  let g = (p - uniforms.volumeBox.xyz) / uniforms.volumeBox.w;
  let n = f32(${Zt} - 1);
  if (fine > 0.5 || uniforms.volume < 0.5 || any(g < vec3f(0.0)) || any(g > vec3f(n))) { return sdfExact(p); }
  // the texture filters between voxel centres: one fetch
  return textureSampleLevel(sdfVolume, sdfVolumeSampler, (g + 0.5) / f32(${Zt}), 0.0).r;
}
fn sdfDistance(p: vec3f) -> f32 { return sdfAt(p, 1.0); }
${n?`// a bake's texel, at a fragment's position in the target: the program's distance at its voxel, the slices tiled
// VOLUME_TILES a row (copied into the volume)
fn baked(at: vec2f) -> vec4f {
  let px = vec2i(floor(at));
  let z = px.x / ${Zt} + (px.y / ${Zt}) * ${Da};
  return vec4f(sdfExact(uniforms.volumeBox.xyz + vec3f(f32(px.x % ${Zt}), f32(px.y % ${Zt}), f32(z)) * uniforms.volumeBox.w), 0.0, 0.0, 0.0);
}`:""}
${v0}
// where a ray enters a bound's sphere, behind its origin too
fn entering(origin: vec3f, dir: vec3f, bound: vec4f) -> f32 {
  let oc = origin - bound.xyz;
  let b = dot(oc, dir);
  return -b - sqrt(max(b * b - dot(oc, oc) + bound.w * bound.w, 0.0));
}
// a pixel's cone along dir: [radius at the origin, growth per unit]. pixel is a pixel's width in ortho, else its
// angle at the view's centre, which narrows by cos² off axis
fn pixelCone(dir: vec3f) -> vec2f {
  let c = dot(dir, uniforms.camForward);
  return select(vec2f(0.0, 0.5 * uniforms.pixel * c * c), vec2f(0.5 * uniforms.pixel, 0.0), uniforms.ortho > 0.5);
}
${hc.wgsl}
${xl.wgsl}
// a surface of colour seen along dir, t away, open to the sky by open, lit as the shading mode says: Solid by a studio
// light from the view's upper left, Rendered by the World (in linear light, under the sun's soft shadow), Wireframe as
// its normal. normal: [n, the share of the sun reaching it]
fn shade(colour: vec3f, normal: vec4f, dir: vec3f, open: f32, t: f32) -> vec3f {
  let n = normal.xyz;
  if (uniforms.shading > 1.5) {
    let lit = pow(max(colour, vec3f(0.0)), vec3f(2.2)) * (uniforms.sunColour * max(dot(n, uniforms.sunDirection), 0.0) * normal.w + uniforms.ambient * skyLight(n) * open);
    return filmic(mix(uniforms.fogColour, lit, exp(-uniforms.fogDensity * t)));
  }
  if (uniforms.shading > 0.5) { return n * 0.5 + 0.5; }
  let key = normalize(uniforms.camUp * 0.6 - uniforms.camRight * 0.5 - uniforms.camForward * 0.6);
  let shine = pow(max(dot(reflect(dir, n), key), 0.0), 24.0);
  // a rim along the silhouette, so a dark colour still shows its shape
  let edge = pow(1.0 - max(dot(n, -dir), 0.0), 3.0);
  return colour * (0.35 + 0.65 * max(dot(n, key), 0.0)) * mix(0.55, 1.0, open) + 0.12 * shine + uniforms.rim * edge;
}
fn packColour(c: vec3f) -> f32 {
  let b = floor(clamp(c, vec3f(0.0), vec3f(1.0)) * 255.0 + 0.5);
  return b.r + b.g * 256.0 + b.b * 65536.0;
}
// a unit normal in 24 bits: its octahedral projection, 12 bits an axis
fn packNormal(n: vec3f) -> f32 {
  var e = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
  if (n.z < 0.0) { e = (1.0 - abs(e.yx)) * select(vec2f(-1.0), vec2f(1.0), e >= vec2f(0.0)); }
  let q = floor((e * 0.5 + 0.5) * 4095.0 + 0.5);
  return q.x + q.y * 4096.0;
}
// the march's four targets: its picture [colour, opacity, id, view depth], the surface for Babylon's materials
// (src/sdf/babylon/pbr.js) [normal, metallic | roughness | openness, slot | axis, 0], the share of each shadowed light
// that reaches it and [thickness in mm, 0, 0, 0] (WebGL 2 draws the last two by a light pass of their own)
// what the surface's materials ask of the SDF beyond the hit, in one loop of one distance a turn (each call site
// inlines the program): first, for the slots (thick, a bitmask) whose materials let light through, how far the SDF runs
// inside along -n, its thickness; then the soft shadows (Quilez's, as the trace's) of up to four lights. rays holds a
// column per light, [toward it, 1] or [its position, 2] (0: none), raySizes its penumbra, the tangent of its angular
// radius or its radius. Returns the lights' shares, the thickness in mm into thickness
fn secondary(at: vec3f, n: vec3f, slotAxis: f32, thickness: ptr<function, f32>) -> vec4f {
  let slot = slotAxis - 64.0 * floor(slotAxis / 64.0);
  var shares = vec4f(1.0);
  *thickness = 0.0;
  // the thickness: onto the surface, which the march stops short of by a varying way; then in along -n, each step at
  // least a tenth of the way so far, since a face beside the path holds a sphere trace back; then the step that came
  // out halved back to the surface
  var k = select(0, -1, floor(uniforms.thick / exp2(slot)) % 2.0 > 0.5);
  var p = at;
  var projected = false;
  var inside = 0.0;
  var outside = -1.0;
  var halved = 0;
  let o = at + n * 0.02;
  var t = 0.02;
  var taken = 0.0;
  var least = 1.0;
  for (var i = 0; i < 48 + 4 * ${y0}; i++) {
    if (k > 3) { break; }
    var q = p;
    var toward = n;
    var reach = 0.0;
    var size = 0.0;
    let along = select(0.5 * (inside + outside), t, outside < 0.0);
    if (k < 0) {
      q = p - n * select(0.0, along, projected);
    } else {
      let ray = uniforms.rays[k];
      if (ray.w < 0.5) { k++; continue; }
      let point = ray.w > 1.5;
      toward = normalize(select(ray.xyz, ray.xyz - o, point));
      reach = clipped(o, toward, uniforms.bound, select(1e30, distance(ray.xyz, o), point)).y;
      let sized = dot(uniforms.raySizes, vec4f(vec4i(k) == vec4i(0, 1, 2, 3)));
      size = select(sized, sized / max(distance(ray.xyz, o), 1e-3), point);
      q = o + toward * t;
    }
    // a shadow ray clear of the surface reads the volume, if any: its blend near a surface would shadow it
    let d = sdfAt(q, select(0.0, 1.0, k < 0 || t < 2.0 * uniforms.volumeBox.w));
    if (k < 0) {
      if (!projected) { p = at - n * d; projected = true; t = 0.002; continue; }
      var done = false;
      if (outside < 0.0) {
        if (d > 0.0) { outside = t; } else if (t > 60.0) { done = true; } else { inside = t; t += max(-d, 0.1 * t + 0.002); }
      } else {
        if (d > 0.0) { outside = along; } else { inside = along; }
        halved++;
        done = halved >= 6;
      }
      if (done || i >= 47) {
        *thickness = min(floor(select(0.5 * (inside + outside), t, outside < 0.0) * 1000.0 + 0.5), 16777215.0);
        k = 0;
        t = 0.02;
      }
    } else {
      least = min(least, d / (max(size, 1e-3) * t));
      t += clamp(d, 0.02, 0.5);
      taken += 1.0;
      if (least < 0.01 || t > reach || taken >= uniforms.raySteps) {
        // (a one-hot select, not shares[k]: Direct3D's compiler is slow over indexed writes)
        shares = select(shares, vec4f(clamp(least, 0.0, 1.0)), vec4i(k) == vec4i(0, 1, 2, 3));
        k++;
        t = 0.02;
        taken = 0.0;
        least = 1.0;
      }
    }
  }
  return shares;
}
fn sdfLit(a: vec4f, b: vec4f, shares: vec4f, thickness: f32) -> FragmentOutputs {
  fragmentOutputs.fragData0 = a;
  fragmentOutputs.fragData1 = b;
  fragmentOutputs.fragData2 = shares;
  fragmentOutputs.fragData3 = vec4f(thickness, 0.0, 0.0, 0.0);
  return fragmentOutputs;
}
fn sdfOut(a: vec4f, b: vec4f) -> FragmentOutputs {
  return sdfLit(a, b, vec4f(1.0), 0.0);
}
// whether a pixel of the unjittered picture lies by an edge: a neighbour shows another shape or another depth
fn nearEdge(px: vec2i) -> bool {
  let size = vec2i(uniforms.baseRegion);
  let c = textureLoad(sdfBase, px, 0);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let n = textureLoad(sdfBase, clamp(px + vec2i(x, y), vec2i(0), size - 1), 0);
      if (n.z != c.z || abs(n.w - c.w) > 0.02 * min(n.w, c.w)) { return true; }
    }
  }
  return false;
}
// the nearest view depth the unjittered picture hit around a pixel: a ray by an edge meets nothing nearer than its
// neighbours unless a neighbour saw it, so its march may start just short of it
fn nearestAround(px: vec2i) -> f32 {
  let size = vec2i(uniforms.baseRegion);
  var nearest = 3.0e38;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let n = textureLoad(sdfBase, clamp(px + vec2i(x, y), vec2i(0), size - 1), 0);
      if (n.y > 0.5) { nearest = min(nearest, n.w); }
    }
  }
  return nearest;
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
${n?`  return sdfOut(baked(input.position.xy), vec4f(0.0));
`:""}  if (uniforms.refine > 0.5 && !nearEdge(vec2i(input.vUV * uniforms.baseRegion))) {
    return sdfOut(vec4f(0.0, -1.0, 0.0, 0.0), vec4f(0.0));
  }
  let ns = input.vUV * 2.0 - 1.0 + uniforms.jitter;
  var origin = uniforms.camPosition;
  var dir = uniforms.camForward;
  if (uniforms.ortho > 0.5) {
    origin = origin + uniforms.camRight * (ns.x * uniforms.orthoHalf.x) + uniforms.camUp * (ns.y * uniforms.orthoHalf.y);
  } else {
    let a = uniforms.camInverse * vec4f(ns, -1.0, 1.0);
    let b = uniforms.camInverse * vec4f(ns, 1.0, 1.0);
    dir = normalize(b.xyz / b.w - a.xyz / a.w);
  }
${t==="slice"?`  // the distance where the ray meets the slice's plane
  let n = uniforms.slice.xyz;
  let t = (uniforms.slice.w - dot(origin, n)) / dot(dir, n);
  if (t > 0.0 && t < uniforms.far) {
    return sdfOut(vec4f(sdfDistance(origin + dir * t), 1.0, 1.0, t * dot(dir, uniforms.camForward)), vec4f(0.0));
  }
  return sdfOut(vec4f(0.0, 0.0, 0.0, 3.0e38), vec4f(0.0));
}`:`  // the SDF's shadows on Babylon's meshes (meshShadow): no trace, the lights' shares at the mesh in view
  var meshAt = -1.0;
  if (uniforms.meshShadow > 0.5) {
    let z = textureLoad(meshDepth, vec2i(input.vUV * vec2f(textureDimensions(meshDepth))), 0).r;
    if (z <= 0.0 || z >= uniforms.far) { return sdfOut(vec4f(0.0), vec4f(0.0)); }
    meshAt = (z - dot(origin - uniforms.camPosition, uniforms.camForward)) / dot(dir, uniforms.camForward);
  }
  var span = clipped(origin, dir, uniforms.bound, uniforms.far);
  // an orthographic view's rays run from its near plane, before the eye as Blender's: depths are the eye's
  if (uniforms.ortho > 0.5 && span.x < span.y) { span.x = max(entering(origin, dir, uniforms.bound), uniforms.near); }
  if (uniforms.refine > 0.5 && uniforms.warm > 0.5) {
    let nearest = nearestAround(vec2i(input.vUV * uniforms.baseRegion));
    span.x = max(span.x, (nearest - 0.05 * abs(nearest)) / dot(dir, uniforms.camForward));
  }
  let cone = pixelCone(dir);
  sdfRay = origin;
  sdfCone = cone;
  var r = mat4x4f();
  if (span.x < span.y && meshAt < 0.0) { r = trace(origin, dir, span.x, span.y, uniforms.eps, cone.x, cone.y, uniforms.steps, uniforms.relax, uniforms.lipschitz, ${t?"0.0":"4.0"}, 0.001, ${t?"0.0":"uniforms.aoSamples"}, 0.1, uniforms.sunDirection, ${t?"0.0":"uniforms.shadows"}, uniforms.aoEvery, uniforms.aoPhase); }
  let m = r[0];
${t?`  return sdfOut(vec4f(${iu[t]}, 1.0, 1.0, 0.0), vec4f(0.0));
}`:`  let mesh = meshAt >= 0.0;
  if (m.y < 0.5 && !mesh) {
    return sdfOut(vec4f(0.0, 0.0, 0.0, 3.0e38), vec4f(0.0));
  }
  var s: SdfSurface;
  if (!mesh) { s = sdfSurface(origin + dir * m.x); }
  // Babylon's materials light the surface (pbr): the picture keeps its own colour, unlit
  let colour = select(shade(s.colour.rgb, r[1], dir, m.w, m.x), s.colour.rgb, uniforms.pbr > 0.5);
  var thickness = 0.0;
  var shares = vec4f(1.0);
  // one call: each call site inlines the program (a mesh's rays leave toward the eye, slot 63 thin); an edge's or a
  // refining sample's pixel keeps the march's (src/sdf/babylon/pbr.js)
  if (uniforms.pbr > 0.5 && uniforms.refine < 0.5) { shares = secondary(origin + dir * select(m.x, meshAt, mesh), select(r[1].xyz, -dir, mesh), select(s.props.w, 63.0, mesh), &thickness); }
  if (mesh) { return sdfLit(vec4f(0.0, 1.0, 0.0, meshAt), vec4f(0.0), shares, 0.0); }
  return sdfLit(vec4f(packColour(colour), s.colour.a, s.id, (m.x + r[2].x) * dot(dir, uniforms.camForward)), vec4f(packNormal(r[1].xyz), packColour(vec3f(s.props.y, s.props.z, m.w)), s.props.w, 0.0), shares, thickness);
}`}`}`,accumulate:`varying vUV: vec2f;
uniform weight: f32;
uniform region: vec2f;
var sdfBase: texture_2d<f32>;
var sdfSample: texture_2d<f32>;
var sdfPrevious: texture_2d<f32>;
fn unpackColour(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn premultiplied(m: vec4f) -> vec4f {
  let a = select(0.0, m.y, m.z > 0.5);
  return vec4f(unpackColour(m.x) * a, a);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let px = vec2i(input.vUV * uniforms.region);
  var out: FragmentOutputs;
  out.color = premultiplied(textureLoad(sdfBase, px, 0));
  if (uniforms.weight < 1.0) {
    let s = textureLoad(sdfSample, px, 0);
    let previous = textureLoad(sdfPrevious, px, 0);
    // a sample stays within what the unjittered pixel and its neighbours show, as temporal antialiasing clamps
    var low = vec4f(1e30);
    var high = vec4f(-1e30);
    for (var y = -1; y <= 1; y++) {
      for (var x = -1; x <= 1; x++) {
        let n = premultiplied(textureLoad(sdfBase, clamp(px + vec2i(x, y), vec2i(0), vec2i(uniforms.region) - 1), 0));
        low = min(low, n);
        high = max(high, n);
      }
    }
    out.color = select(mix(previous, clamp(premultiplied(s), low, high), uniforms.weight), previous, s.y < 0.0);
  }
  return out;
}`,resolve:`varying vUV: vec2f;
uniform region: vec2f;
uniform view: vec2f;
uniform jitter: vec2f;
uniform eyeInverse: mat4x4f;
uniform eye: vec3f;
uniform eyeForward: vec3f;
uniform previous: mat4x4f;
uniform fresh: f32;
var sdfMarch: texture_2d<f32>;
var sdfHistory: texture_2d<f32>;
${jp.wgsl}
fn marchTexel(k: vec2i) -> vec4f {
  return textureLoad(sdfMarch, clamp(k, vec2i(0), vec2i(uniforms.region) - 1), 0);
}
fn historyTexel(k: vec2i) -> vec4f {
  return textureLoad(sdfHistory, clamp(k, vec2i(0), vec2i(uniforms.view) - 1), 0);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  // where this view pixel lies among the march's jittered samples, in march pixels
  let at = input.vUV * uniforms.region - 0.5 - uniforms.jitter * uniforms.region * 0.5;
  let base = vec2i(floor(at));
  let t = fract(at);
  var current = vec4f(0.0);
  var low = vec4f(1e30);
  var high = vec4f(-1e30);
  var nearest = 3e38;
  for (var y = -1; y <= 2; y++) {
    for (var x = -1; x <= 2; x++) {
      let m = marchTexel(base + vec2i(x, y));
      let c = premultiplied(m);
      let w = tent(f32(x) - t.x) * tent(f32(y) - t.y);
      current += c * w;
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
        low = min(low, c);
        high = max(high, c);
        if (m.z > 0.5) { nearest = min(nearest, m.w); }
      }
    }
  }
  var out: FragmentOutputs;
  // how near the nearest sample lies to this pixel's centre, in view pixels: a sample on it counts in full
  let off = (t - round(t)) * uniforms.view / uniforms.region;
  let near = exp(-dot(off, off));
  let ns = input.vUV * 2.0 - 1.0;
  let a = uniforms.eyeInverse * vec4f(ns, -1.0, 1.0);
  let b = uniforms.eyeInverse * vec4f(ns, 1.0, 1.0);
  let origin = a.xyz / a.w;
  let dir = normalize(b.xyz / b.w - origin);
  // the point this pixel shows, nearest of its samples' hits, or far along its ray where none hit
  let depth = select(1e4, nearest, nearest < 1e30);
  let point = origin + dir * (depth / max(dot(dir, uniforms.eyeForward), 1e-4));
  let then = uniforms.previous * vec4f(point, 1.0);
  let uv = then.xy / then.w * 0.5 + 0.5;
  if (uniforms.fresh > 0.5 || then.w <= 0.0 || any(uv < vec2f(0.0)) || any(uv > vec2f(1.0))) {
    out.color = current;
    return out;
  }
  let h = uv * uniforms.view - 0.5;
  let hb = vec2i(floor(h));
  let ht = fract(h);
  let history = mix(mix(historyTexel(hb), historyTexel(hb + vec2i(1, 0)), ht.x), mix(historyTexel(hb + vec2i(0, 1)), historyTexel(hb + vec2i(1, 1)), ht.x), ht.y);
  out.color = mix(clamp(history, low, high), current, mix(FEEDBACK_LEAST, FEEDBACK_MOST, near));
  return out;
}`,compose:`varying vUV: vec2f;
uniform region: vec2f;
uniform accumRegion: vec2f;
uniform selected: f32;
uniform hovered: f32;
uniform outline: f32;
uniform selectionShown: f32;
uniform overlay: vec4f;
uniform overlayMetric: f32;
uniform gapBelow: vec3f;
uniform gapAbove: vec3f;
uniform view: vec2f;
uniform edges: f32;
uniform blank: f32;
uniform eyeInverse: mat4x4f;
uniform eye: vec3f;
uniform eyeForward: vec3f;
uniform gridAxis: f32;
uniform gridBehind: f32;
uniform hiddenOn: f32;
uniform grid: f32;
uniform shading: f32;
uniform background: vec3f;
uniform wire: vec4f;
uniform skyKind: f32;
uniform zenith: vec3f;
uniform horizon: vec3f;
uniform ground: vec3f;
uniform sunDirection: vec3f;
uniform sunColour: vec3f;
uniform sunDisc: f32;
#ifdef SDF_DEBUG
uniform debugScale: f32;
#endif
var textureSamplerSampler: sampler;
var textureSampler: texture_2d<f32>;
#ifndef SDF_OVER
var sceneDepthSampler: sampler;
var sceneDepth: texture_2d<f32>;
#endif
var sdfMarch: texture_2d<f32>;
var sdfAccum: texture_2d<f32>;
var sdfEdges: texture_2d<f32>;
var sdfSelection: texture_2d<f32>;
var sdfHidden: texture_2d<f32>;
var sdfFrames: texture_2d<f32>;
fn unpackColour(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn premultiplied(m: vec4f) -> vec4f {
  let a = select(0.0, m.y, m.z > 0.5);
  return vec4f(unpackColour(m.x) * a, a);
}
${hc.wgsl}
${xl.wgsl}
fn skyColour(d: vec3f) -> vec3f {
  if (uniforms.skyKind < 0.5) { return uniforms.horizon; }
  return select(skyLight(d), max(uniforms.sunColour, vec3f(1.0)), uniforms.sunDisc < 1.0 && dot(d, uniforms.sunDirection) > uniforms.sunDisc);
}
// the pixel's ray: its origin on the near plane, and its direction
fn rayAt(uv: vec2f) -> mat2x3f {
  let ns = uv * 2.0 - 1.0;
  let a = uniforms.eyeInverse * vec4f(ns, -1.0, 1.0);
  let b = uniforms.eyeInverse * vec4f(ns, 1.0, 1.0);
  return mat2x3f(a.xyz / a.w, normalize(b.xyz / b.w - a.xyz / a.w));
}
// the march's value at a pixel of the view: marched there by an edge, else its nearest texel
fn surfaceAt(q: vec2i) -> vec4f {
  let e = select(vec4f(0.0, -1.0, 0.0, 0.0), textureLoad(sdfEdges, q, 0), uniforms.edges > 0.5);
  return select(marchAt(vec2i((vec2f(q) + 0.5) / uniforms.view * uniforms.region)), e, e.y >= 0.0);
}
fn normalOf(m: vec4f) -> vec3f {
  return unpackColour(m.x) * 2.0 - 1.0;
}
// how much a wire covers a hit pixel q of the view: a silhouette or a jump in depth, a seam between shapes (wire.w),
// a crease sharper than the angle whose cosine is wire.y
fn wires(q: vec2i, c: vec4f) -> f32 {
  var w = 0.0;
  for (var i = 0; i < 4; i++) {
    let o = select(select(vec2i(0, -1), vec2i(0, 1), i == 2), select(vec2i(-1, 0), vec2i(1, 0), i == 0), i < 2);
    let n = surfaceAt(clamp(q + o, vec2i(0), vec2i(uniforms.view) - 1));
    if (n.z < 0.5 || abs(n.w - c.w) > 0.02 * min(n.w, c.w)) { w = 1.0; }
    else if (n.z != c.z && uniforms.wire.w > 0.5) { w = max(w, 0.8); }
    else if (dot(normalOf(n), normalOf(c)) < uniforms.wire.y) { w = max(w, 0.9); }
  }
  return w;
}
// how much of a grid line of this spacing lies on p: lines nearer than a few pixels apart fade out, so they never alias
fn gridLines(p: vec2f, spacing: f32) -> f32 {
  let q = p / spacing;
  let w = max(fwidth(q), vec2f(1e-6));
  let g = abs(fract(q - 0.5) - 0.5) / w;
  return (1.0 - min(min(g.x, g.y), 1.0)) * (1.0 - smoothstep(0.08, 0.3, max(w.x, w.y)));
}
// the floor grid where the pixel's ray meets its plane: [colour, coverage], and the view depth there (3e38 for none)
fn gridAt(uv: vec2f) -> mat2x4f {
  let ray = rayAt(uv);
  let origin = ray[0];
  let dir = ray[1];
  let axis = vec3f(select(0.0, 1.0, uniforms.gridAxis == 0.0), select(0.0, 1.0, uniforms.gridAxis == 1.0), select(0.0, 1.0, uniforms.gridAxis == 2.0));
  let facing = dot(dir, axis);
  let t = -dot(origin, axis) / select(facing, 1e-6, abs(facing) < 1e-6);
  let p = origin + dir * t;
  let plane = select(select(p.xy, p.xz, uniforms.gridAxis == 1.0), p.yz, uniforms.gridAxis == 0.0);
  let lines = max(max(gridLines(plane, 0.1) * 0.15, gridLines(plane, 1.0) * 0.3), gridLines(plane, 10.0) * 0.55);
  let w = max(fwidth(plane), vec2f(1e-6));
  let onAxis = vec2f(1.0) - min(abs(plane) / (w * 1.5), vec2f(1.0));
  // the axes along the plane's first and second coordinates: x red, then y green or z blue
  let first = select(vec3f(0.9, 0.25, 0.3), vec3f(0.35, 0.8, 0.2), uniforms.gridAxis == 0.0);
  let second = select(vec3f(0.25, 0.45, 0.95), vec3f(0.35, 0.8, 0.2), uniforms.gridAxis == 2.0);
  var colour = vec4f(vec3f(0.55), lines);
  colour = mix(colour, vec4f(first, 1.0), onAxis.y);
  colour = mix(colour, vec4f(second, 1.0), onAxis.x);
  let seen = smoothstep(0.0, 0.12, abs(facing)) * uniforms.grid * select(0.0, 1.0, t > 0.0);
  return mat2x4f(vec4f(colour.rgb, colour.a * seen), vec4f(select(3e38, t * dot(dir, uniforms.eyeForward), seen > 0.0), 0.0, 0.0, 0.0));
}
fn accumTexel(px: vec2i) -> vec4f {
  return textureLoad(sdfAccum, clamp(px, vec2i(0), vec2i(uniforms.accumRegion) - 1), 0);
}
// the SDF's colour times its coverage, and its coverage, filtered bilinearly: smooth when the march is smaller than
// the view
fn accumAt(uv: vec2f) -> vec4f {
  let f = uv * uniforms.accumRegion - 0.5;
  let b = vec2i(floor(f));
  let t = fract(f);
  return mix(mix(accumTexel(b), accumTexel(b + vec2i(1, 0)), t.x), mix(accumTexel(b + vec2i(0, 1)), accumTexel(b + vec2i(1, 1)), t.x), t.y);
}
// the shape id at px, also when Babylon lights the SDF (blank): the outline's
fn idAt(px: vec2i) -> f32 {
  return textureLoad(sdfMarch, clamp(px, vec2i(0), vec2i(uniforms.region) - 1), 0).z;
}
fn marchAt(px: vec2i) -> vec4f {
  if (uniforms.blank > 0.5) { return vec4f(0.0, 0.0, 0.0, 3e38); }
  let size = vec2i(uniforms.region);
  return textureLoad(sdfMarch, clamp(px, vec2i(0), size - 1), 0);
}
// the surface's view depth at uv: the march's four nearest samples on m's shape blended, so a march smaller than the
// view gives the Wireframe lattice a smooth surface rather than steps that shift as the view moves
fn depthAt(uv: vec2f, m: vec4f) -> f32 {
  let t = uv * uniforms.region - 0.5;
  let base = vec2i(floor(t));
  let f = t - floor(t);
  var sum = 0.0;
  var weight = 0.0;
  for (var k = 0; k < 4; k++) {
    let o = vec2i(k & 1, k >> 1);
    let s = marchAt(base + o);
    let w = select(1.0 - f.x, f.x, o.x == 1) * select(1.0 - f.y, f.y, o.y == 1);
    if (s.z == m.z && abs(s.w - m.w) < 0.05 * abs(m.w) + 1e-3) { sum += w * s.w; weight += w; }
  }
  return select(m.w, sum / weight, weight > 1e-4);
}
// a world point in the space of the shape with this id, so the Wireframe lattice moves with it
fn inFrame(id: f32, p: vec3f) -> vec3f {
  let i = i32(id);
  if (id < 0.5 || i >= i32(textureDimensions(sdfFrames).y) * ${ln}) { return p; }
  let at = vec2i(3 * (i % ${ln}), i / ${ln});
  let r0 = textureLoad(sdfFrames, at, 0);
  let r1 = textureLoad(sdfFrames, at + vec2i(1, 0), 0);
  let r2 = textureLoad(sdfFrames, at + vec2i(2, 0), 0);
  return vec3f(dot(r0.xyz, p) + r0.w, dot(r1.xyz, p) + r1.w, dot(r2.xyz, p) + r2.w);
}
// the selection alone, marched apart: where its shapes lie, also behind others
fn hiddenAt(px: vec2i) -> vec4f {
  return textureLoad(sdfHidden, clamp(px, vec2i(0), vec2i(uniforms.region) - 1), 0);
}
// the selection's silhouette where other shapes hide it, dashed: X-ray's outline of what lies behind
fn hiddenOutline(uv: vec2f, view: vec2i) -> vec4f {
  let q = vec2i(uv * uniforms.region);
  let h = hiddenAt(q);
  if (h.z < 0.5) { return vec4f(0.0); }
  let rim = hiddenAt(q + vec2i(1, 0)).z < 0.5 || hiddenAt(q - vec2i(1, 0)).z < 0.5 || hiddenAt(q + vec2i(0, 1)).z < 0.5 || hiddenAt(q - vec2i(0, 1)).z < 0.5;
  let behind = marchAt(q).w < h.w * 0.995;
  let dash = fract(f32(view.x + view.y) / 12.0) < 0.5;
  if (!rim || !behind || !dash) { return vec4f(0.0); }
  return vec4f(select(vec3f(${Nr}), vec3f(${Br}), picked(h.z, true) > 0.5), 1.0);
}
// whether a shape is the primary one, or (not primary) any selected one
fn picked(id: f32, primary: bool) -> f32 {
  let i = i32(id);
  let mark = select(0.0, textureLoad(sdfSelection, vec2i(i % ${ln}, i / ${ln}), 0).r, id > 0.5 && i < i32(textureDimensions(sdfSelection).y) * ${ln});
  return select(0.0, 1.0, mark > select(0.5, 1.5, primary));
}
// how much of the selected shapes covers uv, filtered bilinearly from the march's texels: the outline's anti-aliasing
fn selectedAt(uv: vec2f, primary: bool) -> f32 {
  let f = uv * uniforms.region - 0.5;
  let base = vec2i(floor(f));
  let t = fract(f);
  let p = vec4f(picked(idAt(base), primary), picked(idAt(base + vec2i(1, 0)), primary), picked(idAt(base + vec2i(0, 1)), primary), picked(idAt(base + vec2i(1, 1)), primary));
  return mix(mix(p.x, p.y, t.x), mix(p.z, p.w, t.x), t.y);
}
// how strongly uv lies on the outline, inside the selected shapes' edge
// a metric laid over the picture (overlayMetric, 1 to 3; overlay: opacity, white within, nearest and farthest shown):
// the gap from the meshes back to the SDF over both, grey within the band and rising to gapBelow where a mesh lies in
// front of it, gapAbove where it lies in front of a mesh, full past the range and where only one shows;
// or the SDF's or the meshes' depth, near hot; a heat ramp, black through blue, green and yellow to red. The SDF's
// side counts only the target's shapes (targeted)
fn targeted(id: f32) -> bool {
  let i = i32(id);
  return id > 0.5 && i < i32(textureDimensions(sdfSelection).y) * ${ln} && textureLoad(sdfSelection, vec2i(i % ${ln}, i / ${ln}), 0).g > 0.5;
}
fn heat(t: f32) -> vec3f { return clamp(vec3f(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), vec3f(0.0), vec3f(1.0)); }
fn overlayAt(sdfDepth: f32, meshDepth: f32) -> vec4f {
  let o = uniforms.overlay;
  let k = uniforms.overlayMetric;
  let d = select(select(meshDepth - sdfDepth, sdfDepth, k > 1.5), meshDepth, k > 2.5);
  let hit = select(min(sdfDepth, meshDepth), select(sdfDepth, meshDepth, k > 2.5), k > 1.5) < 1e7;
  let t = clamp((abs(d) - o.y) / max(select(-o.z, o.w, d > 0.0) - o.y, 1e-9), 0.0, 1.0);
  let c = select(mix(vec3f(0.5), select(uniforms.gapBelow, uniforms.gapAbove, d > 0.0), t), heat(1.0 - (d - o.z) / max(o.w - o.z, 1e-9)), k > 1.5);
  return vec4f(c, select(0.0, o.x, k > 0.5 && hit && (k < 1.5 || (d >= o.z && d <= o.w))));
}
fn outlineAt(uv: vec2f, primary: bool) -> f32 {
  let inside = selectedAt(uv, primary);
  if (inside <= 0.0) { return 0.0; }
  let texel = 1.0 / uniforms.region;
  var edge = 0.0;
  for (var i = 0; i < 8; i++) {
    let a = f32(i) * 0.785398;
    edge = edge + 0.25 * (1.0 - selectedAt(uv + vec2f(cos(a), sin(a)) * uniforms.outline * texel, primary));
  }
  return min(edge, 1.0) * inside;
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let px = vec2i(input.vUV * uniforms.region);
  // a pixel by an edge of a smaller march is marched at the view's own resolution
  var exact = vec4f(0.0, -1.0, 0.0, 0.0);
  if (uniforms.edges > 0.5) { exact = textureLoad(sdfEdges, vec2i(input.vUV * uniforms.view), 0); }
  let m = select(marchAt(px), exact, exact.y >= 0.0);
#ifdef SDF_DEBUG
  // a count on a log scale on the heat ramp
  let t = clamp(log2(1.0 + m.x) / log2(1.0 + uniforms.debugScale), 0.0, 1.0);
  var shown: FragmentOutputs;
  shown.color = vec4f(heat(t) * min(1.0, 4.0 * t), 1.0);
  return shown;
#else
  let floorGrid = gridAt(input.vUV);
  let ray = rayAt(input.vUV);
  // the lattice traced on the surface in Wireframe, wire.x apart
  let lattice = inFrame(m.z, ray[0] + ray[1] * ((min(select(depthAt(input.vUV, m), m.w, exact.y >= 0.0), 1e6) - dot(ray[0] - uniforms.eye, uniforms.eyeForward)) / dot(ray[1], uniforms.eyeForward))) / uniforms.wire.x;
  let latticeWidth = max(fwidth(lattice), vec3f(1e-6));
  let latticeLines = vec3f(1.0) - min(abs(fract(lattice - 0.5) - 0.5) / latticeWidth, vec3f(1.0));
  let contour = max(max(latticeLines.x, latticeLines.y), latticeLines.z) * (1.0 - smoothstep(0.1, 0.4, max(max(latticeWidth.x, latticeWidth.y), latticeWidth.z)));
  let wireframe = uniforms.shading > 0.5 && uniforms.shading < 1.5;
  var colour = textureSample(textureSampler, textureSamplerSampler, input.vUV);
  // behind everything: the World's sky when Rendered, else the theme's grey
  let behind = select(uniforms.background, filmic(skyColour(ray[1])), uniforms.shading > 1.5);
  colour = vec4f(mix(behind, colour.rgb, colour.a), 1.0);
#ifdef SDF_OVER
  let meshDepth = 3e38;
#else
  let meshDepth = textureSample(sceneDepth, sceneDepthSampler, input.vUV).r;
#endif
  // the grid lies over what is behind it, and under the SDF where the SDF is nearer
  let gridCover = select(0.0, floorGrid[0].a, floorGrid[1].x < meshDepth);
  var sdf = select(select(accumAt(input.vUV), premultiplied(exact), exact.y >= 0.0), vec4f(0.0), uniforms.blank > 0.5);
  // Wireframe fills the surface with the background, hiding what lies behind it; X-ray (wire.z) shows all through it
  if (wireframe) { sdf = select(vec4f(behind * sdf.a, sdf.a), vec4f(0.0), uniforms.wire.z > 0.5); }
  let shown = sdf.a > 0.0 && (m.z < 0.5 || m.w < meshDepth);
  let gridFront = !shown || m.z < 0.5 || (uniforms.gridBehind < 0.5 && floorGrid[1].x < m.w) || (wireframe && uniforms.wire.z > 0.5);
  if (!gridFront) { colour = vec4f(mix(colour.rgb, floorGrid[0].rgb, gridCover), 1.0); }
  if (shown) {
    colour = vec4f(colour.rgb * (1.0 - sdf.a) + sdf.rgb, 1.0);
  }
  if (gridFront) { colour = vec4f(mix(colour.rgb, floorGrid[0].rgb, gridCover), 1.0); }
  let o = overlayAt(select(3e38, m.w, targeted(m.z)), meshDepth);
  colour = vec4f(mix(colour.rgb, o.rgb, o.a), 1.0);
  if (shown) {
    if (m.z > 0.5 && m.z == uniforms.hovered) {
      let grey = dot(colour.rgb, vec3f(0.299, 0.587, 0.114));
      colour = vec4f(mix(vec3f(grey), colour.rgb, 1.8) * 1.5, 1.0);
    }
  }
  if (wireframe) {
    let q = vec2i(input.vUV * uniforms.view);
    let c = surfaceAt(q);
    if (c.z > 0.5 && (c.w < meshDepth || uniforms.wire.z > 0.5)) {
      let ink = select(select(vec3f(0.85), vec3f(${Nr}), picked(c.z, false) > 0.5), vec3f(${Br}), picked(c.z, true) > 0.5);
      colour = vec4f(mix(colour.rgb, ink, max(wires(q, c), contour * 0.45)), 1.0);
    }
    if (uniforms.hiddenOn > 0.5) {
      let hidden = hiddenOutline(input.vUV, q);
      colour = vec4f(mix(colour.rgb, hidden.rgb, hidden.a * 0.9), 1.0);
    }
  }
  if (!wireframe && (uniforms.shading < 1.5 || uniforms.selectionShown > 0.5)) {
    colour = mix(colour, vec4f(${Nr}, 1.0), outlineAt(input.vUV, false));
    colour = mix(colour, vec4f(${Br}, 1.0), outlineAt(input.vUV, true));
  }
  var out: FragmentOutputs;
  out.color = colour;
  return out;
#endif
}`},glsl:{target:mh,library:eg,raymarch:Lp,march:(e,t,n=!1,o=!1)=>`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
varying vec2 vUV;
${[...new Set(b0)].map(a=>`uniform ${g0.has(a)?"vec3":{camInverse:"mat4",rays:"mat4",raySizes:"vec4",orthoHalf:"vec2",bound:"vec4",volumeBox:"vec4",slice:"vec4",jitter:"vec2",region:"vec2",baseRegion:"vec2"}[a]??"float"} ${a};`).join(`
`)}
uniform highp usampler2D sdfBase;
uniform highp usampler2D sdfVolume;
${o?`// the march's two targets, and the view depth of Babylon's meshes for the SDF's shadows on them (meshShadow)
uniform highp usampler2D sdfHit;
uniform highp usampler2D sdfHitSurface;
uniform highp sampler2D meshDepth;
`:""}${e.replace(/\bsdfDistance\b/g,"sdfExact")}
// the pixel's ray from origin and its cone (radius, spread): a far cell answers its bound only beyond the hit tolerance
vec3 sdfRay;
vec2 sdfCone;
// where a ray enters a bound's sphere, behind its origin too
float entering(vec3 origin, vec3 dir, vec4 bound) {
  vec3 oc = origin - bound.xyz;
  float b = dot(oc, dir);
  return -b - sqrt(max(b * b - dot(oc, oc) + bound.w * bound.w, 0.0));
}
// the volume's distance at a voxel: four of a row a texel, its slices tiled VOLUME_TILES a row
float voxel(ivec3 i) {
  int x = (i.z % ${Da}) * ${Zt} + i.x;
  int y = (i.z / ${Da}) * ${Zt} + i.y;
  return uintBitsToFloat(texelFetch(sdfVolume, ivec2(x / 4, y), 0))[x % 4];
}
// the scene's distance: within the volume (volume > 0.5), unless asked fine, its voxels' trilinear blend, else the
// program's own
float sdfAt(vec3 p, float fine) {
${Up(e,"max(eps, sdfCone.x + sdfCone.y * length(p - sdfRay))")}
  vec3 g = (p - volumeBox.xyz) / volumeBox.w;
  float n = float(${Zt} - 1);
  if (fine > 0.5 || volume < 0.5 || any(lessThan(g, vec3(0.0))) || any(greaterThan(g, vec3(n)))) return sdfExact(p);
  vec3 b = min(floor(g), vec3(n - 1.0));
  vec3 f = g - b;
  ivec3 i = ivec3(b);
  float x00 = mix(voxel(i), voxel(i + ivec3(1, 0, 0)), f.x);
  float x10 = mix(voxel(i + ivec3(0, 1, 0)), voxel(i + ivec3(1, 1, 0)), f.x);
  float x01 = mix(voxel(i + ivec3(0, 0, 1)), voxel(i + ivec3(1, 0, 1)), f.x);
  float x11 = mix(voxel(i + ivec3(0, 1, 1)), voxel(i + ivec3(1, 1, 1)), f.x);
  return mix(mix(x00, x10, f.y), mix(x01, x11, f.y), f.z);
}
float sdfDistance(vec3 p) { return sdfAt(p, 1.0); }
${o?`
// what the surface's materials ask of the SDF beyond the hit, in one loop of one distance a turn: the thickness for
// the slots whose materials let light through, then up to four lights' soft shadows (see the WGSL's secondary)
// (defined with the trace, below)
vec2 clipped(vec3 origin, vec3 dir, vec4 bound, float far);
vec4 secondary(vec3 at, vec3 n, float slotAxis, out float thickness) {
  float slot = slotAxis - 64.0 * floor(slotAxis / 64.0);
  vec4 shares = vec4(1.0);
  thickness = 0.0;
  int k = mod(floor(thick / exp2(slot)), 2.0) > 0.5 ? -1 : 0;
  vec3 p = at;
  bool projected = false;
  float inside = 0.0;
  float outside = -1.0;
  int halved = 0;
  vec3 o = at + n * 0.02;
  float t = 0.02;
  float taken = 0.0;
  float least = 1.0;
  for (int i = 0; i < 48 + 4 * ${y0}; i++) {
    if (k > 3) break;
    vec3 q = p;
    vec3 toward = n;
    float reach = 0.0;
    float size = 0.0;
    float along = outside < 0.0 ? t : 0.5 * (inside + outside);
    if (k < 0) {
      q = p - n * (projected ? along : 0.0);
    } else {
      vec4 ray = rays[k];
      if (ray.w < 0.5) { k++; continue; }
      bool point = ray.w > 1.5;
      toward = normalize(point ? ray.xyz - o : ray.xyz);
      reach = clipped(o, toward, bound, point ? distance(ray.xyz, o) : 1e30).y;
      float sized = dot(raySizes, vec4(equal(ivec4(k), ivec4(0, 1, 2, 3))));
      size = point ? sized / max(distance(ray.xyz, o), 1e-3) : sized;
      q = o + toward * t;
    }
    // a shadow ray clear of the surface reads the volume, if any: its blend near a surface would shadow it
    float d = sdfAt(q, k < 0 || t < 2.0 * volumeBox.w ? 1.0 : 0.0);
    if (k < 0) {
      if (!projected) { p = at - n * d; projected = true; t = 0.002; continue; }
      bool done = false;
      if (outside < 0.0) {
        if (d > 0.0) outside = t; else if (t > 60.0) done = true; else { inside = t; t += max(-d, 0.1 * t + 0.002); }
      } else {
        if (d > 0.0) outside = along; else inside = along;
        halved++;
        done = halved >= 6;
      }
      if (done || i >= 47) {
        thickness = min(floor((outside < 0.0 ? t : 0.5 * (inside + outside)) * 1000.0 + 0.5), 16777215.0);
        k = 0;
        t = 0.02;
      }
    } else {
      least = min(least, d / (max(size, 1e-3) * t));
      t += clamp(d, 0.02, 0.5);
      taken += 1.0;
      if (least < 0.01 || t > reach || taken >= raySteps) {
        shares = mix(shares, vec4(clamp(least, 0.0, 1.0)), vec4(equal(ivec4(k), ivec4(0, 1, 2, 3))));
        k++;
        t = 0.02;
        taken = 0.0;
        least = 1.0;
      }
    }
  }
  return shares;
}`:""}
${n?`// a bake's texel, at a fragment's position in the target: the program's distance at its four voxels
vec4 baked(vec2 at) {
  ivec2 px = ivec2(floor(at));
  vec4 out4 = vec4(0.0);
  for (int c = 0; c < 4; c++) {
    int x = px.x * 4 + c;
    int z = (x / ${Zt}) + (px.y / ${Zt}) * ${Da};
    out4[c] = sdfExact(volumeBox.xyz + vec3(float(x % ${Zt}), float(px.y % ${Zt}), float(z)) * volumeBox.w);
  }
  return out4;
}`:""}
${Lp}
// the march's values as the bits of an unsigned target, which every WebGL 2 device renders to (many phones render
// to no float target)
layout(location = 0) out highp uvec4 sdfOut;
layout(location = 1) out highp uvec4 sdfSurfaceOut;
#define SDF_OUT(v) sdfOut = floatBitsToUint(v); sdfSurfaceOut = uvec4(0u)
${hc.glsl}
${xl.glsl}
// a surface of colour seen along dir, t away, open to the sky by open, lit as the shading mode says: Solid by a studio
// light from the view's upper left, Rendered by the World (in linear light, under the sun's soft shadow), Wireframe as
// its normal. normal: [n, the share of the sun reaching it]
vec3 shade(vec3 colour, vec4 normal, vec3 dir, float open, float t) {
  vec3 n = normal.xyz;
  if (shading > 1.5) {
    vec3 lit = pow(max(colour, 0.0), vec3(2.2)) * (sunColour * max(dot(n, sunDirection), 0.0) * normal.w + ambient * skyLight(n) * open);
    return filmic(mix(fogColour, lit, exp(-fogDensity * t)));
  }
  if (shading > 0.5) return n * 0.5 + 0.5;
  vec3 key = normalize(camUp * 0.6 - camRight * 0.5 - camForward * 0.6);
  float shine = pow(max(dot(reflect(dir, n), key), 0.0), 24.0);
  // a rim along the silhouette, so a dark colour still shows its shape
  float edge = pow(1.0 - max(dot(n, -dir), 0.0), 3.0);
  return colour * (0.35 + 0.65 * max(dot(n, key), 0.0)) * mix(0.55, 1.0, open) + 0.12 * shine + rim * edge;
}
float packColour(vec3 c) {
  vec3 b = floor(clamp(c, 0.0, 1.0) * 255.0 + 0.5);
  return b.r + b.g * 256.0 + b.b * 65536.0;
}
// a unit normal in 24 bits: its octahedral projection, 12 bits an axis
float packNormal(vec3 n) {
  vec2 e = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
  if (n.z < 0.0) e = (1.0 - abs(e.yx)) * vec2(e.x >= 0.0 ? 1.0 : -1.0, e.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = floor((e * 0.5 + 0.5) * 4095.0 + 0.5);
  return q.x + q.y * 4096.0;
}
vec3 unpackNormal(float v) {
  vec2 e = vec2(mod(v, 4096.0), floor(v / 4096.0)) / 4095.0 * 2.0 - 1.0;
  vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return normalize(n);
}
// whether a pixel of the unjittered picture lies by an edge: a neighbour shows another shape or another depth
bool nearEdge(ivec2 px) {
  ivec2 size = ivec2(baseRegion);
  vec4 c = uintBitsToFloat(texelFetch(sdfBase, px, 0));
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec4 n = uintBitsToFloat(texelFetch(sdfBase, clamp(px + ivec2(x, y), ivec2(0), size - 1), 0));
      if (n.z != c.z || abs(n.w - c.w) > 0.02 * min(n.w, c.w)) return true;
    }
  }
  return false;
}
// the nearest view depth the unjittered picture hit around a pixel: a ray by an edge meets nothing nearer than its
// neighbours unless a neighbour saw it, so its march may start just short of it
float nearestAround(ivec2 px) {
  ivec2 size = ivec2(baseRegion);
  float nearest = 3.0e38;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec4 n = uintBitsToFloat(texelFetch(sdfBase, clamp(px + ivec2(x, y), ivec2(0), size - 1), 0));
      if (n.y > 0.5) nearest = min(nearest, n.w);
    }
  }
  return nearest;
}
void main(void) {
${n?`  SDF_OUT(baked(gl_FragCoord.xy));
  return;
`:""}  if (refine > 0.5 && !nearEdge(ivec2(vUV * baseRegion))) {
    SDF_OUT(vec4(0.0, -1.0, 0.0, 0.0));
    return;
  }
  vec2 ns = vUV * 2.0 - 1.0 + jitter;
  vec3 origin = camPosition;
  vec3 dir = camForward;
  if (ortho > 0.5) {
    origin += camRight * (ns.x * orthoHalf.x) + camUp * (ns.y * orthoHalf.y);
  } else {
    vec4 a = camInverse * vec4(ns, -1.0, 1.0);
    vec4 b = camInverse * vec4(ns, 1.0, 1.0);
    dir = normalize(b.xyz / b.w - a.xyz / a.w);
  }
${t==="slice"?`  vec3 n = slice.xyz;
  float t = (slice.w - dot(origin, n)) / dot(dir, n);
  SDF_OUT(vec4(0.0, 0.0, 0.0, 3.0e38));
  if (t > 0.0 && t < far) SDF_OUT(vec4(sdfDistance(origin + dir * t), 1.0, 1.0, t * dot(dir, camForward)));
}`:`${o?`  // the lights' shares and the thickness (secondary) at the march's hit, or with meshShadow where Babylon's meshes
  // show (their rays leave toward the eye, slot 63 thin), into the march's two outputs
  ivec2 px = ivec2(gl_FragCoord.xy);
  float at = 0.0;
  vec3 n = -dir;
  float slotAxis = 63.0;
  if (meshShadow > 0.5) {
    float z = texelFetch(meshDepth, ivec2(vUV * vec2(textureSize(meshDepth, 0))), 0).r;
    if (z <= 0.0 || z >= far) {
      SDF_OUT(vec4(1.0));
      return;
    }
    at = (z - dot(origin - camPosition, camForward)) / dot(dir, camForward);
  } else {
    vec4 a = uintBitsToFloat(texelFetch(sdfHit, px, 0));
    if (a.y < 0.5) {
      SDF_OUT(vec4(1.0));
      return;
    }
    vec4 b = uintBitsToFloat(texelFetch(sdfHitSurface, px, 0));
    at = a.w / dot(dir, camForward);
    n = unpackNormal(b.x);
    slotAxis = b.z;
  }
  float thickness = 0.0;
  sdfOut = floatBitsToUint(secondary(origin + dir * at, n, slotAxis, thickness));
  sdfSurfaceOut = floatBitsToUint(vec4(thickness, 0.0, 0.0, 0.0));
}`:`  vec2 span = clipped(origin, dir, bound, far);
  // an orthographic view's rays run from its near plane, before the eye as Blender's: depths are the eye's
  if (ortho > 0.5 && span.x < span.y) span.x = max(entering(origin, dir, bound), near);
  if (refine > 0.5 && warm > 0.5) {
    float nearest = nearestAround(ivec2(vUV * baseRegion));
    span.x = max(span.x, (nearest - 0.05 * abs(nearest)) / dot(dir, camForward));
  }
  float c = dot(dir, camForward);
  vec2 cone = ortho > 0.5 ? vec2(0.5 * pixel, 0.0) : vec2(0.0, 0.5 * pixel * c * c);
  sdfRay = origin;
  sdfCone = cone;
  mat4 r = span.x < span.y ? trace(origin, dir, span.x, span.y, eps, cone.x, cone.y, steps, relax, lipschitz, ${t?"0.0":"4.0"}, 0.001, ${t?"0.0":"aoSamples"}, 0.1, sunDirection, ${t?"0.0":"shadows"}, aoEvery, aoPhase) : mat4(0.0);
  vec4 m = r[0];
${t?`  SDF_OUT(vec4(${iu[t]}, 1.0, 1.0, 0.0));
}`:`  if (m.y < 0.5) {
    SDF_OUT(vec4(0.0, 0.0, 0.0, 3.0e38));
    return;
  }
  SdfSurface s = sdfSurface(origin + dir * m.x);
  // Babylon's materials light the surface (pbr): the picture keeps its own colour, unlit; the light pass reads the rest
  vec3 colour = pbr > 0.5 ? s.colour.rgb : shade(s.colour.rgb, r[1], dir, m.w, m.x);
  sdfOut = floatBitsToUint(vec4(packColour(colour), s.colour.a, s.id, (m.x + r[2].x) * dot(dir, camForward)));
  sdfSurfaceOut = floatBitsToUint(vec4(packNormal(r[1].xyz), packColour(vec3(s.props.y, s.props.z, m.w)), s.props.w, 0.0));
}`}`}`}`,accumulate:`precision highp float;
precision highp int;
precision highp usampler2D;
varying vec2 vUV;
uniform float weight;
uniform vec2 region;
uniform highp usampler2D sdfBase;
uniform highp usampler2D sdfSample;
uniform highp usampler2D sdfPrevious;
layout(location = 0) out highp uvec4 sdfOut;
vec3 unpackColour(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec4 premultiplied(vec4 m) {
  float a = m.z > 0.5 ? m.y : 0.0;
  return vec4(unpackColour(m.x) * a, a);
}
void main(void) {
  ivec2 px = ivec2(vUV * region);
  vec4 base = uintBitsToFloat(texelFetch(sdfBase, px, 0));
  if (weight >= 1.0) {
    sdfOut = floatBitsToUint(premultiplied(base));
    return;
  }
  vec4 s = uintBitsToFloat(texelFetch(sdfSample, px, 0));
  vec4 previous = uintBitsToFloat(texelFetch(sdfPrevious, px, 0));
  // a sample stays within what the unjittered pixel and its neighbours show, as temporal antialiasing clamps
  vec4 low = vec4(1e30);
  vec4 high = vec4(-1e30);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec4 n = premultiplied(uintBitsToFloat(texelFetch(sdfBase, clamp(px + ivec2(x, y), ivec2(0), ivec2(region) - 1), 0)));
      low = min(low, n);
      high = max(high, n);
    }
  }
  sdfOut = floatBitsToUint(s.y < 0.0 ? previous : mix(previous, clamp(premultiplied(s), low, high), weight));
}`,resolve:`precision highp float;
precision highp int;
precision highp usampler2D;
varying vec2 vUV;
uniform vec2 region;
uniform vec2 view;
uniform vec2 jitter;
uniform mat4 eyeInverse;
uniform vec3 eye;
uniform vec3 eyeForward;
uniform mat4 previous;
uniform float fresh;
uniform highp usampler2D sdfMarch;
uniform highp usampler2D sdfHistory;
layout(location = 0) out highp uvec4 sdfOut;
${jp.glsl}
vec4 marchTexel(ivec2 k) {
  return uintBitsToFloat(texelFetch(sdfMarch, clamp(k, ivec2(0), ivec2(region) - 1), 0));
}
vec4 historyTexel(ivec2 k) {
  return uintBitsToFloat(texelFetch(sdfHistory, clamp(k, ivec2(0), ivec2(view) - 1), 0));
}
void main(void) {
  vec2 at = vUV * region - 0.5 - jitter * region * 0.5;
  ivec2 base = ivec2(floor(at));
  vec2 t = fract(at);
  vec4 current = vec4(0.0);
  vec4 low = vec4(1e30);
  vec4 high = vec4(-1e30);
  float nearest = 3e38;
  for (int y = -1; y <= 2; y++) {
    for (int x = -1; x <= 2; x++) {
      vec4 m = marchTexel(base + ivec2(x, y));
      vec4 c = premultiplied(m);
      current += c * tent(float(x) - t.x) * tent(float(y) - t.y);
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
        low = min(low, c);
        high = max(high, c);
        if (m.z > 0.5) nearest = min(nearest, m.w);
      }
    }
  }
  vec2 off = (t - round(t)) * view / region;
  float near = exp(-dot(off, off));
  vec2 ns = vUV * 2.0 - 1.0;
  vec4 a = eyeInverse * vec4(ns, -1.0, 1.0);
  vec4 b = eyeInverse * vec4(ns, 1.0, 1.0);
  vec3 origin = a.xyz / a.w;
  vec3 dir = normalize(b.xyz / b.w - origin);
  float depth = nearest < 1e30 ? nearest : 1e4;
  vec3 point = origin + dir * (depth / max(dot(dir, eyeForward), 1e-4));
  vec4 then = previous * vec4(point, 1.0);
  vec2 uv = then.xy / then.w * 0.5 + 0.5;
  if (fresh > 0.5 || then.w <= 0.0 || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) {
    sdfOut = floatBitsToUint(current);
    return;
  }
  vec2 h = uv * view - 0.5;
  ivec2 hb = ivec2(floor(h));
  vec2 ht = fract(h);
  vec4 history = mix(mix(historyTexel(hb), historyTexel(hb + ivec2(1, 0)), ht.x), mix(historyTexel(hb + ivec2(0, 1)), historyTexel(hb + ivec2(1, 1)), ht.x), ht.y);
  sdfOut = floatBitsToUint(mix(clamp(history, low, high), current, mix(FEEDBACK_LEAST, FEEDBACK_MOST, near)));
}`,compose:`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
varying vec2 vUV;
uniform vec2 region;
uniform vec2 accumRegion;
uniform float selected;
uniform float hovered;
uniform float outline;
uniform float selectionShown;
uniform vec4 overlay;
uniform float overlayMetric;
uniform vec3 gapBelow;
uniform vec3 gapAbove;
uniform vec2 view;
uniform float edges;
uniform float blank;
uniform mat4 eyeInverse;
uniform vec3 eye;
uniform vec3 eyeForward;
uniform float gridAxis;
uniform float gridBehind;
uniform float hiddenOn;
uniform float grid;
uniform float shading;
uniform vec3 background;
uniform vec4 wire;
uniform float skyKind;
uniform vec3 zenith;
uniform vec3 horizon;
uniform vec3 ground;
uniform vec3 sunDirection;
uniform vec3 sunColour;
uniform float sunDisc;
#ifdef SDF_DEBUG
uniform float debugScale;
#endif
uniform sampler2D textureSampler;
#ifndef SDF_OVER
uniform sampler2D sceneDepth;
#endif
uniform highp usampler2D sdfMarch;
uniform highp usampler2D sdfAccum;
uniform highp usampler2D sdfEdges;
uniform highp sampler2D sdfSelection;
uniform highp usampler2D sdfHidden;
uniform highp sampler2D sdfFrames;
vec3 unpackColour(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec4 premultiplied(vec4 m) {
  float a = m.z > 0.5 ? m.y : 0.0;
  return vec4(unpackColour(m.x) * a, a);
}
// the surface's view depth at uv: the march's four nearest samples on m's shape blended, so a march smaller than the
// view gives the Wireframe lattice a smooth surface rather than steps that shift as the view moves
float depthAt(vec2 uv, vec4 m) {
  vec2 t = uv * region - 0.5;
  ivec2 base = ivec2(floor(t));
  vec2 f = t - floor(t);
  float sum = 0.0, weight = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    vec4 s = marchAt(base + o);
    float w = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    if (s.z == m.z && abs(s.w - m.w) < 0.05 * abs(m.w) + 1e-3) { sum += w * s.w; weight += w; }
  }
  return weight > 1e-4 ? sum / weight : m.w;
}
// a world point in the space of the shape with this id, so the Wireframe lattice moves with it
vec3 inFrame(float id, vec3 p) {
  int i = int(id);
  if (id < 0.5 || i >= textureSize(sdfFrames, 0).y * ${ln}) return p;
  ivec2 at = ivec2(3 * (i % ${ln}), i / ${ln});
  vec4 r0 = texelFetch(sdfFrames, at, 0);
  vec4 r1 = texelFetch(sdfFrames, at + ivec2(1, 0), 0);
  vec4 r2 = texelFetch(sdfFrames, at + ivec2(2, 0), 0);
  return vec3(dot(r0.xyz, p) + r0.w, dot(r1.xyz, p) + r1.w, dot(r2.xyz, p) + r2.w);
}
vec4 hiddenAt(ivec2 px) {
  return uintBitsToFloat(texelFetch(sdfHidden, clamp(px, ivec2(0), ivec2(region) - 1), 0));
}
float idAt(ivec2 px) {
  return uintBitsToFloat(texelFetch(sdfMarch, clamp(px, ivec2(0), ivec2(region) - 1), 0)).z;
}
vec4 marchAt(ivec2 px) {
  if (blank > 0.5) return vec4(0.0, 0.0, 0.0, 3e38);
  ivec2 size = ivec2(region);
  return uintBitsToFloat(texelFetch(sdfMarch, clamp(px, ivec2(0), size - 1), 0));
}
${hc.glsl}
${xl.glsl}
vec3 skyColour(vec3 d) {
  if (skyKind < 0.5) return horizon;
  return sunDisc < 1.0 && dot(d, sunDirection) > sunDisc ? max(sunColour, vec3(1.0)) : skyLight(d);
}
// the pixel's ray: its origin on the near plane, and its direction
void rayAt(vec2 uv, out vec3 origin, out vec3 dir) {
  vec2 ns = uv * 2.0 - 1.0;
  vec4 a = eyeInverse * vec4(ns, -1.0, 1.0);
  vec4 b = eyeInverse * vec4(ns, 1.0, 1.0);
  origin = a.xyz / a.w;
  dir = normalize(b.xyz / b.w - origin);
}
// the march's value at a pixel of the view: marched there by an edge, else its nearest texel
vec4 surfaceAt(ivec2 q) {
  vec4 e = edges > 0.5 ? uintBitsToFloat(texelFetch(sdfEdges, q, 0)) : vec4(0.0, -1.0, 0.0, 0.0);
  return e.y >= 0.0 ? e : marchAt(ivec2((vec2(q) + 0.5) / view * region));
}
vec3 normalOf(vec4 m) {
  return unpackColour(m.x) * 2.0 - 1.0;
}
// how much a wire covers a hit pixel q of the view: a silhouette or a jump in depth, a seam between shapes (wire.w),
// a crease sharper than the angle whose cosine is wire.y
float wires(ivec2 q, vec4 c) {
  float w = 0.0;
  for (int i = 0; i < 4; i++) {
    ivec2 o = i == 0 ? ivec2(1, 0) : i == 1 ? ivec2(-1, 0) : i == 2 ? ivec2(0, 1) : ivec2(0, -1);
    vec4 n = surfaceAt(clamp(q + o, ivec2(0), ivec2(view) - 1));
    if (n.z < 0.5 || abs(n.w - c.w) > 0.02 * min(n.w, c.w)) w = 1.0;
    else if (n.z != c.z && wire.w > 0.5) w = max(w, 0.8);
    else if (dot(normalOf(n), normalOf(c)) < wire.y) w = max(w, 0.9);
  }
  return w;
}
// how much of a grid line of this spacing lies on p: lines nearer than a few pixels apart fade out, so they never alias
float gridLines(vec2 p, float spacing) {
  vec2 q = p / spacing;
  vec2 w = max(fwidth(q), vec2(1e-6));
  vec2 g = abs(fract(q - 0.5) - 0.5) / w;
  return (1.0 - min(min(g.x, g.y), 1.0)) * (1.0 - smoothstep(0.08, 0.3, max(w.x, w.y)));
}
// the floor grid where the pixel's ray meets its plane, as colour and coverage; depth: the view depth there
vec4 gridAt(vec2 uv, out float depth) {
  vec3 origin;
  vec3 dir;
  rayAt(uv, origin, dir);
  vec3 axis = vec3(gridAxis == 0.0 ? 1.0 : 0.0, gridAxis == 1.0 ? 1.0 : 0.0, gridAxis == 2.0 ? 1.0 : 0.0);
  float facing = dot(dir, axis);
  float t = -dot(origin, axis) / (abs(facing) < 1e-6 ? 1e-6 : facing);
  vec3 p = origin + dir * t;
  vec2 plane = gridAxis == 0.0 ? p.yz : gridAxis == 1.0 ? p.xz : p.xy;
  float lines = max(max(gridLines(plane, 0.1) * 0.15, gridLines(plane, 1.0) * 0.3), gridLines(plane, 10.0) * 0.55);
  vec2 w = max(fwidth(plane), vec2(1e-6));
  vec2 onAxis = 1.0 - min(abs(plane) / (w * 1.5), 1.0);
  // the axes along the plane's first and second coordinates: x red, then y green or z blue
  vec3 first = gridAxis == 0.0 ? vec3(0.35, 0.8, 0.2) : vec3(0.9, 0.25, 0.3);
  vec3 second = gridAxis == 2.0 ? vec3(0.35, 0.8, 0.2) : vec3(0.25, 0.45, 0.95);
  vec4 colour = vec4(vec3(0.55), lines);
  colour = mix(colour, vec4(first, 1.0), onAxis.y);
  colour = mix(colour, vec4(second, 1.0), onAxis.x);
  float seen = smoothstep(0.0, 0.12, abs(facing)) * grid * (t > 0.0 ? 1.0 : 0.0);
  depth = seen > 0.0 ? t * dot(dir, eyeForward) : 3e38;
  return vec4(colour.rgb, colour.a * seen);
}
vec4 accumTexel(ivec2 px) {
  return uintBitsToFloat(texelFetch(sdfAccum, clamp(px, ivec2(0), ivec2(accumRegion) - 1), 0));
}
// the SDF's colour times its coverage, and its coverage, filtered bilinearly: smooth when the march is smaller than
// the view
vec4 accumAt(vec2 uv) {
  vec2 f = uv * accumRegion - 0.5;
  ivec2 b = ivec2(floor(f));
  vec2 t = fract(f);
  return mix(mix(accumTexel(b), accumTexel(b + ivec2(1, 0)), t.x), mix(accumTexel(b + ivec2(0, 1)), accumTexel(b + ivec2(1, 1)), t.x), t.y);
}
float picked(float id, bool primary) {
  int i = int(id);
  float mark = id > 0.5 && i < textureSize(sdfSelection, 0).y * ${ln} ? texelFetch(sdfSelection, ivec2(i % ${ln}, i / ${ln}), 0).r : 0.0;
  return mark > (primary ? 1.5 : 0.5) ? 1.0 : 0.0;
}
float selectedAt(vec2 uv, bool primary) {
  vec2 f = uv * region - 0.5;
  ivec2 base = ivec2(floor(f));
  vec2 t = fract(f);
  vec4 p = vec4(picked(idAt(base), primary), picked(idAt(base + ivec2(1, 0)), primary), picked(idAt(base + ivec2(0, 1)), primary), picked(idAt(base + ivec2(1, 1)), primary));
  return mix(mix(p.x, p.y, t.x), mix(p.z, p.w, t.x), t.y);
}
vec4 hiddenOutline(vec2 uv, ivec2 view) {
  ivec2 q = ivec2(uv * region);
  vec4 h = hiddenAt(q);
  if (h.z < 0.5) return vec4(0.0);
  bool rim = hiddenAt(q + ivec2(1, 0)).z < 0.5 || hiddenAt(q - ivec2(1, 0)).z < 0.5 || hiddenAt(q + ivec2(0, 1)).z < 0.5 || hiddenAt(q - ivec2(0, 1)).z < 0.5;
  bool behind = marchAt(q).w < h.w * 0.995;
  bool dash = fract(float(view.x + view.y) / 12.0) < 0.5;
  if (!rim || !behind || !dash) return vec4(0.0);
  return vec4(picked(h.z, true) > 0.5 ? vec3(${Br}) : vec3(${Nr}), 1.0);
}
// a metric laid over the picture (overlayMetric, 1 to 3; overlay: opacity, white within, nearest and farthest shown):
// the gap from the meshes back to the SDF over both, grey within the band and rising to gapBelow where a mesh lies in
// front of it, gapAbove where it lies in front of a mesh, full past the range and where only one shows;
// or the SDF's or the meshes' depth, near hot; a heat ramp, black through blue, green and yellow to red. The SDF's
// side counts only the target's shapes (targeted)
bool targeted(float id) {
  int i = int(id);
  return id > 0.5 && i < textureSize(sdfSelection, 0).y * ${ln} && texelFetch(sdfSelection, ivec2(i % ${ln}, i / ${ln}), 0).g > 0.5;
}
vec3 heat(float t) { return clamp(vec3(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), 0.0, 1.0); }
vec4 overlayAt(float sdfDepth, float meshDepth) {
  float k = overlayMetric;
  float d = k > 2.5 ? meshDepth : k > 1.5 ? sdfDepth : meshDepth - sdfDepth;
  bool hit = (k > 2.5 ? meshDepth : k > 1.5 ? sdfDepth : min(sdfDepth, meshDepth)) < 1e7;
  float t = clamp((abs(d) - overlay.y) / max((d > 0.0 ? overlay.w : -overlay.z) - overlay.y, 1e-9), 0.0, 1.0);
  vec3 c = k > 1.5 ? heat(1.0 - (d - overlay.z) / max(overlay.w - overlay.z, 1e-9)) : mix(vec3(0.5), d > 0.0 ? gapAbove : gapBelow, t);
  return vec4(c, k > 0.5 && hit && (k < 1.5 || (d >= overlay.z && d <= overlay.w)) ? overlay.x : 0.0);
}
float outlineAt(vec2 uv, bool primary) {
  float inside = selectedAt(uv, primary);
  if (inside <= 0.0) return 0.0;
  vec2 texel = 1.0 / region;
  float edge = 0.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    edge += 0.25 * (1.0 - selectedAt(uv + vec2(cos(a), sin(a)) * outline * texel, primary));
  }
  return min(edge, 1.0) * inside;
}
void main(void) {
  ivec2 px = ivec2(vUV * region);
  // a pixel by an edge of a smaller march is marched at the view's own resolution
  vec4 exact = edges > 0.5 ? uintBitsToFloat(texelFetch(sdfEdges, ivec2(vUV * view), 0)) : vec4(0.0, -1.0, 0.0, 0.0);
  vec4 m = exact.y >= 0.0 ? exact : marchAt(px);
#ifdef SDF_DEBUG
  float t = clamp(log2(1.0 + m.x) / log2(1.0 + debugScale), 0.0, 1.0);
  gl_FragColor = vec4(heat(t) * min(1.0, 4.0 * t), 1.0);
#else
  float gridDepth;
  vec4 floorGrid = gridAt(vUV, gridDepth);
  vec3 rayOrigin;
  vec3 rayDir;
  rayAt(vUV, rayOrigin, rayDir);
  // the lattice traced on the surface in Wireframe, wire.x apart
  vec3 lattice = inFrame(m.z, rayOrigin + rayDir * ((min(exact.y >= 0.0 ? m.w : depthAt(vUV, m), 1e6) - dot(rayOrigin - eye, eyeForward)) / dot(rayDir, eyeForward))) / wire.x;
  vec3 latticeWidth = max(fwidth(lattice), vec3(1e-6));
  vec3 latticeLines = 1.0 - min(abs(fract(lattice - 0.5) - 0.5) / latticeWidth, 1.0);
  float contour = max(max(latticeLines.x, latticeLines.y), latticeLines.z) * (1.0 - smoothstep(0.1, 0.4, max(max(latticeWidth.x, latticeWidth.y), latticeWidth.z)));
  bool wireframe = shading > 0.5 && shading < 1.5;
  vec4 colour = texture2D(textureSampler, vUV);
  // behind everything: the World's sky when Rendered, else the theme's grey
  vec3 behind = shading > 1.5 ? filmic(skyColour(rayDir)) : background;
  colour = vec4(mix(behind, colour.rgb, colour.a), 1.0);
#ifdef SDF_OVER
  float meshDepth = 3e38;
#else
  float meshDepth = texture2D(sceneDepth, vUV).r;
#endif
  // the grid lies over what is behind it, and under the SDF where the SDF is nearer
  float gridCover = gridDepth < meshDepth ? floorGrid.a : 0.0;
  vec4 sdf = blank > 0.5 ? vec4(0.0) : exact.y >= 0.0 ? premultiplied(exact) : accumAt(vUV);
  // Wireframe fills the surface with the background, hiding what lies behind it; X-ray (wire.z) shows all through it
  if (wireframe) sdf = wire.z > 0.5 ? vec4(0.0) : vec4(behind * sdf.a, sdf.a);
  bool shown = sdf.a > 0.0 && (m.z < 0.5 || m.w < meshDepth);
  bool gridFront = !shown || m.z < 0.5 || (gridBehind < 0.5 && gridDepth < m.w) || (wireframe && wire.z > 0.5);
  if (!gridFront) colour = vec4(mix(colour.rgb, floorGrid.rgb, gridCover), 1.0);
  if (shown) colour = vec4(colour.rgb * (1.0 - sdf.a) + sdf.rgb, 1.0);
  if (gridFront) colour = vec4(mix(colour.rgb, floorGrid.rgb, gridCover), 1.0);
  vec4 o = overlayAt(targeted(m.z) ? m.w : 3e38, meshDepth);
  colour = vec4(mix(colour.rgb, o.rgb, o.a), 1.0);
  if (shown) {
    if (m.z > 0.5 && m.z == hovered) {
      float grey = dot(colour.rgb, vec3(0.299, 0.587, 0.114));
      colour = vec4(mix(vec3(grey), colour.rgb, 1.8) * 1.5, 1.0);
    }
  }
  if (wireframe) {
    ivec2 q = ivec2(vUV * view);
    vec4 c = surfaceAt(q);
    if (c.z > 0.5 && (c.w < meshDepth || wire.z > 0.5)) {
      vec3 ink = picked(c.z, true) > 0.5 ? vec3(${Br}) : picked(c.z, false) > 0.5 ? vec3(${Nr}) : vec3(0.85);
      colour = vec4(mix(colour.rgb, ink, max(wires(q, c), contour * 0.45)), 1.0);
    }
    if (hiddenOn > 0.5) {
      vec4 hidden = hiddenOutline(vUV, q);
      colour = vec4(mix(colour.rgb, hidden.rgb, hidden.a * 0.9), 1.0);
    }
  }
  if (!wireframe && (shading < 1.5 || selectionShown > 0.5)) {
    colour = mix(colour, vec4(${Nr}, 1.0), outlineAt(vUV, false));
    colour = mix(colour, vec4(${Br}, 1.0), outlineAt(vUV, true));
  }
  gl_FragColor = colour;
#endif
}`}};function ww({B:e,scene:t,camera:n,settings:o,light:a=new e.Vector3(0,1,0),ops:s=Object.keys(nt),size:r,own:i=!0,refines:l=!0,edges:u=()=>!0,temporal:c=()=>!1,warm:d=()=>!1,volume:h=()=>!1,pbr:f=()=>!1,pbrReady:p=()=>!0}){const{Matrix:v,EffectRenderer:m,EffectWrapper:g,PostProcess:x,ShaderStore:_,ShaderLanguage:k,Constants:b,Camera:z,Vector3:O,Viewport:D}=e,S=t.getEngine(),E=_w[S.isWebGPU?"wgsl":"glsl"],C=S.isWebGPU?k.WGSL:k.GLSL,y=new m(S),A=new D(0,0,1,1);let M=A;y.setViewport=()=>S.setViewport(M);let F=null;const $=()=>F??r();let W=!1,B=null;const T=()=>{const R=n.getProjectionMatrix().m.slice(),Y=S.getAspectRatio(n,!0);return n.mode===z.PERSPECTIVE_CAMERA&&(n.fovMode===z.FOVMODE_VERTICAL_FIXED?R[0]=R[5]/Y:R[5]=R[0]*Y),{inverse:n.getViewMatrix().multiply(v.FromArray(R)).invert(),lens:R}},V=(R,Y,fe=!0,ge=r())=>{B=T(),F=ge,M=fe instanceof D?fe:fe?new D(0,0,ge.width/Y.width,ge.height/Y.height):A,y.render(R,Y),M=A,F=null},q=S.isWebGPU?_.ShadersStoreWGSL:_.ShadersStore,N=R=>{let Y=2166136261;for(let ge=0;ge<R.length;ge++)Y=Math.imul(Y^R.charCodeAt(ge),16777619);const fe=`sdf${(Y>>>0).toString(36)}${R.length.toString(36)}`;return q[`${fe}FragmentShader`]??=R,fe},H=R=>{const Y=new g({engine:S,shaderLanguage:C,...R,fragmentShader:N(R.fragmentShader),useShaderStore:!0});return Y.stored=Y.options.fragmentShader,Y},J=R=>{const{effect:Y}=R;if(R.onApplyObservable.clear(),R.onEffectCreatedObservable.clear(),Y&&!Y.isReady())return Y.executeWhenCompiled(()=>J(R));setTimeout(()=>{Y?.dispose(),(!Y||Y._isDisposed)&&delete q[`${R.stored}FragmentShader`]},cw)},re=(R,Y,fe=!1,ge=!1)=>{const Te=H({name:fe?"sdfBake":ge?"sdfLight":"sdfMarch",fragmentShader:E.march(R,Y,fe,ge),uniformNames:[...b0],samplerNames:[...ge?hw:Z?x0:[...x0,"meshDepth"]],shaderLanguage:C});return Te.onApplyObservable.add(()=>Wa(Te.effect)),Te.sdf=R,Te},Z=!S.isWebGPU,ue=R=>R.light??=re(R.sdf,void 0,!1,!0),ie=R=>!!R?.effect?.isReady()&&R.compiled!==!1,te=()=>o().shading==="rendered"&&f(),de=()=>te()&&p()&&(!Z||!!Pe?.general&&ie(ue(Pe.general))),ke=R=>[R.getTypeID(),R.getAbsolutePosition().asArray(),R.direction?.asArray()??[],R.radius].join(),Ie=()=>t.lights.filter(R=>R.isEnabled()&&R.shadowEnabled&&rw.has(R.getTypeID())).slice(0,4),$e=R=>{const Y=()=>{const ge=R.effect?.getPipelineContext();return!ge?.program||ge.isReady};if(R?.light&&$e(R.light),!R||Y())return R&&J(R);const fe=setInterval(()=>Y()&&(clearInterval(fe),J(R)),250)};let De=new Set(Kx(s));const Oe=R=>{const Y=hh(E.target,E.library,De,{cells:!0,count:R in iu});return{debug:R,sdf:Y,general:re(Y,R),bake:null,own:null,ownOf:null,tried:null,since:0,trusted:null,checking:null}},K=R=>{$e(R?.general),$e(R?.bake),$e(R?.own)};let le=0;const me=({label:R,...Y},fe)=>re(ph(E.target,E.library,ye,{cells:!0,count:fe in iu,...Y}),fe),_e=typeof i=="function"?i:()=>i;function He(R){if(_e()&&!(!S.isWebGPU&&te()&&!de()&&R.tried!==xe))if(R.ownOf!==xe&&($e(R.own),R.own=R.ownOf=null),R.tried!==xe&&ie(R.general)&&ye.length<=_f){const Y=R.own=me(dl[le],R.debug);R.ownOf=R.tried=xe,R.since=performance.now(),S.isWebGPU&&(Y.compiled=!1,ew(S)(Y.effect,R.general.effect).then(fe=>{Y.compiled=fe,fe&&t.onNeedsRedrawObservable?.notifyObservers?.(!0)}))}else R.own&&R.own.compiled!==!1&&!ie(R.own)&&performance.now()-R.since>Gp&&($e(R.own),R.own=R.ownOf=null)}let Pe=Oe(),he=null,xe="",ye=null,Re=null,be=null,Ae=null,Le=null,ot=0,ut=!1,dt=!0,ft=S.isWebGPU?Vp(S._device):null;const ve=ft&&Math.min(S._device.limits.maxTextureDimension2D,Math.floor(S._device.limits.maxStorageBufferBindingSize/16/Xo)),Be=(R,Y)=>(ft.destroy(),ft=Vp(S._device,{rows:R,depth:Y}));let je=null;function Je(R,Y,fe){je||(je=new Worker(new URL("/sdf-editor/assets/prune.worker-B3ZYhAEZ.js",import.meta.url),{type:"module"}),je.onmessage=({data:Te})=>{Te.id===ot&&(ne(Te.cells),dt=!0,an="")});const ge=Object.fromEntries(Object.entries(R).filter(([,Te])=>typeof Te!="function"));je.postMessage({id:fe,program:ge,options:{region:Y}})}let pt=null;function Ot(R,Y){const fe=R.bound??pw,ge=++ot;if(Y&&ft&&iw(pt,R)){ft.patch(R,lw(pt,R),{region:fe,into:be._hardwareTexture.underlyingResource}),pt=R,an="",ft.needed().then(Te=>Te>1&&ge===ot&&!ut&&(pt=null,Ot(R,Y)),()=>{});return}pt=null,dt=R.length<=_f,dt||(Ae??=X(1),S.updateRawTexture(Ae,vf(R.length),b.TEXTUREFORMAT_RGBA_INTEGER,!1,null,b.TEXTURETYPE_UNSIGNED_INTEGER)),!Y&&dt||R.lipschitz>=Il?(dt=!0,ne(vf(R.length))):ft?Nt(R,fe,ge):(ne(vf(R.length)),Je(R,fe,ge))}function Nt(R,Y,fe){be?.height!==ft.texture.height&&(be=yt(ft.texture.height)),Le=null,ft.build(R,{region:Y,into:be._hardwareTexture.underlyingResource}),ft.needed().then(ge=>{if(fe!==ot||ut)return;if(ge<=1)return dt=!0,pt=R,an="";const Te=Math.ceil(ft.rows*ge*1.1/64)*64;if(Te<=ve)return Nt(R,Y,fe,Be(Te,ft.depth));if(ft.depth>0)return Nt(R,Y,fe,Be(ft.rows,ft.depth-1));Je(R,Y,fe)},()=>{})}function yt(R){return be?.dispose(),X(R)}function X(R){return S.createRawTexture(null,Xo,R,b.TEXTUREFORMAT_RGBA_INTEGER,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,null,b.TEXTURETYPE_UNSIGNED_INTEGER)}let U=null;function ne(R){Le=R;const Y=2**Math.ceil(Math.log2(R.length/4/Xo));be?.height!==Y&&(be=yt(Y)),U?.length!==4*Xo*be.height&&(U=new Uint32Array(4*Xo*be.height)),U.set(R),U.fill(0,R.length),S.updateRawTexture(be,U,b.TEXTUREFORMAT_RGBA_INTEGER,!1,null,b.TEXTURETYPE_UNSIGNED_INTEGER)}let ce=null,Fe=null,vt=[];function Gt(R,Y){const fe=[R,Pe.general].map(ue).find(ie);return fe?(Cn=!0,V(fe,Y),Cn=!1,!0):!1}let st=null,Me=!1,Ze=null,tt=!1,zt=null,Cn=!1,Rn="",bn=[],Nn=!1,Gn=!0,Pn=!1,Tt=0,xt=null,Mt="",_t=0,Fn=!1,dn=[0,0],$n=0,an="",xn=0,j=null;const Ee=()=>o().occluded!==!1&&S.getCaps().textureFloatRender,qe=()=>de()&&S.getCaps().textureFloatRender?t.meshes.filter(R=>R.receiveShadows&&!R.metadata?.sdfSurface&&R.isEnabled()&&R.isVisible):[];let rt=null;function Ct(R,{prune:Y=!0}={}){if(ut)return;ye=u3(hr(R),ye),ta=performance.now();const{width:fe,height:ge,data:Te}=Lv(ye);!Re||Re.height!==ge?(Re?.dispose(),Re=S.createRawTexture(Te,fe,ge,b.TEXTUREFORMAT_RGBA,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,null,b.TEXTURETYPE_FLOAT)):S.updateRawTexture(Re,Te,b.TEXTUREFORMAT_RGBA,!1,null,b.TEXTURETYPE_FLOAT),_s(ye),xe=ye.structure,[...ye.ops].every(Ve=>De.has(Ve))||(De=new Set([...De,...ye.ops]),K(Pe),K(he),Pe=Oe(),he=null),Ot(ye,Y),Gn=!0,an="",So++}r??=()=>({width:S.getRenderWidth(!0),height:S.getRenderHeight(!0)});const St=r;r=()=>{const R=St(),Y=dt?1:Math.sqrt(_f/ye.length);return Y>=1?R:{width:Math.max(1,Math.floor(R.width*Y)),height:Math.max(1,Math.floor(R.height*Y))}};function Ut(){const{width:R,height:Y}=r();if(ce&&ce.width>=R&&ce.height>=Y)return;const fe=Math.max(R,l?S.getRenderWidth(!0):0,ce?.width??0),ge=Math.max(Y,l?S.getRenderHeight(!0):0,ce?.height??0);for(const Ve of[ce,Fe,st,Ze,zt,...vt,...bn])Ve?.dispose();Ze=zt=null;const Te=()=>S.createRenderTargetTexture({width:fe,height:ge},Un());Et=()=>{const Ve=Un(),mt=(Z?[0,1]:[0,1,2,3]).map(()=>Ve.type);return S.createMultipleRenderTarget({width:fe,height:ge},{types:mt,formats:mt.map(()=>Ve.format),samplingModes:mt.map(()=>Ve.samplingMode),generateMipMaps:!1,generateDepthBuffer:!1,textureCount:mt.length},!0)},ce=Et(),Fe=l?Te():S.createRenderTargetTexture({width:1,height:1},Un()),l&&(st=Et(),vt=[Te(),Te()],bn=[Te(),Te()]),Gn=!0,an=""}let Et=null;const Un=()=>({...S.isWebGPU?{type:b.TEXTURETYPE_FLOAT,format:b.TEXTUREFORMAT_RGBA}:{type:b.TEXTURETYPE_UNSIGNED_INTEGER,format:b.TEXTUREFORMAT_RGBA_INTEGER},samplingMode:b.TEXTURE_NEAREST_SAMPLINGMODE,generateDepthBuffer:!1,generateMipMaps:!1}),Zn=()=>{const R=o();return[n.getViewMatrix().asArray().join(),n.getProjectionMatrix().asArray().join(),R.epsilon,R.adaptive_epsilon,R.max_steps,R.max_dist,R.relax,R.debug,R.slice,R.shading,JSON.stringify(R.world),a.asArray().join(),Qt()?.name,de()?Ie().map(ke).join(";"):""].join("|")},ya=()=>`${Zn()}|${o().ao_samples}|${o().ao_every??1}|${oa()}|${de()}`;let Kn=null,ea=null,Oo=[0,0,0,1],yo=!1,bo=null,xo=null,so=null,Eo=0,ta=0,_o=null,fo=null;const wo=gw(S.isWebGPU),qo=()=>S.isWebGPU?_o:Kn?.texture,Po=()=>ea??=S.isWebGPU?S.createRawTexture3D(new Uint16Array(1),1,1,1,b.TEXTUREFORMAT_R,!1,!1,b.TEXTURE_BILINEAR_SAMPLINGMODE,null,b.TEXTURETYPE_HALF_FLOAT):S.createRenderTargetTexture({width:1,height:1},Un()).texture,na=()=>!!(h()&&ye?.bound&&!(jt(Pe)&&_e())&&(o().debug??"none")==="none"),oa=()=>na()&&bo===ye,Ua=()=>S.isWebGPU?{type:b.TEXTURETYPE_HALF_FLOAT,format:b.TEXTUREFORMAT_R,samplingMode:b.TEXTURE_NEAREST_SAMPLINGMODE,generateDepthBuffer:!1,generateMipMaps:!1}:Un(),ba=()=>Pe.bake??=re(Pe.sdf,void 0,!0);function xa(){if(fo&&(ja(),bo=fo,fo=null),!(!na()||bo===ye||fo===ye||!ie(ba()))&&!(performance.now()-ta<mw)){if(xo!==ye){const[R,Y,fe,ge]=ye.bound;Oo=[R-ge,Y-ge,fe-ge,2*ge/(Zt-1)],xo=ye,Eo=0}Kn??=S.createRenderTargetTexture(wo,Ua()),yo=!0,V(ba(),Kn,new D(0,Eo/wf,1,1/wf),wo),yo=!1,!(++Eo<wf)&&(xo=null,S.isWebGPU?fo=ye:bo=ye)}}function ja(){_o??=S.createRawTexture3D(null,Zt,Zt,Zt,b.TEXTUREFORMAT_R,!1,!1,b.TEXTURE_BILINEAR_SAMPLINGMODE,null,b.TEXTURETYPE_HALF_FLOAT);const R=S._device,Y=R.createCommandEncoder(),fe=Kn.texture._hardwareTexture.underlyingResource,ge=_o._hardwareTexture.underlyingResource;for(let Te=0;Te<Zt;Te++)Y.copyTextureToTexture({texture:fe,origin:{x:Te%Da*Zt,y:Math.floor(Te/Da)*Zt}},{texture:ge,origin:{x:0,y:0,z:Te}},[Zt,Zt,1]);R.queue.submit([Y.finish()])}let _a="",So=0;function Wa(R){const Y=o(),fe=n.getWorldMatrix();R.setMatrix("camInverse",B.inverse);const{lens:ge}=B,Te=[((n.orthoRight??0)-(n.orthoLeft??0))/2,((n.orthoTop??0)-(n.orthoBottom??0))/2],Ve=n.mode===z.ORTHOGRAPHIC_CAMERA?n.globalPosition.subtract(O.TransformNormal(O.Right(),fe).normalize().scale(ge[12]*Te[0])).subtract(O.TransformNormal(O.Up(),fe).normalize().scale(ge[13]*Te[1])):n.globalPosition;R.setVector3("camPosition",Ve),R.setVector3("camForward",O.TransformNormal(O.Forward(),fe).normalize()),R.setVector3("camRight",O.TransformNormal(O.Right(),fe).normalize()),R.setVector3("camUp",O.TransformNormal(O.Up(),fe).normalize()),R.setFloat("ortho",n.mode===z.ORTHOGRAPHIC_CAMERA?1:0),R.setFloat2("orthoHalf",((n.orthoRight??0)-(n.orthoLeft??0))/2,((n.orthoTop??0)-(n.orthoBottom??0))/2),R.setFloat("near",n.minZ),R.setFloat("far",Y.max_dist),R.setFloat("eps",Y.epsilon);const mt=n.mode===z.ORTHOGRAPHIC_CAMERA?(n.orthoTop??0)-(n.orthoBottom??0):2*Math.tan(n.fov/2);R.setFloat("pixel",Y.adaptive_epsilon?mt/$().height:0),R.setFloat("steps",Y.max_steps),R.setFloat("relax",Y.relax??1),R.setFloat("lipschitz",ye?.lipschitz<Il?Math.max(1,ye.lipschitz):1),R.setFloat("aoSamples",Y.ao_samples??16);const Ft=Y.ao_every??1;R.setFloat("aoEvery",Ft),R.setFloat("aoPhase",(Ft-1)/2),R.setVector3("light",a),R.setFloat4("slice",...Y.slice??yw),R.setFloat2("jitter",...dn),wa(R,vg),R.setFloat("shadows",Y.shading==="rendered"&&!de()?sw:0),R.setFloat("pbr",de()?1:0);const mn=new Float32Array(16),rn=[0,0,0,0];de()&&Ie().forEach((_n,wn)=>{const tn=_n.getTypeID()!==gg,Xn=tn?_n.getAbsolutePosition():(_n.transformedDirection??_n.direction).scale(-1);mn.set([Xn.x,Xn.y,Xn.z,tn?2:1],4*wn),rn[wn]=_n.radius}),R.setMatrix("rays",v.FromArray(mn)),R.setFloat4("raySizes",...rn),R.setFloat("raySteps",y0),R.setFloat("meshShadow",tt?1:0),Cn&&(R._bindTexture("sdfHit",ce.textures[0]),R._bindTexture("sdfHitSurface",ce.textures[1])),(Cn||!Z)&&(rt??=S.createRawTexture(new Float32Array(4),1,1,b.TEXTUREFORMAT_RGBA,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,null,b.TEXTURETYPE_FLOAT),R._bindTexture("meshDepth",tt?j.getDepthMap().getInternalTexture():rt)),R.setFloat("thick",de()?(ye?.slots??[]).reduce((_n,wn,tn)=>wn.subSurface?.isTranslucencyEnabled||wn.subSurface?.isRefractionEnabled?_n+2**tn:_n,0):0),R.setFloat("rim",Y.rim??aw),R.setFloat("refine",Fn||W?1:0),R.setFloat("warm",d()?1:0),R.setFloat2("region",$().width,$().height),R.setFloat2("baseRegion",r().width,r().height),R._bindTexture("sdfBase",(Fn||W?ce:Fe).texture);const vn=ye.bound;R.setFloat4("bound",...vn?[vn[0],vn[1],vn[2],vn[3]+Y.epsilon]:[0,0,0,3e38]),R._bindTexture("sdfProgram",Re),R.setFloat("volume",yo?-1:oa()?1:0),R.setFloat4("volumeBox",...Oo),R._bindTexture("sdfVolume",!yo&&qo()||Po()),R._bindTexture("sdfCells",dt?be:Ae)}function wa(R,Y){const fe=o();R.setFloat("shading",tw[fe.shading]??0);const ge=fe.world??nw;for(const Te of Y)g0.has(Te)?R.setVector3(Te,new O(...ge[Te])):R.setFloat(Te,ge[Te])}function Qt(){const R=o().debug??"none";R!=="none"&&he?.debug!==R&&(K(he),he=Oe(R));const Y=R==="none"?Pe:he;He(Y),ie(Y.own)&&ie(Y.general)&&Y.checking!==xe&&Ha(Y);const fe=jt(Y)&&_e()?Y.own:ie(Y.general)?Y.general:null;return fe&&{w:fe,name:`${R} ${fe===Y.own?"own":"general"}`}}const jt=R=>ie(R.own)&&R.trusted===xe;let en="none yet";async function Wt(R){const Y=S.createRenderTargetTexture(fa,Un()),fe=dn;dn=[0,0],V(R,Y,!1,fa),dn=fe;const ge=await zo(Y.texture,0,0,fa.width,fa.height);return Y.dispose(),ge}async function aa(){if(!ie(Pe.general))return[["interpreter","not ready"]];const R=await Wt(Pe.general),Y=[];for(const fe of dl){const ge=me(fe),Te=performance.now();for(;!ie(ge)&&!ge.effect?.getCompilationError?.()&&performance.now()-Te<Gp;)await new Promise(mt=>setTimeout(mt,50));const Ve=ge.effect?.getCompilationError?.();Y.push([fe.label,ie(ge)?`${Wp(R,await Wt(ge))} of ${fa.width*fa.height} pixels differ`:Ve?`failed to compile: ${Ve.slice(0,120)}`:"not made in time"]),$e(ge)}return Y}async function Ha(R){R.checking=xe;const Y=xe,[fe,ge]=await Promise.all([Wt(R.general),Wt(R.own)]);if(R.ownOf!==Y||!fe||!_e())return;const Te=Wp(fe,ge),Ve=Te>bw*fa.width*fa.height,mt=Ve&&le<dl.length-1;en=`${dl[le].label}: ${Te} of ${fa.width*fa.height} pixels differ${Ve?mt?`, trying ${dl[le+1].label}`:": the interpreter draws":""}`,mt&&(le++,R.tried=R.checking=null),!Ve&&(R.trusted=Y,an="")}function Sa(R=!1){if(!ye)return;Ta(o().selection??uw),sa(Vn.debug,Ee()),Ut();const Y=Zn();Y!==_a&&So++,_a=Y;const fe=ya(),{width:ge,height:Te}=r(),Ve=`${fe}|${ge}|${Te}`;if(Ve===an&&!R)return so&&xa(),++Ka>=vw&&vs();Ka=0;const mt=Qt();if(!mt)return;so=mt,xa(),sa(o().debug??"none",Ee());const Ft={width:S.getRenderWidth(!0),height:S.getRenderHeight(!0)},mn=ge<Ft.width||Te<Ft.height,rn=l&&mn&&c()&&(o().debug??"none")==="none"&&ho.effect.isReady(),vn=fe.slice(fe.indexOf("|",fe.indexOf("|")+1));(vn!==Mt||!Nn)&&(Gn=!0),Mt=vn,Pn=rn&&!Gn,Tt=Pn?Tt+1:0,dn=Pn?[(2*pc(1+Tt%16,2)-1)/ge,(2*pc(1+Tt%16,3)-1)/Te]:[0,0],V(mt.w,ce),Z&&de()&&(o().debug??"none")==="none"&&Gt(mt.w,zt??=Et());const _n=dn;dn=[0,0],l&&Qa(1),Nn=rn,rn&&gs(_n),Me=l&&u()&&mn&&(o().debug??"none")==="none",Me&&(W=!0,V(mt.w,st,!0,Ft),W=!1),_t=0,an=Ve,$n++}let Ka=0;function vs(){const R=o();if(!l||!dt||_t>=(R.samples??0)||(R.debug??"none")!=="none")return;const Y=Qt();if(!Y)return;_t++;const{width:fe,height:ge}=r();dn=[(2*pc(_t,2)-1)/fe,(2*pc(_t,3)-1)/ge],Fn=!0,V(Y.w,Fe),Fn=!1,Qa(1/(_t+1))}const $o=H({name:"sdfAccumulate",fragmentShader:E.accumulate,uniformNames:["weight","region"],samplerNames:["sdfBase","sdfSample","sdfPrevious"]});let Xa=1;$o.onApplyObservable.add(()=>{const R=$o.effect;R.setFloat("weight",Xa),R.setFloat2("region",r().width,r().height),R._bindTexture("sdfBase",ce.texture),R._bindTexture("sdfSample",Fe.texture),R._bindTexture("sdfPrevious",vt[0].texture)});const ho=H({name:"sdfResolve",fragmentShader:E.resolve,uniformNames:[...dw],samplerNames:["sdfMarch","sdfHistory"]});let Ya=null;ho.onApplyObservable.add(()=>{const R=ho.effect,Y=n.getTransformationMatrix();R.setFloat2("region",r().width,r().height),R.setFloat2("view",S.getRenderWidth(!0),S.getRenderHeight(!0)),R.setFloat2("jitter",...Ya),R.setMatrix("eyeInverse",Y.clone().invert()),R.setVector3("eye",n.globalPosition),R.setVector3("eyeForward",O.TransformNormal(O.Forward(),n.getWorldMatrix()).normalize()),R.setMatrix("previous",xt??Y),R.setFloat("fresh",Gn||!xt?1:0),R._bindTexture("sdfMarch",ce.texture),R._bindTexture("sdfHistory",bn[0].texture)});function gs(R){Ya=R,V(ho,bn[1],!0,{width:S.getRenderWidth(!0),height:S.getRenderHeight(!0)}),bn.reverse(),xt=n.getTransformationMatrix().clone(),Gn=!1}function Qa(R){$o.effect.isReady()&&(Xa=R,V($o,vt[1]),vt.reverse())}q.sdfComposeFragmentShader=E.compose;const Za=({debug:R,over:Y})=>[Y?"#define SDF_OVER":"",R==="none"?"":"#define SDF_DEBUG"].join(`
`),Io=new x("sdfCompose","sdfCompose",{uniforms:[...fw],samplers:["sceneDepth","sdfMarch","sdfAccum","sdfEdges","sdfSelection","sdfHidden","sdfFrames"],size:1,camera:n,engine:S,shaderLanguage:C,defines:Za({debug:"none",over:!0})});let Vn={debug:"none",over:!0};function sa(R,Y){const fe=qe().length>0;(Y||fe)&&!j&&(j=t.enableDepthRenderer(n,!1,!0,void 0,!0),j.getDepthMap().renderListPredicate=ge=>!ge.metadata?.sdfSurface&&(Ja?.has(ys(ge))??!0)),j&&(j.enabled=eo&&(Y||fe)),!(R===Vn.debug&&Y===!Vn.over)&&(Vn={debug:R,over:!Y},Io.updateEffect(Za(Vn)))}let Ja=null;const ys=R=>{for(let Y=R;Y;Y=Y.parent)if(Y.metadata?.sdfNode)return Y.metadata.sdfNode},bs=["none","gap","sdf","mesh"];let Do=0;function ka(R){const Y=bs.indexOf(R?.metric);return Y<1?[0,0,0,0,0]:(R.auto&&performance.now()>Do&&za(R),[Y,R.opacity,Y===1?R.band:0,R.lo,R.hi])}async function za(R){Do=1/0;try{const Y=R.metric,fe=Y==="gap",{width:ge,height:Te}=r(),Ve=Y!=="sdf"?j?.getDepthMap():null,[mt,Ft]=await Promise.all([zo(ce.texture,0,0,ge,Te),Ve?.readPixels()]),{width:mn,height:rn}=Ve?Ve.getSize():{},vn=Ft?Ft.length/(mn*rn):0,_n=new Set(o().selection?.target),wn=[];for(let Yn=0;Yn<Te;Yn+=8)for(let mo=0;mo<ge;mo+=8){const ia=4*(Yn*ge+mo),la=_n.has(mt?.[ia+2])?mt[ia+3]:1/0,ca=Ft?Ft[vn*(Math.floor(Yn/Te*rn)*mn+Math.floor(mo/ge*mn))]:1/0,ua=fe?Math.abs(ca-la):Y==="sdf"?la:ca;ua<1e7&&wn.push(ua)}if(!wn.length||!R.auto||R.metric!==Y)return;wn.sort((Yn,mo)=>Yn-mo);const tn=Yn=>wn[Math.floor(Yn*(wn.length-1))],[Xn,po]=fe?[-Math.max(tn(.95),1e-6),Math.max(tn(.95),1e-6)]:[tn(.02),Math.max(tn(.98),tn(.02)+1e-6)];Object.assign(R,{lo:Xn,hi:po,band:fe?po/20:0,scale:fe?[3*Xn,3*po]:[Math.max(0,2*Xn-po),2*po-Xn]})}finally{Do=performance.now()+250}}const es=()=>o().max_steps*(Vn.debug==="nodes"?ye.nodes:1);Io.onApplyObservable.add(R=>{Vn.debug!=="none"&&R.setFloat("debugScale",es()),R.setFloat("selected",o().selected??0),R.setFloat2("region",r().width,r().height),R.setFloat2("view",S.getRenderWidth(!0),S.getRenderHeight(!0)),R.setFloat2("accumRegion",...Nn?[S.getRenderWidth(!0),S.getRenderHeight(!0)]:[r().width,r().height]),R.setFloat("blank",de()?1:0),R.setFloat("selectionShown",o().rendered_selection===!1?0:1);const[Y,...fe]=ka(o().overlay);R.setFloat("overlayMetric",Y),Ja=Y?o().selection?.targetMeshes:null,R.setFloat4("overlay",...fe),R.setVector3("gapBelow",new O(...o().overlay?.below??[1,.55,0])),R.setVector3("gapAbove",new O(...o().overlay?.above??[0,.8,.75])),R.setFloat("edges",Me&&dt?1:0);const ge=n.getWorldMatrix();R.setMatrix("eyeInverse",n.getTransformationMatrix().clone().invert()),R.setVector3("eye",n.globalPosition),R.setVector3("eyeForward",O.TransformNormal(O.Forward(),ge).normalize()),R.setFloat("gridAxis",Ma(ge)),R.setFloat("gridBehind",Bo(ge)?1:0),R.setFloat("grid",o().grid===!1?0:1),R.setVector3("background",new O(...ow));const Te=o().wireframe??{};R.setFloat4("wire",Te.contour??.25,Math.cos((Te.crease??30)*Math.PI/180),Te.xray===!1?0:1,Te.outlines===!1?0:1),wa(R,mg),R.setFloat("hovered",xn),R.setFloat("outline",(o().outline??4)*r().width/S.getRenderingCanvas().clientWidth),Vn.over||R.setTexture("sceneDepth",j.getDepthMap()),R._bindTexture("sdfMarch",ce?.texture),R._bindTexture("sdfAccum",(Nn?bn[0]:vt[0])?.texture),R._bindTexture("sdfEdges",st?.texture),R._bindTexture("sdfSelection",Jn),R._bindTexture("sdfFrames",ko);const Ve=o().hidden?.();R.setFloat("hiddenOn",Ve?1:0),R._bindTexture("sdfHidden",Ve??ce?.texture)});let ko=null;const xs=[1,0,0,0,0,1,0,0,0,0,1,0];function _s({shapes:R,texels:Y}){const fe=Math.max(1,Math.ceil((Math.max(0,...R.map(Te=>Te.id))+1)/ln)),ge=new Float32Array(12*ln*fe);for(const{id:Te,affine:Ve}of R)ge.set(Ve>=0?Y.subarray(Ve,Ve+12):xs,12*Te);ko?.height===fe?S.updateRawTexture(ko,ge,b.TEXTUREFORMAT_RGBA,!1,null,b.TEXTURETYPE_FLOAT):(ko?.dispose(),ko=S.createRawTexture(ge,3*ln,fe,b.TEXTUREFORMAT_RGBA,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,null,b.TEXTURETYPE_FLOAT))}let Jn=null,ts=null;function Ta(R){if(Jn&&R===ts)return Jn;ts=R;const{ids:Y=[],active:fe=[],target:ge=[]}=R,Te=Math.max(1,Math.ceil((Math.max(0,...Y,...fe,...ge)+1)/ln)),Ve=new Float32Array(4*ln*Te);for(const mt of Y)Ve[4*mt]=1;for(const mt of fe)Ve[4*mt]=2;for(const mt of ge)Ve[4*mt+1]=1;return Jn?.height===Te?S.updateRawTexture(Jn,Ve,b.TEXTUREFORMAT_RGBA,!1,null,b.TEXTURETYPE_FLOAT):(Jn?.dispose(),Jn=S.createRawTexture(Ve,ln,Te,b.TEXTUREFORMAT_RGBA,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,null,b.TEXTURETYPE_FLOAT)),Jn}function Ma(R){if(!Bo(R))return 1;const Y=O.TransformNormal(O.Forward(),R).normalize().asArray().map(Math.abs);return Y.indexOf(Math.max(...Y))}function Bo(R){return n.mode===z.ORTHOGRAPHIC_CAMERA&&Math.max(...O.TransformNormal(O.Forward(),R).normalize().asArray().map(Math.abs))>.999}let eo=!0;const ns=t.onBeforeRenderObservable.add(()=>eo&&Sa()),os=t.onAfterRenderTargetsRenderObservable.add(()=>{const R=qe();if(!eo||!R.length||!j?.enabled||!so||!ce||!an)return;const Y=`${$n}|${R.map(ge=>ge.getWorldMatrix().asArray().join()).join(";")}`;if(Y===Rn)return;Ze??=Et(),tt=!0;const fe=Z?Gt(so.w,Ze):(V(so.w,Ze),!0);tt=!1,fe&&(Rn=Y),t._bindFrameBuffer(n,!1)}),ra=[];async function ws(R,Y,fe,ge,Te){const Ve=S._device,mt=Math.ceil(16*ge/256)*256,Ft=mt*Te,mn=ra.findIndex(tn=>tn.size>=Ft),rn=mn>=0?ra.splice(mn,1)[0]:Ve.createBuffer({size:Ft,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});S.flushFramebuffer();const vn=Ve.createCommandEncoder();vn.copyTextureToBuffer({texture:R._hardwareTexture.underlyingResource,origin:{x:Y,y:fe}},{buffer:rn,bytesPerRow:mt},[ge,Te,1]),Ve.queue.submit([vn.finish()]);try{await rn.mapAsync(GPUMapMode.READ,0,Ft)}catch{return rn.destroy(),null}const _n=new Float32Array(rn.getMappedRange(0,Ft)),wn=new Float32Array(4*ge*Te);for(let tn=0;tn<Te;tn++)wn.set(_n.subarray(tn*mt/4,tn*mt/4+4*ge),4*ge*tn);return rn.unmap(),ra.push(rn),wn}async function zo(R,Y,fe,ge,Te){if(S.isWebGPU)return ws(R,Y,fe,ge,Te);const Ve=S._gl,mt=Ve.createFramebuffer();Ve.bindFramebuffer(Ve.FRAMEBUFFER,mt),Ve.framebufferTexture2D(Ve.FRAMEBUFFER,Ve.COLOR_ATTACHMENT0,Ve.TEXTURE_2D,R._hardwareTexture.underlyingResource,0);const Ft=new Uint32Array(4*ge*Te),mn=S._readPixelsAsync(Y,fe,ge,Te,Ve.RGBA_INTEGER,Ve.UNSIGNED_INT,Ft)?.then(()=>new Float32Array(Ft.buffer));return Ve.bindFramebuffer(Ve.FRAMEBUFFER,S._currentFramebuffer),Ve.deleteFramebuffer(mt),mn}let Ca=!1;async function as(){if(o().transforming&&(xn=0),!(Ca||!ce||o().transforming)){Ca=!0;try{xn=await Ra(t.pointerX,t.pointerY)??xn}finally{Ca=!1}}}const Ra=async(R,Y)=>(await Aa(R,Y))?.id;async function Aa(R,Y){if(!ce)return;const{width:fe,height:ge}=r(),Te=S.getRenderingCanvas(),Ve=Math.min(fe-1,Math.max(0,Math.floor(R*fe/Te.clientWidth))),mt=Math.min(ge-1,Math.max(0,Math.floor(ge-1-Y*ge/Te.clientHeight))),Ft=await zo(ce.texture,Ve,mt,1,1);return Ft&&{id:Ft[2],depth:Ft[3]}}const sn=t.onPointerObservable.add(()=>as());return{setTree:Ct,march:Sa,pickAt:Ra,hitAt:Aa,setEnabled(R){R!==eo&&(eo=R,j&&(j.enabled=R&&!Vn.over),R?n.attachPostProcess(Io):n.detachPostProcess(Io))},hovered:()=>xn,async idPicture(){if(!ce)return null;const{width:R,height:Y}=r(),fe=await zo(ce.texture,0,0,R,Y);if(!fe)return null;const ge=new Uint32Array(R*Y);for(let Te=0;Te<Y;Te++)for(let Ve=0;Ve<R;Ve++)ge[(Y-1-Te)*R+Ve]=fe[4*(Te*R+Ve)+2];return{width:R,height:Y,ids:ge}},testVariants:aa,marched:()=>ce?.texture??null,size:()=>r(),occluding:()=>!Vn.over,drawing:()=>dt?jt(Pe)&&_e()?"own":ie(Pe.general)?"general":"none":"preparing",debugView:()=>({view:Vn.debug,scale:Vn.debug==="none"?0:es()}),compiled:()=>ie(Pe.general)&&[Pe.own,Pe.bake].every(R=>!R||ie(R)||!!R.effect?.getCompilationError?.()),stats:()=>({marches:$n,texels:ye?.length??0,cells:Le?Le[7]-2:0,pool:Le?Le.length/4-Le[7]:0,shader:jt(Pe)&&_e()?"own":ie(Pe.general)?"interpreter":"compiling",check:en,error:[Pe.own,Pe.general].map(R=>R?.effect?.getCompilationError?.()).find(Boolean)??null,size:r(),edged:Me,resolved:Nn,gpu:{march:ce?.gpuTimeInFrame?.counter.current,light:Z&&de()?zt?.gpuTimeInFrame?.counter.current:void 0,depth:j?.getDepthMap().renderTarget?.gpuTimeInFrame?.counter.current}}),program:()=>ye,gpuTime(){const R=[ce?.gpuTimeInFrame,Me&&st?.gpuTimeInFrame,Z&&de()&&zt?.gpuTimeInFrame,S.gpuTimeInFrameForMainPass].filter(Boolean).map(Y=>Y.counter.current);return R.length>1&&R.every(Number.isFinite)?R.reduce((Y,fe)=>Y+fe,0)/1e6:null},marches:()=>$n,changes:()=>So,surface:()=>{const{width:R,height:Y}=r(),[fe,ge]=[S.getRenderWidth(!0),S.getRenderHeight(!0)];return{on:de()&&!!ce?.textures&&(!Z||!!zt),wanted:eo&&te()&&!!ce?.textures,march:ce?.textures??[],shares:(Z?zt?.textures:ce?.textures?.slice(2))??null,edges:Me&&st?.textures?st.textures:null,scale:[R/fe,Y/ge],view:[fe,ge],slots:ye?.slots??[],lights:Ie(),meshes:de()&&Rn&&Ze?.textures?Ze.textures[Z?0:2]:null}},volume:()=>({texture:Kn,box:Oo,on:oa(),read:(R,Y,fe,ge)=>Kn&&zo(Kn.texture,R,Y,fe,ge)}),refined:()=>_t,pixels:async()=>{const{width:R,height:Y}=r();return{width:R,height:Y,data:await zo(ce.texture,0,0,R,Y)}},dispose(){t.onBeforeRenderObservable.remove(ns),t.onAfterRenderTargetsRenderObservable.remove(os),t.onPointerObservable.remove(sn),Io.dispose(n),j&&(j.enabled=!1),K(Pe),K(he),ut=!0,je?.terminate(),ft?.destroy(),be?.dispose(),Ae?.dispose(),Jn?.dispose(),ko?.dispose();for(const R of[ce,Fe,st,...vt,...bn,Kn,ea,_o])R?.dispose();J(ho);for(const R of ra.splice(0))R.destroy();J($o),Re?.dispose(),y.dispose()}}}const Sw={Matrix:yn,EffectRenderer:q0,EffectWrapper:P0,PostProcess:y2,ShaderStore:n0,ShaderLanguage:Rl,Constants:lo,Camera:Uo,Vector3:pe,Viewport:g2},lu=e=>ww({B:Sw,...e}),{sqrt:kw,sin:lt}=Math;function zw(e,t,n){if(e*e+t*t+n*n>1)return kw(e*e+t*t+n*n)-.8;const o=e,a=t,s=n,r=1,i=-3.02*o+3.08*a+-.29*s+-.71*r,l=1.95*o+.85*a+1.16*s+4.5*r,u=-3.42*o+-2.25*a+-3.74*s+-3.24*r,c=-.6*o+-.24*a+2.89*s+-3.5*r,d=lt(i),h=lt(l),f=lt(u),p=lt(c),v=d,m=h,g=f,x=p,_=-.4*o+-.36*a+2.9*s+7.02*r,k=-3.61*o+3.64*a+-.54*s+-5.41*r,b=3.23*o+-3.91*a+-2.75*s+-1.12*r,z=-.14*o+2.66*a+2.71*s+-7.41*r,O=lt(_),D=lt(k),S=lt(b),E=lt(z),C=O,y=D,A=S,M=E,F=-1.77*o+-3.49*a+3.15*s+-2.07*r,$=-1.28*o+-2.81*a+2.14*s+4.49*r,W=-4.29*o+-.64*a+-3.85*s+5.33*r,B=-3.2*o+2.79*a+1.83*s+-2.17*r,T=lt(F),V=lt($),q=lt(W),N=lt(B),H=T,J=V,re=q,Z=N,ue=-.49*o+-2.87*a+-2.65*s+-3.24*r,ie=.68*o+.78*a+.33*s+-5.9*r,te=3.05*o+3.78*a+.07*s+1.14*r,de=.42*o+-3.41*a+-.64*s+-4.71*r,ke=lt(ue),Ie=lt(ie),$e=lt(te),De=lt(de),Oe=ke,K=Ie,le=$e,me=De,_e=-.34*v+.1*m+.64*g+-.16*x,He=.06*v+-.19*m+-.02*g+.21*x,Pe=-.59*v+-.12*m+-.26*g+.91*x,he=-.76*v+.44*m+.15*g+.15*x,xe=.01*C+.06*y+-.18*A+.33*M,ye=.54*C+-.14*y+.08*A+-.49*M,Re=-.77*C+.43*y+.39*A+-.1*M,be=.11*C+.51*y+.2*A+.19*M,Ae=_e+xe,Le=He+ye,ot=Pe+Re,ut=he+be,dt=.27*H+.18*J+-.14*re+-.13*Z,ft=.22*H+-.17*J+.02*re+-.06*Z,ve=.43*H+.23*J+-.1*re+-.04*Z,Be=.53*H+-.64*J+.16*re+-.36*Z,je=Ae+dt,Je=Le+ft,pt=ot+ve,Ot=ut+Be,Nt=-.13*Oe+1.13*K+-.32*le+.14*me,yt=.29*Oe+.02*K+.04*le+-.03*me,X=-.29*Oe+-.83*K+-.31*le+-.2*me,U=.08*Oe+.32*K+-.16*le+.39*me,ne=je+Nt,ce=Je+yt,Fe=pt+X,vt=Ot+U,Gt=ne+.73,st=ce+-4.28,Me=Fe+-1.56,Ze=vt+-1.8,tt=lt(Gt),zt=lt(st),Cn=lt(Me),Rn=lt(Ze),bn=tt+v,Nn=zt+m,Gn=Cn+g,Pn=Rn+x,Tt=bn,xt=Nn,Mt=Gn,_t=Pn,Fn=-1.11*v+.16*m+-.01*g+-.29*x,dn=.55*v+.15*m+.01*g+.38*x,$n=-.12*v+-.3*m+.31*g+-.04*x,an=-1*v+.31*m+-.42*g+.71*x,xn=.96*C+-.14*y+.02*A+-.06*M,j=-.02*C+.6*y+-.15*A+-.25*M,Ee=.86*C+.44*y+-.49*A+-.03*M,qe=.52*C+.43*y+-.05*A+-.22*M,rt=Fn+xn,Ct=dn+j,St=$n+Ee,Ut=an+qe,Et=.52*H+-.56*J+-.04*re+-.02*Z,Un=.44*H+-.1*J+.55*re+.28*Z,Zn=-.05*H+-.61*J+.32*re+.26*Z,ya=-.11*H+-.4*J+-.07*re+-.49*Z,Kn=rt+Et,ea=Ct+Un,Oo=St+Zn,yo=Ut+ya,bo=.02*Oe+-.59*K+-.06*le+-.12*me,xo=-.32*Oe+0*K+.13*le+-.14*me,so=.06*Oe+-.24*K+-.21*le+.58*me,Eo=-.17*Oe+.6*K+-.27*le+-.55*me,ta=Kn+bo,_o=ea+xo,fo=Oo+so,wo=yo+Eo,qo=ta+-2.24,Po=_o+-3.48,na=fo+-.8,oa=wo+1.41,Ua=lt(qo),ba=lt(Po),xa=lt(na),ja=lt(oa),_a=Ua+C,So=ba+y,Wa=xa+A,wa=ja+M,Qt=_a,jt=So,en=Wa,Wt=wa,aa=.44*v+.05*m+.35*g+.4*x,Ha=-.06*v+-.6*m+.12*g+-.26*x,Sa=-.79*v+.3*m+.02*g+.63*x,Ka=-.46*v+.36*m+.12*g+-.21*x,vs=-.48*C+.11*y+-.25*A+.32*M,$o=.43*C+-.01*y+.25*A+-.02*M,Xa=-.73*C+.71*y+-.28*A+-.84*M,ho=-.4*C+.05*y+-.2*A+.16*M,Ya=aa+vs,gs=Ha+$o,Qa=Sa+Xa,Za=Ka+ho,Io=.39*H+-.38*J+.48*re+-0*Z,Vn=-.07*H+-.27*J+-.2*re+-.21*Z,sa=.9*H+-1.86*J+-.05*re+.29*Z,Ja=.36*H+-.39*J+.1*re+.63*Z,ys=Ya+Io,bs=gs+Vn,Do=Qa+sa,ka=Za+Ja,za=.46*Oe+.72*K+.9*le+-.16*me,es=-.32*Oe+-.47*K+.02*le+.22*me,ko=.06*Oe+.81*K+-.21*le+.32*me,xs=.09*Oe+.78*K+.08*le+-.13*me,_s=ys+za,Jn=bs+es,ts=Do+ko,Ta=ka+xs,Ma=_s+3.38,Bo=Jn+1.2,eo=ts+.84,ns=Ta+1.41,os=lt(Ma),ra=lt(Bo),ws=lt(eo),zo=lt(ns),Ca=os+H,as=ra+J,Ra=ws+re,Aa=zo+Z,sn=Ca,R=as,Y=Ra,fe=Aa,ge=-.41*v+-.24*m+-.27*g+-.01*x,Te=-.24*v+-.75*m+-.42*g+.51*x,Ve=-.71*v+-.09*m+.02*g+-.12*x,mt=-.25*v+.02*m+.03*g+-1.24*x,Ft=.64*C+-.34*y+.22*A+.02*M,mn=.31*C+.11*y+-.16*A+-.37*M,rn=-1.36*C+.14*y+-.29*A+.49*M,vn=.61*C+.79*y+-.7*A+.39*M,_n=ge+Ft,wn=Te+mn,tn=Ve+rn,Xn=mt+vn,po=.79*H+-1.13*J+-.67*re+-.07*Z,Yn=.47*H+-.35*J+-.26*re+-.73*Z,mo=.54*H+-1.03*J+.1*re+-.11*Z,ia=-.47*H+-.22*J+.21*re+.72*Z,la=_n+po,ca=wn+Yn,ua=tn+mo,gr=Xn+ia,yr=.43*Oe+1.38*K+.39*le+-.57*me,br=-.23*Oe+-.63*K+-.14*le+-.08*me,xr=.13*Oe+1.57*K+.42*le+-.21*me,_r=.09*Oe+-.2*K+.13*le+.21*me,wr=la+yr,Sr=ca+br,kr=ua+xr,zr=gr+_r,Tr=wr+-.34,Mr=Sr+-3.28,bi=kr+.43,xi=zr+-.52,_i=lt(Tr),wi=lt(Mr),Si=lt(bi),ki=lt(xi),zi=_i+Oe,Ti=wi+K,Mi=Si+le,Ci=ki+me,Sn=zi,kn=Ti,zn=Mi,Dt=Ci,ss=-.72*Tt+.38*xt+.26*Mt+.29*_t,Ss=.23*Tt+.19*xt+-.37*Mt+-.72*_t,ks=-.89*Tt+-.16*xt+.09*Mt+.3*_t,zs=.52*Tt+-.88*xt+.63*Mt+-.95*_t,Ts=-.22*Qt+-.32*jt+-.2*en+-.41*Wt,rs=-.51*Qt+0*jt+-.03*en+.09*Wt,Ms=-.42*Qt+-1.03*jt+-.13*en+.36*Wt,Cs=-.73*Qt+1.17*jt+-.16*en+-.84*Wt,Rs=ss+Ts,As=Ss+rs,da=ks+Ms,Oa=zs+Cs,Os=-.21*sn+.05*R+.13*Y+.01*fe,Es=.01*sn+.2*R+.12*Y+-.34*fe,Ri=.33*sn+-.44*R+-.13*Y+.41*fe,qs=.47*sn+-1.04*R+.31*Y+-.34*fe,Cr=Rs+Os,Rr=As+Es,Ai=da+Ri,Oi=Oa+qs,Ar=-.13*Sn+.48*kn+-.34*zn+-.44*Dt,Ei=-.06*Sn+.25*kn+.14*zn+.05*Dt,Ps=-.39*Sn+.24*kn+.42*zn+.09*Dt,$s=-.22*Sn+-.97*kn+-0*zn+-.95*Dt,Is=Cr+Ar,Ds=Rr+Ei,qi=Ai+Ps,Pi=Oi+$s,$i=Is+.48,Ru=Ds+.87,Au=qi+-.87,Ou=Pi+-2.06,Eu=lt($i),qu=lt(Ru),Ii=lt(Au),Di=lt(Ou),Bi=Eu/1.4,Ni=qu/1.4,Pu=Ii/1.4,$u=Di/1.4,Iu=Bi+Tt,Du=Ni+xt,Fi=Pu+Mt,Vi=$u+_t,Li=Iu,Gi=Du,Bu=Fi,Nu=Vi,Fu=-.27*Tt+.34*xt+-1.15*Mt+-.12*_t,Vu=.29*Tt+-.23*xt+-.24*Mt+-.73*_t,Lu=-.21*Tt+.85*xt+-.05*Mt+-.17*_t,Gu=.15*Tt+-.09*xt+-.25*Mt+-.37*_t,Uu=-1.11*Qt+-.79*jt+.6*en+-.03*Wt,ju=.35*Qt+-.03*jt+-.37*en+-.21*Wt,Wu=-.93*Qt+-.46*jt+-.14*en+.02*Wt,Hu=-.06*Qt+-.37*jt+.45*en+.59*Wt,Ku=Fu+Uu,Xu=Vu+ju,Yu=Lu+Wu,Qu=Gu+Hu,Zu=-.92*sn+.58*R+-.8*Y+.08*fe,Ju=-.17*sn+.6*R+-.16*Y+.16*fe,ed=-.58*sn+.83*R+.23*Y+.76*fe,td=-.18*sn+-1.04*R+-.11*Y+.61*fe,nd=Ku+Zu,od=Xu+Ju,Ul=Yu+ed,jl=Qu+td,Wl=.29*Sn+-.91*kn+.21*zn+1.1*Dt,ad=.45*Sn+.66*kn+.16*zn+-.38*Dt,sd=.3*Sn+-.35*kn+-.54*zn+.2*Dt,rd=.39*Sn+-.35*kn+-.63*zn+.15*Dt,id=nd+Wl,ld=od+ad,cd=Ul+sd,ud=jl+rd,dd=id+-1.72,fd=ld+-.14,hd=cd+1.92,pd=ud+2.08,md=lt(dd),vd=lt(fd),Bs=lt(hd),Ui=lt(pd),ji=md/1.4,Wi=vd/1.4,gd=Bs/1.4,yd=Ui/1.4,bd=ji+Qt,xd=Wi+jt,_d=gd+en,wd=yd+Wt,Sd=bd,kd=xd,zd=_d,Td=wd,Md=1*Tt+.88*xt+-.68*Mt+.46*_t,Cd=.66*Tt+.25*xt+-.08*Mt+1.15*_t,Hl=1.3*Tt+-.67*xt+-.12*Mt+.38*_t,Kl=-.51*Tt+.03*xt+-.14*Mt+-.1*_t,Xl=.51*Qt+.68*jt+.2*en+-.09*Wt,Rd=-.57*Qt+-.5*jt+.44*en+-.37*Wt,Hi=.41*Qt+-.04*jt+-.6*en+-1.3*Wt,Ki=-.09*Qt+-1.01*jt+.46*en+.04*Wt,Mh=Md+Xl,Ch=Cd+Rd,Rh=Hl+Hi,Ah=Kl+Ki,Oh=.14*sn+-.65*R+.71*Y+-1.68*fe,Eh=.29*sn+.33*R+-.07*Y+-.2*fe,qh=-.45*sn+-.37*R+1*Y+-0*fe,Ph=-.06*sn+-.95*R+-.6*Y+-.7*fe,$h=Mh+Oh,Ad=Ch+Eh,Od=Rh+qh,Ed=Ah+Ph,qd=-.31*Sn+.95*kn+-.63*zn+1.23*Dt,Pd=.69*Sn+.36*kn+.52*zn+.72*Dt,$d=.56*Sn+.56*kn+-.3*zn+.95*Dt,Id=.13*Sn+.59*kn+.17*zn+.75*Dt,ro=$h+qd,is=Ad+Pd,Ns=Od+$d,Fs=Ed+Id,Xi=ro+-.9,Yi=is+-3.26,Or=Ns+-.44,Qi=Fs+-3.11,Zi=lt(Xi),Ji=lt(Yi),el=lt(Or),Er=lt(Qi),tl=Zi/1.4,nl=Ji/1.4,ol=el/1.4,al=Er/1.4,Vs=tl+sn,Yl=nl+R,Ql=ol+Y,Dd=al+fe,Bd=Vs,Zl=Yl,Nd=Ql,Fd=Dd,Vd=.51*Tt+-.22*xt+.7*Mt+.78*_t,Ld=-.98*Tt+-.17*xt+-.15*Mt+.67*_t,Gd=-.28*Tt+-1.03*xt+.12*Mt+-.85*_t,Ud=.16*Tt+.22*xt+.43*Mt+-.25*_t,jd=.81*Qt+-1.03*jt+-.06*en+.73*Wt,Wd=.6*Qt+-.33*jt+.01*en+.69*Wt,Hd=-.89*Qt+.6*jt+-.02*en+1.02*Wt,Kd=.61*Qt+-.11*jt+-.44*en+.62*Wt,Xd=Vd+jd,Yd=Ld+Wd,Jg=Gd+Hd,e1=Ud+Kd,t1=-.1*sn+.4*R+.03*Y+-.03*fe,n1=.52*sn+-.75*R+.05*Y+.22*fe,o1=.8*sn+.47*R+.08*Y+-1.63*fe,a1=-.65*sn+1.56*R+.31*Y+.07*fe,s1=Xd+t1,r1=Yd+n1,i1=Jg+o1,l1=e1+a1,c1=-.18*Sn+-.01*kn+.24*zn+.23*Dt,u1=-.07*Sn+.56*kn+.25*zn+-.08*Dt,d1=-1.22*Sn+.07*kn+-.09*zn+.2*Dt,f1=.48*Sn+.15*kn+-.54*zn+.36*Dt,h1=s1+c1,p1=r1+u1,m1=i1+d1,v1=l1+f1,g1=h1+-1.11,y1=p1+-4.28,b1=m1+1.02,x1=v1+-.23,_1=lt(g1),w1=lt(y1),S1=lt(b1),k1=lt(x1),z1=_1/1.4,T1=w1/1.4,M1=S1/1.4,C1=k1/1.4,R1=z1+Sn,A1=T1+kn,O1=M1+zn,E1=C1+Dt,q1=R1,P1=A1,$1=O1,I1=E1;return Li*.09+Gi*.12+Bu*-.07+Nu*-.03+(Sd*-.04+kd*.07+zd*-.08+Td*.05)+(Bd*-.01+Zl*.06+Nd*-.02+Fd*.07)+(q1*-.05+P1*.07+$1*.03+I1*.04)-.16}const Tw=Object.freeze(Object.defineProperty({__proto__:null,sdBunny:zw},Symbol.toStringTag,{value:"Module"})),yg=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:Mw,min:cu,max:ga}=Math;function Cw(e,t){return cu(e,t)}function Rw(e,t){return ga(e,-t)}function Aw(e,t){return ga(e,t)}function Ow(e,t,n){return cu(cu(e,t),(e-n+t)*.5)}function Ew(e,t,n){return ga(ga(e,-t),(e+n-t)*.5)}function qw(e,t,n){return ga(ga(e,t),(e+n+t)*.5)}function Tu(e,t){const n=ga(t-Mw(e),0);return n*n*.25/ga(t,1e-30)}function Pw(e,t,n){return cu(e,t)-Tu(e-t,n)}function $w(e,t,n){return ga(e,-t)+Tu(e+t,n)}function Iw(e,t,n){return ga(e,t)+Tu(e-t,n)}function Dw(e,t){return e+t}function Bw(e,t,n){return e<t?1:0}function Nw(e,t,n){return 1}function Fw(e,t,n){return e>t?1:0}function Vw(e,t,n){return yg(.5+.5*(t-e)/n,0,1)}function Lw(e,t,n){return 1}function Gw(e,t,n){return yg(.5-.5*(t-e)/n,0,1)}function Uw(e,t,n){return e<t?1:0}function jw(e,t,n){return 1}function Ww(e,t,n){return e>t?1:0}function Hw(e,t,n){return 1}const Kw=Object.freeze(Object.defineProperty({__proto__:null,blend:Tu,opChamferIntersect:qw,opChamferIntersectShare:Ww,opChamferSubtract:Ew,opChamferSubtractShare:jw,opChamferUnion:Ow,opChamferUnionShare:Uw,opDisplace:Dw,opDisplaceShare:Hw,opIntersect:Aw,opIntersectShare:Fw,opSmoothIntersect:Iw,opSmoothIntersectShare:Gw,opSmoothSubtract:$w,opSmoothSubtractShare:Lw,opSmoothUnion:Pw,opSmoothUnionShare:Vw,opSubtract:Rw,opSubtractShare:Nw,opUnion:Cw,opUnionShare:Bw},Symbol.toStringTag,{value:"Module"})),Lt=(e,t,n)=>Math.min(Math.max(e,t),n),_0=(e,t)=>t<e?0:1,{abs:qt,sign:uo,sqrt:Ye,sin:Fc,cos:Vc,acos:Xw,min:Xt,max:Ke,pow:Hp}=Math;function Yw(e,t,n,o){return Ye(e*e+t*t+n*n)-o}function Qw(e,t,n,o,a,s){const r=e/o,i=t/a,l=n/s,u=Ye(r*r+i*i+l*l),c=o*o,d=a*a,h=s*s,f=e/c,p=t/d,v=n/h,m=Ye(f*f+p*p+v*v);return u*(u-1)/m}function bg(e,t,n,o,a,s){const r=qt(e),i=qt(t),l=qt(n),u=r-o,c=i-a,d=l-s,h=u,f=c,p=d,v=Ke(h,0),m=Ke(f,0),g=Ke(p,0);return Ye(v*v+m*m+g*g)+Xt(Ke(h,Ke(f,p)),0)}function Zw(e,t,n,o,a,s,r){return bg(e,t,n,o,a,s)-r}function Jw(e,t,n,o,a,s,r,i,l,u,c){const d=o,h=o,f=a,p=a,v=s+-i,m=s+i,g=r+-l,x=r+l,_=v-d,k=m-h,b=g-f,z=x-p,O=_/u,D=k/u,S=b/u,E=z/u,C=O,y=D,A=S,M=E,F=C*C,$=y*y,W=A*A,B=M*M,T=F,V=$,q=W,N=B,H=1+T,J=1+V,re=1+q,Z=1+N,ue=Ye(H),ie=Ye(J),te=Ye(re),de=Ye(Z),ke=1/ue,Ie=1/ie,$e=1/te,De=1/de,Oe=ke,K=Ie,le=$e,me=De,_e=1+T,He=1+T,Pe=1+V,he=1+V,xe=_e+q,ye=He+N,Re=Pe+q,be=he+N,Ae=1/xe,Le=1/ye,ot=1/Re,ut=1/be,dt=Ae,ft=Le,ve=ot,Be=ut,je=-e-d,Je=e-h,pt=-n-f,Ot=n-p,Nt=je,yt=Je,X=pt,U=Ot,ne=C*t,ce=y*t,Fe=A*t,vt=M*t,Gt=Nt-ne,st=yt-ce,Me=X-Fe,Ze=U-vt,tt=Gt,zt=st,Cn=Me,Rn=Ze,bn=tt*Oe,Nn=zt*K,Gn=Cn*le,Pn=Rn*me,Tt=bn,xt=Nn,Mt=Gn,_t=Pn,Fn=Ke(Tt,xt),dn=Ke(Mt,_t),$n=Ke(Fn,dn),an=Ke(-t,t-u),xn=Ke($n,an);if(xn<=0)return xn-c;if($n>=an){const Dt=Fn>=dn,ss=Dt,Ss=ss?Tt:Mt,ks=ss?xt:_t,zs=Ss,Ts=ks,rs=Dt,Ms=rs?C:A,Cs=rs?y:M,Rs=Ms,As=Cs,da=Dt,Oa=da?Oe:le,Os=da?K:me,Es=Oa,Ri=Os,qs=$n*(zs>=Ts?Rs*Es:As*Ri),Cr=t+qs,Rr=Dt,Ai=Rr?Cn:tt,Oi=Rr?Rn:zt,Ar=Dt,Ei=Ar?A:C,Ps=Ar?M:y,$s=Ei*qs,Is=Ps*qs,Ds=Ai-$s,qi=Oi-Is,Pi=Ds,$i=qi;if(Cr>=0&&Cr<=u&&Ke(Pi,$i)<=0)return xn-c}else{const Dt=t<0?0:u,ss=C*Dt,Ss=y*Dt,ks=A*Dt,zs=M*Dt,Ts=Nt-ss,rs=yt-Ss,Ms=X-ks,Cs=U-zs,Rs=Ts,As=rs,da=Ms,Oa=Cs;if(Ke(Ke(Rs,As),Ke(da,Oa))<=0)return xn-c}const j=C*u,Ee=y*u,qe=A*u,rt=M*u,Ct=Nt-j,St=yt-Ee,Ut=X-qe,Et=U-rt,Un=Ct,Zn=St,ya=Ut,Kn=Et,ea=Ke(Nt,yt),Oo=Ke(X,U),yo=Ke(ea,0),bo=Ke(Oo,0),xo=yo,so=bo,Eo=Ke(Un,Zn),ta=Ke(ya,Kn),_o=Ke(Eo,0),fo=Ke(ta,0),wo=_o,qo=fo,Po=t-u,na=Xt(xo*xo+so*so+t*t,wo*wo+qo*qo+Po*Po),oa=C,Ua=C,ba=y,xa=y,ja=A,_a=M,So=A,Wa=M,wa=Nt,Qt=Nt,jt=yt,en=yt,Wt=X,aa=U,Ha=X,Sa=U,Ka=wa*oa,vs=Qt*Ua,$o=jt*ba,Xa=en*xa,ho=Wt*ja,Ya=aa*_a,gs=Ha*So,Qa=Sa*Wa,Za=Ka+ho,Io=vs+Ya,Vn=$o+gs,sa=Xa+Qa,Ja=Za+t,ys=Io+t,bs=Vn+t,Do=sa+t,ka=Ja*dt,za=ys*ft,es=bs*ve,ko=Do*Be,xs=Lt(ka,0,u),_s=Lt(za,0,u),Jn=Lt(es,0,u),ts=Lt(ko,0,u),Ta=xs,Ma=_s,Bo=Jn,eo=ts,ns=oa*Ta,os=Ua*Ma,ra=ba*Bo,ws=xa*eo,zo=wa-ns,Ca=Qt-os,as=jt-ra,Ra=en-ws,Aa=zo,sn=Ca,R=as,Y=Ra,fe=ja*Ta,ge=_a*Ma,Te=So*Bo,Ve=Wa*eo,mt=Wt-fe,Ft=aa-ge,mn=Ha-Te,rn=Sa-Ve,vn=mt,_n=Ft,wn=mn,tn=rn,Xn=Ta-t,po=Ma-t,Yn=Bo-t,mo=eo-t,ia=Xn,la=po,ca=Yn,ua=mo,gr=Aa*Aa,yr=sn*sn,br=R*R,xr=Y*Y,_r=vn*vn,wr=_n*_n,Sr=wn*wn,kr=tn*tn,zr=gr+_r,Tr=yr+wr,Mr=br+Sr,bi=xr+kr,xi=ia*ia,_i=la*la,wi=ca*ca,Si=ua*ua,ki=zr+xi,zi=Tr+_i,Ti=Mr+wi,Mi=bi+Si,Ci=ki,Sn=zi,kn=Ti,zn=Mi;return Ye(Xt(na,Xt(Xt(Ci,Sn),Xt(kn,zn))))-c}function eS(e,t,n,o,a,s,r){const i=qt(e),l=qt(t),u=qt(n),c=i-o,d=l-a,h=u-s,f=c,p=d,v=h,m=f+r,g=p+r,x=v+r,_=qt(m),k=qt(g),b=qt(x),z=_-r,O=k-r,D=b-r,S=z,E=O,C=D,y=Ke(f,0),A=Ke(E,0),M=Ke(C,0),F=Ke(S,0),$=Ke(p,0),W=Ke(C,0),B=Ke(S,0),T=Ke(E,0),V=Ke(v,0);return Xt(Xt(Ye(y*y+A*A+M*M)+Xt(Ke(f,Ke(E,C)),0),Ye(F*F+$*$+W*W)+Xt(Ke(S,Ke(p,C)),0)),Ye(B*B+T*T+V*V)+Xt(Ke(S,Ke(E,v)),0))}function tS(e,t,n,o){const a=Fc(e),s=Fc(t),r=Fc(n),i=Vc(n),l=Vc(e),u=Vc(t);return qt(a*i+s*l+r*u)-o}function nS(e,t,n,o,a){const s=Ye(e*e+n*n)-o,r=t;return Ye(s*s+r*r)-a}function oS(e,t,n,o,a,s,r){const i=qt(e),l=t,u=n,c=i,d=l,h=u,f=r*c>s*d?c*s+d*r:Ye(c*c+d*d);return Ye(c*c+d*d+h*h+o*o-2*o*f)-a}function aS(e,t,n,o,a,s){const r=e,i=Ke(qt(t)-s,0),l=n,u=r,c=i,d=l,h=Ye(u*u+c*c)-o,f=d;return Ye(h*h+f*f)-a}function sS(e,t,n,o,a,s,r,i,l,u){const c=e-o,d=t-a,h=n-s,f=c,p=d,v=h,m=r-o,g=i-a,x=l-s,_=m,k=g,b=x,z=Lt((f*_+p*k+v*b)/(_*_+k*k+b*b),0,1),O=_*z,D=k*z,S=b*z,E=f-O,C=p-D,y=v-S;return Ye(E*E+C*C+y*y)-u}function rS(e,t,n,o,a){const s=e,r=t-Lt(t,0,o),i=n;return Ye(s*s+r*r+i*i)-a}function iS(e,t,n,o,a,s,r,i,l,u){const c=r-o,d=i-a,h=l-s,f=c,p=d,v=h,m=e-o,g=t-a,x=n-s,_=m,k=g,b=x,z=f*f+p*p+v*v,O=_*f+k*p+b*v,D=_*z,S=k*z,E=b*z,C=f*O,y=p*O,A=v*O,M=D-C,F=S-y,$=E-A,W=Ye(M*M+F*F+$*$)-u*z,B=qt(O-z*.5)-z*.5,T=W*W,V=B*B*z,q=Ke(W,B)<0?-Xt(T,V):T*_0(0,W)+V*_0(0,B);return uo(q)*Ye(qt(q))/z}function lS(e,t,n,o,a){const s=Ye(e*e+n*n),r=t,i=qt(s),l=qt(r),u=i-a,c=l-o,d=u,h=c,f=Ke(d,0),p=Ke(h,0);return Xt(Ke(d,h),0)+Ye(f*f+p*p)}function cS(e,t,n,o,a,s){const r=Ye(e*e+n*n)-2*a+s,i=qt(t)-o,l=r,u=i,c=Ke(l,0),d=Ke(u,0);return Xt(Ke(l,u),0)+Ye(c*c+d*d)-s}function uS(e,t,n,o,a,s){const r=e-o,i=n-a;return Ye(r*r+i*i)-s}function dS(e,t,n,o,a,s){const r=a/s,i=-1,l=r*o,u=i*o,c=l,d=u,h=Ye(e*e+n*n),f=t,p=h,v=f,m=c*Lt((p*c+v*d)/(c*c+d*d),0,1),g=d*Lt((p*c+v*d)/(c*c+d*d),0,1),x=p-m,_=v-g,k=x,b=_,z=Lt(p/c,0,1),O=1,D=c*z,S=d*O,E=p-D,C=v-S,y=E,A=C,M=uo(d),F=Xt(k*k+b*b,y*y+A*A),$=Ke(M*(p*d-v*c),M*(v-d));return Ye(F)*uo($)}function fS(e,t,n,o,a,s){const r=Ye(e*e+n*n),i=t;return Ke(s*r+a*i,-o-t)}function hS(e,t,n,o,a){const s=Ye(e*e+n*n),r=-t,i=s,l=r,u=o*Ke(i*o+l*a,0),c=a*Ke(i*o+l*a,0),d=i-u,h=l-c,f=Ye(d*d+h*h);return i*a-l*o>0?f:-f}function pS(e,t,n,o,a,s){const r=Ye(e*e+n*n),i=t,l=r,u=i,c=s,d=o,h=s-a,f=2*o,p=h,v=f,m=l-Xt(l,u<0?a:s),g=qt(u)-o,x=m,_=g,k=l-c,b=u-d,z=c-l,O=d-u,D=p*Lt((z*p+O*v)/(p*p+v*v),0,1),S=v*Lt((z*p+O*v)/(p*p+v*v),0,1),E=k+D,C=b+S,y=E,A=C;return(y<0&&_<0?-1:1)*Ye(Xt(x*x+_*_,y*y+A*A))}function mS(e,t,n,o,a,s,r,i,l,u,c){const d=c-u,h=r-o,f=i-a,p=l-s,v=r-o,m=i-a,g=l-s,x=h*v+f*m+p*g,_=e-o,k=t-a,b=n-s,z=e-o,O=t-a,D=n-s,S=_*z+k*O+b*D,E=e-o,C=t-a,y=n-s,A=r-o,M=i-a,F=l-s,$=(E*A+C*M+y*F)/x,W=Ye(S-$*$*x),B=Ke(0,W-($<.5?u:c)),T=qt($-.5)-.5,V=d*d+x,q=Lt((d*(W-u)+$*x)/V,0,1),N=W-u-q*d,H=$-q;return(N<0&&T<0?-1:1)*Ye(Xt(B*B+T*T*x,N*N+H*H*x))}function vS(e,t,n,o,a,s){const r=Ye(e*e+n*n),i=t,l=r,u=i,c=(a-s)/o,d=Ye(1-c*c),h=l*-c+u*d;if(h<0)return Ye(l*l+u*u)-a;if(h>d*o){const f=l-0,p=u-o;return Ye(f*f+p*p)-s}return l*d+u*c-a}function gS(e,t,n,o,a,s,r,i,l,u,c){const d=r-o,h=i-a,f=l-s,p=d,v=h,m=f,g=p*p+v*v+m*m,x=u-c,_=g-x*x,k=e-o,b=t-a,z=n-s,O=k,D=b,S=z;if(_<=0){const te=e-r,de=t-i,ke=n-l;return Xt(Ye(O*O+D*D+S*S)-u,Ye(te*te+de*de+ke*ke)-c)}const E=1/g,C=O*p+D*v+S*m,y=C-g,A=O*g,M=D*g,F=S*g,$=p*C,W=v*C,B=m*C,T=A-$,V=M-W,q=F-B,N=T,H=V,J=q,re=N*N+H*H+J*J,Z=C*C*g,ue=y*y*g,ie=uo(x)*x*x*re;return uo(y)*_*ue>ie?Ye(re+ue)*E-c:uo(C)*_*Z<ie?Ye(re+Z)*E-u:(Ye(re*_*E)+C*x)*E-u}function yS(e,t,n,o,a,s){const r=Ye(e*e+n*n),i=t,l=r,u=i,c=Ye(l*l+u*u)-s,d=o*Lt(l*o+u*a,0,s),h=a*Lt(l*o+u*a,0,s),f=l-d,p=u-h,v=Ye(f*f+p*p);return Ke(c,v*uo(a*l-o*u))}function bS(e,t,n,o,a,s,r){return e*o+t*a+n*s+r}function xS(e,t,n,o){const a=qt(e),s=qt(t),r=qt(n);let i=a,l=s,u=r;const c=i+l+u-o;if(3*i<c){const v=i,m=l,g=u;i=v,l=m,u=g}else if(3*l<c){const v=l,m=u,g=i;i=v,l=m,u=g}else if(3*u<c){const v=u,m=i,g=l;i=v,l=m,u=g}else return c*.57735027;const d=Lt(.5*(u-l+o),0,o),h=i,f=l-o+d,p=u-d;return Ye(h*h+f*f+p*p)}function _S(e,t,n,o){const a=qt(e),s=qt(t),r=qt(n),i=a,l=s,u=r;return(i+l+u-o)*.57735027}function wS(e,t,n,o){const a=o*o+.25,s=qt(e),r=qt(n);let i=s,l=r;const u=l>i,c=u?l:i,d=u?i:l,h=c,f=d;i=h,l=f;const p=i-.5,v=l-.5,m=p,g=v;i=m,l=g;const x=l,_=o*t-.5*i,k=o*i+.5*t,b=x,z=_,O=k,D=Ke(-b,0),S=Lt((z-.5*l)/(a+.25),0,1),E=a*(b+D)*(b+D)+z*z,C=a*(b+.5*S)*(b+.5*S)+(z-a*S)*(z-a*S),y=Xt(E,C)*_0(Xt(z,-b*a-z*.5),0);return Ye((y+O*O)/a)*uo(Ke(O,-t))}function SS(e,t,n,o,a){const s=-.8660254,r=.5,i=.57735,l=qt(e),u=qt(t),c=qt(n),d=l,h=u,f=c,p=s*(2*Xt(s*d+r*h,0)),v=r*(2*Xt(s*d+r*h,0)),m=d-p,g=h-v,x=m,_=g,k=Lt(x,-.57735*o,i*o),b=o,z=x-k,O=_-b,D=Ye(z*z+O*O)*uo(_-o),S=f-a,E=Ke(D,0),C=Ke(S,0);return Xt(Ke(D,S),0)+Ye(E*E+C*C)}function kS(e,t,n,o,a){const s=qt(e),r=qt(n),i=s;return Ke(r-a,Ke(i*.866025+t*.5,-t)-o*.5)}function zS(e,t,n,o,a,s,r,i,l,u,c,d){const h=r-o,f=i-a,p=l-s,v=h,m=f,g=p,x=r*2,_=i*2,k=l*2,b=o-x,z=a-_,O=s-k,D=b+u,S=z+c,E=O+d,C=D,y=S,A=E,M=v*2,F=m*2,$=g*2,W=M,B=F,T=$,V=o-e,q=a-t,N=s-n,H=V,J=q,re=N,Z=1/(C*C+y*y+A*A),ue=Z*(v*C+m*y+g*A),ie=Z*(2*(v*v+m*m+g*g)+(H*C+J*y+re*A))/3,te=Z*(H*v+J*m+re*g),de=ie-ue*ue,ke=de*de*de,Ie=ue*(2*ue*ue-3*ie)+te,$e=Ie*Ie+4*ke;if($e>=0){const Pn=Ye($e),Tt=Pn-Ie,xt=-Pn-Ie,Mt=Tt/2,_t=xt/2,Fn=Mt,dn=_t,$n=uo(Fn),an=uo(dn),xn=qt(Fn),j=qt(dn),Ee=1/3,qe=1/3,rt=Hp(xn,Ee),Ct=Hp(j,qe),St=$n*rt,Ut=an*Ct,Zn=Lt(St+Ut-ue,0,1),ya=C*Zn,Kn=y*Zn,ea=A*Zn,Oo=W+ya,yo=B+Kn,bo=T+ea,xo=Oo*Zn,so=yo*Zn,Eo=bo*Zn,ta=H+xo,_o=J+so,fo=re+Eo,wo=ta,qo=_o,Po=fo;return Ye(wo*wo+qo*qo+Po*Po)}const De=Ye(-de),Oe=Xw(Ie/(de*De*2))/3,K=Vc(Oe),le=Fc(Oe)*1.732050808,me=K+K,_e=-le-K,He=me*De,Pe=_e*De,he=He-ue,xe=Pe-ue,ye=Lt(he,0,1),Re=Lt(xe,0,1),be=ye,Ae=Re,Le=C*be,ot=y*be,ut=A*be,dt=W+Le,ft=B+ot,ve=T+ut,Be=dt*be,je=ft*be,Je=ve*be,pt=H+Be,Ot=J+je,Nt=re+Je,yt=pt,X=Ot,U=Nt,ne=C*Ae,ce=y*Ae,Fe=A*Ae,vt=W+ne,Gt=B+ce,st=T+Fe,Me=vt*Ae,Ze=Gt*Ae,tt=st*Ae,zt=H+Me,Cn=J+Ze,Rn=re+tt,bn=zt,Nn=Cn,Gn=Rn;return Ye(Xt(yt*yt+X*X+U*U,bn*bn+Nn*Nn+Gn*Gn))}function TS(e,t,n,o,a,s,r,i,l,u,c,d){const h=r-o,f=i-a,p=l-s,v=h,m=f,g=p,x=e-o,_=t-a,k=n-s,b=x,z=_,O=k,D=u-r,S=c-i,E=d-l,C=D,y=S,A=E,M=e-r,F=t-i,$=n-l,W=M,B=F,T=$,V=o-u,q=a-c,N=s-d,H=V,J=q,re=N,Z=e-u,ue=t-c,ie=n-d,te=Z,de=ue,ke=ie,Ie=m*re-g*J,$e=g*H-v*re,De=v*J-m*H,Oe=Ie,K=$e,le=De,me=v*Lt((v*b+m*z+g*O)/(v*v+m*m+g*g),0,1),_e=m*Lt((v*b+m*z+g*O)/(v*v+m*m+g*g),0,1),He=g*Lt((v*b+m*z+g*O)/(v*v+m*m+g*g),0,1),Pe=me-b,he=_e-z,xe=He-O,ye=Pe,Re=he,be=xe,Ae=C*Lt((C*W+y*B+A*T)/(C*C+y*y+A*A),0,1),Le=y*Lt((C*W+y*B+A*T)/(C*C+y*y+A*A),0,1),ot=A*Lt((C*W+y*B+A*T)/(C*C+y*y+A*A),0,1),ut=Ae-W,dt=Le-B,ft=ot-T,ve=ut,Be=dt,je=ft,Je=H*Lt((H*te+J*de+re*ke)/(H*H+J*J+re*re),0,1),pt=J*Lt((H*te+J*de+re*ke)/(H*H+J*J+re*re),0,1),Ot=re*Lt((H*te+J*de+re*ke)/(H*H+J*J+re*re),0,1),Nt=Je-te,yt=pt-de,X=Ot-ke,U=Nt,ne=yt,ce=X,Fe=Xt(Xt(ye*ye+Re*Re+be*be,ve*ve+Be*Be+je*je),U*U+ne*ne+ce*ce),vt=(Oe*b+K*z+le*O)*(Oe*b+K*z+le*O)/(Oe*Oe+K*K+le*le),Gt=m*le-g*K,st=g*Oe-v*le,Me=v*K-m*Oe,Ze=y*le-A*K,tt=A*Oe-C*le,zt=C*K-y*Oe,Cn=J*le-re*K,Rn=re*Oe-H*le,bn=H*K-J*Oe,Nn=uo(Gt*b+st*z+Me*O)+uo(Ze*W+tt*B+zt*T)+uo(Cn*te+Rn*de+bn*ke);return Ye(Nn<2?Fe:vt)}const MS=Object.freeze(Object.defineProperty({__proto__:null,sdBezier:zS,sdBox:bg,sdBoxFrame:eS,sdCappedCone:mS,sdCappedTorus:oS,sdCappedVerticalCone:pS,sdCapsule:sS,sdCone:dS,sdConeBound:fS,sdCylinder:iS,sdEllipsoid:Qw,sdGyroid:tS,sdHexPrism:SS,sdInfiniteCone:hS,sdInfiniteCylinder:uS,sdLink:aS,sdOctahedron:xS,sdOctahedronBound:_S,sdPlane:bS,sdPyramid:wS,sdRoundBox:Zw,sdRoundCone:gS,sdRoundVerticalCone:vS,sdRoundedCylinder:cS,sdSolidAngle:yS,sdSphere:Yw,sdTaperedBox:Jw,sdTorus:nS,sdTriPrism:kS,sdVerticalCapsule:rS,sdVerticalCylinder:lS,udTriangle:TS},Symbol.toStringTag,{value:"Module"})),xg=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:CS,max:Kp}=Math;function RS(e,t,n,o){const a=t<n?1:0,s=a,r=1-a;return e[0]=s,e[1]=r,e}function AS(e,t,n,o){const a=t>n?1:0,s=a,r=1-a;return e[0]=s,e[1]=r,e}function OS(e,t,n,o){const a=t>-n,s=a?1:0,r=a?0:-1;return e[0]=s,e[1]=r,e}function ES(e,t,n,o){const a=xg(.5+.5*(n-t)/o,0,1),s=a,r=1-a;return e[0]=s,e[1]=r,e}function qS(e,t,n,o){const a=xg(.5-.5*(n-t)/o,0,1),s=a,r=1-a;return e[0]=s,e[1]=r,e}function PS(e,t,n,o){const a=t+n,s=Kp(o-CS(a),0)*.5/Kp(o,1e-30),r=a>0,i=1-s,l=-s,u=s,c=s-1,d=r?i:u,h=r?l:c;return e[0]=d,e[1]=h,e}const $S=Object.freeze(Object.defineProperty({__proto__:null,opIntersectWeights:AS,opSmoothIntersectWeights:qS,opSmoothSubtractWeights:PS,opSmoothUnionWeights:ES,opSubtractWeights:OS,opUnionWeights:RS},Symbol.toStringTag,{value:"Module"})),Hr=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:Sf,sign:kf,sqrt:Wn,min:fl,max:gn}=Math,mc=new Float64Array(3),vc=new Float64Array(3),hl=new Float64Array(4),gc=new Float64Array(3),yc=new Float64Array(3),bc=new Float64Array(3),xc=new Float64Array(3),_c=new Float64Array(3),wc=new Float64Array(3);function Va(e,t,n,o){const a=Wn(t*t+n*n+o*o),s=a>0,r=t/a,i=n/a,l=o/a,u=s?r:0,c=s?i:1,d=s?l:0;return e[0]=u,e[1]=c,e[2]=d,e}function IS(e,t,n,o,a){Va(mc,t,n,o);const s=mc[0],r=mc[1],i=mc[2],l=Wn(t*t+n*n+o*o)-a,u=s,c=r,d=i;return e[0]=l,e[1]=u,e[2]=c,e[3]=d,e}function _g(e,t,n,o,a,s,r){const i=Sf(t),l=Sf(n),u=Sf(o),c=i-a,d=l-s,h=u-r,f=c,p=d,v=h,m=t<0?-1:1,g=n<0?-1:1,x=o<0?-1:1,_=m,k=g,b=x,z=gn(f,gn(p,v));if(z>0){const B=gn(f,0),T=gn(p,0),V=gn(v,0),q=B,N=T,H=V,J=q*_,re=N*k,Z=H*b;Va(vc,J,re,Z);const ue=vc[0],ie=vc[1],te=vc[2],de=Wn(q*q+N*N+H*H),ke=ue,Ie=ie,$e=te;return e[0]=de,e[1]=ke,e[2]=Ie,e[3]=$e,e}const O=f>=z,D=p>=z,S=0,E=D?k:0,C=D?0:b,y=O?_:S,A=O?0:E,M=O?0:C,F=y,$=A,W=M;return e[0]=z,e[1]=F,e[2]=$,e[3]=W,e}function DS(e,t,n,o,a,s,r,i){_g(hl,t,n,o,a,s,r);const l=hl[0],u=hl[1],c=hl[2],d=hl[3],h=l,f=u,p=c,v=d,m=h-i,g=f,x=p,_=v;return e[0]=m,e[1]=g,e[2]=x,e[3]=_,e}function BS(e,t,n,o,a,s,r,i,l,u,c){const d=t-a,h=n-s,f=o-r,p=d,v=h,m=f,g=i-a,x=l-s,_=u-r,k=g,b=x,z=_,O=Hr((p*k+v*b+m*z)/(k*k+b*b+z*z),0,1),D=k*O,S=b*O,E=z*O,C=p-D,y=v-S,A=m-E,M=C,F=y,$=A;Va(gc,M,F,$);const W=gc[0],B=gc[1],T=gc[2],V=Wn(M*M+F*F+$*$)-c,q=W,N=B,H=T;return e[0]=V,e[1]=q,e[2]=N,e[3]=H,e}function NS(e,t,n,o,a,s){const r=t,i=n-Hr(n,0,a),l=o,u=r,c=i,d=l;Va(yc,u,c,d);const h=yc[0],f=yc[1],p=yc[2],v=Wn(u*u+c*c+d*d)-s,m=h,g=f,x=p;return e[0]=v,e[1]=m,e[2]=g,e[3]=x,e}function FS(e,t,n,o,a,s,r,i,l,u,c,d){const h=i-a,f=l-s,p=u-r,v=h,m=f,g=p,x=v*v+m*m+g*g,_=c-d,k=x-_*_,b=1/x,z=t-a,O=n-s,D=o-r,S=z,E=O,C=D,y=S*v+E*m+C*g,A=y-x,M=S*x,F=E*x,$=C*x,W=v*y,B=m*y,T=g*y,V=M-W,q=F-B,N=$-T,H=V,J=q,re=N,Z=H*H+J*J+re*re,ue=y*y*x,ie=A*A*x,te=kf(_)*_*_*Z;if(kf(A)*k*ie>te){const Ae=t-i,Le=n-l,ot=o-u;Va(bc,Ae,Le,ot);const ut=bc[0],dt=bc[1],ft=bc[2],ve=Wn(Z+ie)*b-d,Be=ut,je=dt,Je=ft;return e[0]=ve,e[1]=Be,e[2]=je,e[3]=Je,e}if(kf(y)*k*ue<te){Va(xc,S,E,C);const Ae=xc[0],Le=xc[1],ot=xc[2],ut=Wn(Z+ue)*b-c,dt=Ae,ft=Le,ve=ot;return e[0]=ut,e[1]=dt,e[2]=ft,e[3]=ve,e}const de=Wn(x);Va(_c,H,J,re);const ke=_c[0],Ie=_c[1],$e=_c[2],De=ke*(Wn(k)/de),Oe=Ie*(Wn(k)/de),K=$e*(Wn(k)/de),le=v*(_*b),me=m*(_*b),_e=g*(_*b),He=De+le,Pe=Oe+me,he=K+_e,xe=(Wn(Z*k*b)+y*_)*b-c,ye=He,Re=Pe,be=he;return e[0]=xe,e[1]=ye,e[2]=Re,e[3]=be,e}function VS(e,t,n,o,a,s,r,i){const l=t*a+n*s+o*r+i,u=a,c=s,d=r;return e[0]=l,e[1]=u,e[2]=c,e[3]=d,e}function LS(e,t,n,o,a,s,r,i,l,u,c,d){const h=a,f=a,p=s,v=s,m=r+-l,g=r+l,x=i+-u,_=i+u,k=m-h,b=g-f,z=x-p,O=_-v,D=k/c,S=b/c,E=z/c,C=O/c,y=D,A=S,M=E,F=C,$=y*y,W=A*A,B=M*M,T=F*F,V=$,q=W,N=B,H=T,J=1+V,re=1+q,Z=1+N,ue=1+H,ie=Wn(J),te=Wn(re),de=Wn(Z),ke=Wn(ue),Ie=1/ie,$e=1/te,De=1/de,Oe=1/ke,K=Ie,le=$e,me=De,_e=Oe,He=1+V,Pe=1+V,he=1+q,xe=1+q,ye=He+N,Re=Pe+H,be=he+N,Ae=xe+H,Le=1/ye,ot=1/Re,ut=1/be,dt=1/Ae,ft=Le,ve=ot,Be=ut,je=dt,Je=-t-h,pt=t-f,Ot=-o-p,Nt=o-v,yt=Je,X=pt,U=Ot,ne=Nt,ce=y*n,Fe=A*n,vt=M*n,Gt=F*n,st=yt-ce,Me=X-Fe,Ze=U-vt,tt=ne-Gt,zt=st,Cn=Me,Rn=Ze,bn=tt,Nn=zt*K,Gn=Cn*le,Pn=Rn*me,Tt=bn*_e,xt=Nn,Mt=Gn,_t=Pn,Fn=Tt,dn=gn(xt,Mt),$n=gn(_t,Fn),an=gn(dn,$n),xn=gn(-n,n-c),j=gn(an,xn),Ee=-1*K,qe=-y*K,rt=0*K,Ct=Ee,St=qe,Ut=rt,Et=1*le,Un=-A*le,Zn=0*le,ya=Et,Kn=Un,ea=Zn,Oo=0*me,yo=-M*me,bo=-1*me,xo=Oo,so=yo,Eo=bo,ta=0*_e,_o=-F*_e,fo=1*_e,wo=ta,qo=_o,Po=fo,na=xt>=Mt,oa=na?Ct:ya,Ua=na?St:Kn,ba=na?Ut:ea,xa=oa,ja=Ua,_a=ba,So=_t>=Fn,Wa=So?xo:wo,wa=So?so:qo,Qt=So?Eo:Po,jt=Wa,en=wa,Wt=Qt,aa=dn>=$n,Ha=aa?xa:jt,Sa=aa?ja:en,Ka=aa?_a:Wt,vs=Ha,$o=Sa,Xa=Ka,ho=-n>=n-c,Ya=0,gs=ho?-1:1,Qa=0,Za=Ya,Io=gs,Vn=Qa,sa=an>=xn,Ja=sa?vs:Za,ys=sa?$o:Io,bs=sa?Xa:Vn,Do=Ja,ka=ys,za=bs;if(j<=0){const ro=j-d,is=Do,Ns=ka,Fs=za;return e[0]=ro,e[1]=is,e[2]=Ns,e[3]=Fs,e}if(an>=xn){const ro=dn>=$n,is=ro,Ns=is?xt:_t,Fs=is?Mt:Fn,Xi=Ns,Yi=Fs,Or=ro,Qi=Or?y:M,Zi=Or?A:F,Ji=Qi,el=Zi,Er=ro,tl=Er?K:me,nl=Er?le:_e,ol=tl,al=nl,Vs=an*(Xi>=Yi?Ji*ol:el*al),Yl=n+Vs,Ql=ro,Dd=Ql?Rn:zt,Bd=Ql?bn:Cn,Zl=ro,Nd=Zl?M:y,Fd=Zl?F:A,Vd=Nd*Vs,Ld=Fd*Vs,Gd=Dd-Vd,Ud=Bd-Ld,jd=Gd,Wd=Ud;if(Yl>=0&&Yl<=c&&gn(jd,Wd)<=0){const Hd=j-d,Kd=Do,Xd=ka,Yd=za;return e[0]=Hd,e[1]=Kd,e[2]=Xd,e[3]=Yd,e}}else{const ro=n<0?0:c,is=y*ro,Ns=A*ro,Fs=M*ro,Xi=F*ro,Yi=yt-is,Or=X-Ns,Qi=U-Fs,Zi=ne-Xi,Ji=Yi,el=Or,Er=Qi,tl=Zi;if(gn(gn(Ji,el),gn(Er,tl))<=0){const nl=j-d,ol=Do,al=ka,Vs=za;return e[0]=nl,e[1]=ol,e[2]=al,e[3]=Vs,e}}const es=y*c,ko=A*c,xs=M*c,_s=F*c,Jn=yt-es,ts=X-ko,Ta=U-xs,Ma=ne-_s,Bo=Jn,eo=ts,ns=Ta,os=Ma,ra=gn(yt,X),ws=gn(U,ne),zo=gn(ra,0),Ca=gn(ws,0),as=zo,Ra=Ca,Aa=gn(Bo,eo),sn=gn(ns,os),R=gn(Aa,0),Y=gn(sn,0),fe=R,ge=Y,Te=n-c,Ve=X>=yt?as:-as,mt=n,Ft=ne>=U?Ra:-Ra,mn=Ve,rn=mt,vn=Ft,_n=eo>=Bo?fe:-fe,wn=Te,tn=os>=ns?ge:-ge,Xn=_n,po=wn,Yn=tn,mo=y,ia=y,la=A,ca=A,ua=M,gr=F,yr=M,br=F,xr=yt,_r=yt,wr=X,Sr=X,kr=U,zr=ne,Tr=U,Mr=ne,bi=xr*mo,xi=_r*ia,_i=wr*la,wi=Sr*ca,Si=kr*ua,ki=zr*gr,zi=Tr*yr,Ti=Mr*br,Mi=bi+Si,Ci=xi+ki,Sn=_i+zi,kn=wi+Ti,zn=Mi+n,Dt=Ci+n,ss=Sn+n,Ss=kn+n,ks=zn*ft,zs=Dt*ve,Ts=ss*Be,rs=Ss*je,Ms=Hr(ks,0,c),Cs=Hr(zs,0,c),Rs=Hr(Ts,0,c),As=Hr(rs,0,c),da=Ms,Oa=Cs,Os=Rs,Es=As,Ri=mo*da,qs=ia*Oa,Cr=la*Os,Rr=ca*Es,Ai=xr-Ri,Oi=_r-qs,Ar=wr-Cr,Ei=Sr-Rr,Ps=Ai,$s=Oi,Is=Ar,Ds=Ei,qi=ua*da,Pi=gr*Oa,$i=yr*Os,Ru=br*Es,Au=kr-qi,Ou=zr-Pi,Eu=Tr-$i,qu=Mr-Ru,Ii=Au,Di=Ou,Bi=Eu,Ni=qu,Pu=da-n,$u=Oa-n,Iu=Os-n,Du=Es-n,Fi=Pu,Vi=$u,Li=Iu,Gi=Du,Bu=Ps*Ps,Nu=$s*$s,Fu=Is*Is,Vu=Ds*Ds,Lu=Ii*Ii,Gu=Di*Di,Uu=Bi*Bi,ju=Ni*Ni,Wu=Bu+Lu,Hu=Nu+Gu,Ku=Fu+Uu,Xu=Vu+ju,Yu=Fi*Fi,Qu=Vi*Vi,Zu=Li*Li,Ju=Gi*Gi,ed=Wu+Yu,td=Hu+Qu,nd=Ku+Zu,od=Xu+Ju,Ul=ed,jl=td,Wl=nd,ad=od,sd=-Ps,rd=-Fi,id=-Ii,ld=-$s,cd=-Vi,ud=Di,dd=Is,fd=-Li,hd=-Bi,pd=Ds,md=-Gi,vd=Ni,Bs=fl(fl(Ul,jl),fl(Wl,ad)),Ui=Ul<=Bs,ji=jl<=Bs,Wi=Wl<=Bs,gd=Wi?dd:pd,yd=Wi?fd:md,bd=Wi?hd:vd,xd=ji?ld:gd,_d=ji?cd:yd,wd=ji?ud:bd,Sd=Ui?sd:xd,kd=Ui?rd:_d,zd=Ui?id:wd,Td=Sd,Md=kd,Cd=zd,Hl=mn*mn+rn*rn+vn*vn,Kl=Xn*Xn+po*po+Yn*Yn,Xl=fl(Hl,Kl),Rd=fl(Xl,Bs),Hi=Bs<=Xl,Ki=Hl<=Kl;Va(wc,Hi?Td:Ki?mn:Xn,Hi?Md:Ki?rn:po,Hi?Cd:Ki?vn:Yn);const Ad=wc[0],Od=wc[1],Ed=wc[2],qd=Wn(Rd)-d,Pd=Ad,$d=Od,Id=Ed;return e[0]=qd,e[1]=Pd,e[2]=$d,e[3]=Id,e}const GS=Object.freeze(Object.defineProperty({__proto__:null,along:Va,sdBoxGradient:_g,sdCapsuleGradient:BS,sdPlaneGradient:VS,sdRoundBoxGradient:DS,sdRoundConeGradient:FS,sdSphereGradient:IS,sdTaperedBoxGradient:LS,sdVerticalCapsuleGradient:NS},Symbol.toStringTag,{value:"Module"})),{sin:li,cos:Mu}=Math;function US(e,t,n,o,a,s,r,i,l,u){return e[0]=a,e[1]=s,e[2]=r,e}function jS(e,t,n,o,a,s,r){return e[0]=a,e[1]=r,e[2]=-s,e}function WS(e,t,n,o,a,s,r){return e[0]=-r,e[1]=s,e[2]=a,e}function HS(e,t,n,o,a,s,r){return e[0]=s,e[1]=-a,e[2]=r,e}function KS(e,t,n,o,a,s,r,i){const l=li(i),u=Mu(i),c=a,d=u*s+l*r,h=-l*s+u*r;return e[0]=c,e[1]=d,e[2]=h,e}function XS(e,t,n,o,a,s,r,i){const l=li(i),u=Mu(i),c=u*a-l*r,d=s,h=l*a+u*r;return e[0]=c,e[1]=d,e[2]=h,e}function YS(e,t,n,o,a,s,r,i){const l=li(i),u=Mu(i),c=u*a+l*s,d=-l*a+u*s,h=r;return e[0]=c,e[1]=d,e[2]=h,e}function QS(e,t,n,o,a,s,r,i,l,u,c){const d=Mu(c),h=i*((i*a+l*s+u*r)*(1-d)),f=l*((i*a+l*s+u*r)*(1-d)),p=u*((i*a+l*s+u*r)*(1-d)),v=l*r-u*s,m=u*a-i*r,g=i*s-l*a,x=v*li(c),_=m*li(c),k=g*li(c),b=h-x,z=f-_,O=p-k,D=a*d,S=s*d,E=r*d,C=b+D,y=z+S,A=O+E;return e[0]=C,e[1]=y,e[2]=A,e}function ZS(e,t,n,o,a,s,r,i){const l=a/i,u=s/i,c=r/i;return e[0]=l,e[1]=u,e[2]=c,e}function JS(e,t,n,o,a,s,r,i,l,u,c,d,h,f,p,v,m,g,x,_,k,b,z){const O=i*a,D=l*a,S=u*a,E=d*s,C=h*s,y=f*s,A=O+E,M=D+C,F=S+y,$=v*r,W=m*r,B=g*r,T=A+$,V=M+W,q=F+B;return e[0]=T,e[1]=V,e[2]=q,e}function ek(e,t,n,o,a,s,r){const i=t<0?-a:a,l=s,u=r;return e[0]=i,e[1]=l,e[2]=u,e}function tk(e,t,n,o,a,s,r){const i=a,l=n<0?-s:s,u=r;return e[0]=i,e[1]=l,e[2]=u,e}function nk(e,t,n,o,a,s,r){const i=a,l=s,u=o<0?-r:r;return e[0]=i,e[1]=l,e[2]=u,e}function ok(e,t,n,o,a,s,r,i,l,u,c,d,h,f,p,v,m,g,x){const _=i*a+l*s+u*r,k=d*a+h*s+f*r,b=v*a+m*s+g*r;return e[0]=_,e[1]=k,e[2]=b,e}function ak(e,t){return 1}const sk=Object.freeze(Object.defineProperty({__proto__:null,op90RotateXAlong:jS,op90RotateYAlong:WS,op90RotateZAlong:HS,opAffineAlong:ok,opRotateEAlong:QS,opRotateXAlong:KS,opRotateYAlong:XS,opRotateZAlong:YS,opRoundWeight:ak,opScaleAlong:ZS,opSymmetryXAlong:ek,opSymmetryYAlong:tk,opSymmetryZAlong:nk,opTransformAlong:JS,opTranslateAlong:US},Symbol.toStringTag,{value:"Module"})),Fr={...Tw,...Kw,...Iv,...MS,...Ev,...$S,...GS,...sk},rk=(e,{bounds:t=!0,cells:n=null}={})=>ik(e,{bounds:t,cells:n});function ik(e,{bounds:t=!0,colours:n=!1,cells:o=null,gradient:a=!1}){const s=lk(e),r=new Float64Array(3*In),i=new Float64Array(9*In);i.frames=new Int32Array(In);const l=new Float64Array(3*In),u=new Float64Array(In),c=new Float64Array(5*In),d=new Float64Array(4),h=e.texels,f=[0,e.length],p=(v,m,g,x=1/0)=>{r[0]=v,r[1]=m,r[2]=g,a&&(i.frames[0]=Cu);let _=f;if(o){const b=f3(o,v,m,g),[z,O]=p3(o,b.record);if(!O)return h3(o,b,v,m,g);_=o.subarray(4*o[7]+z,4*o[7]+z+O)}let k=0;for(let b=0;b<_.length;b+=2){const z=s.byTexel[_[b]];if(_[b+1]===0){z>=k&&(u[s[z].a]=ku,k=s[z].past);continue}const O=s.byTexel[_[b+1]];for(k=Math.max(k,z);k<O;k++){const D=s[k],S=D.kind,E=D.a,C=D.b,y=D.k;if(S==="bound"){if(!t||D.first&&x===1/0)continue;const A=r[0]-h[y],M=r[1]-h[y+1],F=r[2]-h[y+2],$=Math.sqrt(A*A+M*M+F*F)-h[y+3]-D.c;D.first?$>=x&&(u[E]=$,l.fill(0,3*E,3*E+3),c[5*E+4]=0,k=D.past-1):$>=(D.sign>0?Math.min(u[E],x):-u[E])&&(k=D.past-1)}else if(S==="warp")a&&uk(D,h,r,i),D.call(d,r[3*C],r[3*C+1],r[3*C+2],h,y),r[3*E]=d[0],r[3*E+1]=d[1],r[3*E+2]=d[2];else if(S==="shape"){if(u[E]=a?dk(D,h,r,i,l):D.call(r[3*C],r[3*C+1],r[3*C+2],h,y)*h[D.scale],n){const A=4*D.c;for(let M=0;M<5;M++)c[5*E+M]=h[A+M]}}else if(S==="combine"){const A=u[E],M=u[C],F=h[4*D.texel+3];if(u[E]=D.fn(A,M,F),a&&fk(D,A,M,F,l),n){const $=D.share(A,M,F);for(let W=0;W<4;W++)c[5*E+W]=c[5*C+W]*(1-$)+c[5*E+W]*$;$<.5&&(c[5*E+4]=c[5*C+4])}}else a&&hk(D,h,u[E],l),u[E]=D.call(u[E],h,y)}}return u[0]};return p.colour=c.subarray(0,5),p.gradient=l.subarray(0,3),p}const zf=new Map;function Sc(e,t){const n=`${e}|${t}`;if(!zf.has(n)){const o=Array.from({length:e},(s,r)=>`l${r}`),a=Array.from({length:t},(s,r)=>`t[k + ${r}]`);zf.set(n,new Function("fn",`return (${[...o,"t","k"].join(", ")}) => fn(${[...o,...a].join(", ")})`))}return zf.get(n)}const Tf=new Map;function lk(e){if(Tf.has(e.structure))return Tf.get(e.structure);const t=pk(e);for(const n of t){if(n.k=4*n.texel+4,n.kind==="bound")continue;const o=yi(n.name)-(n.kind==="shape"?1:0);n.kind==="shape"&&(n.scale=n.k+o);const a={warp:4,shape:3,modify:1,combine:0}[n.kind];n.kind!=="combine"&&(n.call=Sc(a,o)(n.fn)),n.along&&(n.along=Sc(7,o)(n.along)),n.own&&(n.own=Sc(4,o)(n.own)),n.weight&&(n.weight=Sc(1,o)(n.weight))}return e.structure&&Tf.set(e.structure,t),t}const Cu=-1,w0=-2,ck=(e,t,n,o)=>e===Cu?+(n===o):t[e+4*n+o],Jt=new Float64Array(4),kc=new Float64Array(9);function uk({name:e,along:t,a:n,b:o,k:a,call:s},r,i,l){const u=l.frames,c=u[o];if(e==="opAffine"&&c===Cu)return void(u[n]=a);const d=i[3*o],h=i[3*o+1],f=i[3*o+2];for(let g=0;g<9;g++)kc[g]=c===w0?l[9*o+g]:ck(c,r,g%3,Math.floor(g/3));u[n]=w0,t||s(Jt,d,h,f,r,a);const p=Jt[0],v=Jt[1],m=Jt[2];for(let g=0;g<3;g++){const x=kc[3*g],_=kc[3*g+1],k=kc[3*g+2],b=9*n+3*g;t?(t(Jt,d,h,f,x,_,k,r,a),l[b]=Jt[0],l[b+1]=Jt[1],l[b+2]=Jt[2]):(s(Jt,d+Ln*x,h+Ln*_,f+Ln*k,r,a),l[b]=(Jt[0]-p)/Ln,l[b+1]=(Jt[1]-v)/Ln,l[b+2]=(Jt[2]-m)/Ln)}}function dk({own:e,call:t,a:n,b:o,k:a,scale:s},r,i,l,u){const c=i[3*o],d=i[3*o+1],h=i[3*o+2],f=r[s];let p;e?p=e(Jt,c,d,h,r,a)[0]:(p=t(c,d,h,r,a),Jt[1]=(t(c+Ln,d,h,r,a)-p)/Ln,Jt[2]=(t(c,d+Ln,h,r,a)-p)/Ln,Jt[3]=(t(c,d,h+Ln,r,a)-p)/Ln);const v=l.frames[o];for(let m=0;m<3;m++){const g=9*o+3*m;u[3*n+m]=v===w0?f*(Jt[1]*l[g]+Jt[2]*l[g+1]+Jt[3]*l[g+2]):v===Cu?f*Jt[1+m]:f*(Jt[1]*r[v+m]+Jt[2]*r[v+4+m]+Jt[3]*r[v+8+m])}return p*f}function fk({fn:e,weights:t,a:n,b:o},a,s,r,i){let l,u;if(t)t(Jt,a,s,r),l=Jt[0],u=Jt[1];else{const c=e(a,s,r);l=(e(a+Ln,s,r)-c)/Ln,u=(e(a,s+Ln,r)-c)/Ln}for(let c=0;c<3;c++)i[3*n+c]=l*i[3*n+c]+u*i[3*o+c]}function hk({call:e,weight:t,a:n,k:o},a,s,r){const i=t?t(s,a,o):(e(s+Ln,a,o)-e(s,a,o))/Ln;for(let l=0;l<3;l++)r[3*n+l]*=i}function pk({texels:e,length:t}){const n=[];n.byTexel=new Int32Array(t+1).fill(-1);for(let o=0;o<t;){if(n.byTexel[o]=n.length,e[4*o]===Fa||e[4*o]===co||e[4*o]===to){const[d,h,f]=e.subarray(4*o+1,4*o+4),[p,v,m,g]=e.subarray(4*o+8,4*o+12);n.push({kind:"bound",texel:o,sign:e[4*o]===co?-1:1,a:d,c:f,args:Array.from(e.subarray(4*o+4,4*o+8)),past:o+Qn+h,index:p,lipschitz:v,soFar:m,union:g,first:e[4*o]===to}),o+=Qn;continue}const a=zu[e[4*o]],{kind:s}=nt[a],[r,i,l]=e.subarray(4*o+1,4*o+4),u=Array.from(e.subarray(4*o+4,4*o+4+yi(a))),c={kind:s,name:a,texel:o,fn:Fr[a],a:r,b:i,c:l,args:u};Object.assign(c,{along:Fr[`${a}Along`],own:Fr[`${a}Gradient`],weights:Fr[`${a}Weights`],weight:Fr[`${a}Weight`]}),s==="shape"&&(c.scale=u.pop()),s==="combine"&&Object.assign(c,{takesK:nt[a].params.length>0,share:Fr[`${a}Share`]}),n.push(c),o+=1+vr(a)}n.byTexel[t]=n.length;for(const o of n)o.kind==="bound"&&([o.pastTexel,o.past]=[o.past,n.byTexel[o.past]]);return n}const Ln=1e-6,wg=[0,0,0,2],mk=16,vk=256,gk=2048,Kr=new Map,zc=new Map;let Mf=null,yk=0;function gh(e,t){const n=zk(e);if(Kr.has(n))return Kr.get(n);const o=xk(e,n);return t&&o.then(t),e.length>gk?Sg(e):bk(e)}function bk(e){const{sdf:t,region:n}=wk(e),o=n&&kk(t,n.lo,n.hi,mk);return o?Sk(o):Sg(e)}function xk(e,t){if(!zc.has(t)){Mf??=_k();const n=++yk,o=Object.fromEntries(Object.entries(e).filter(([,a])=>typeof a!="function"));zc.set(t,new Promise(a=>Mf.pending.set(n,a)).then(a=>(zc.delete(t),Kr.size>=vk&&Kr.delete(Kr.keys().next().value),Kr.set(t,a),a))),Mf.postMessage({id:n,program:o})}return zc.get(t)}function _k(){const e=new Worker(new URL("/sdf-editor/assets/surface-box.worker-iwyBE5kA.js",import.meta.url),{type:"module"});return e.pending=new Map,e.onmessage=({data:{id:t,box:n}})=>{e.pending.get(t)?.(n),e.pending.delete(t)},e}function wk(e){const[t,n,o,a]=e.bound&&e.bound[3]<1e30?e.bound:wg,s=a<1e-6?null:{lo:[t-a,n-a,o-a],hi:[t+a,n+a,o+a]};return{sdf:rk(e,{bounds:!1}),region:s}}const Sg=({bound:e})=>{const[t,n,o,a]=e&&e[3]<1e30?e:wg;return{centre:[t,n,o],half:[a,a,a]}},Sk=({lo:e,hi:t,points:n})=>({centre:e.map((o,a)=>(o+t[a])/2),half:e.map((o,a)=>(t[a]-o)/2),points:Float32Array.from(n)});function kk(e,t,n,o){const a=[],s=t.map((u,c)=>(n[c]-u)/o),r=.5*Math.hypot(...s),i=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let u=0;u<o;u++)for(let c=0;c<o;c++)for(let d=0;d<o;d++){const h=[t[0]+(u+.5)*s[0],t[1]+(c+.5)*s[1],t[2]+(d+.5)*s[2]];if(!(Math.abs(e(...h))>=r)){a.push(...h);for(let f=0;f<3;f++)i[f]=Math.min(i[f],h[f]-1.5*s[f]),l[f]=Math.max(l[f],h[f]+1.5*s[f])}}return i[0]<=l[0]?{lo:i,hi:l,points:a}:null}function zk(e){let t=2166136261;for(const n of new Uint32Array(e.texels.buffer,e.texels.byteOffset,e.texels.length))t=Math.imul(t^n,16777619);return`${e.structure}|${t>>>0}`}const kg=.8;function Xp(e,t,n,o=0){const a=r=>(e.setTarget(e.target.copyFromFloats(...r.centre)),e.radius=yh(e,r,n/(1-o),kg*(1-o)),Yp(e)),s=a(gh(hr(t),r=>Yp(e)===s&&a(r)))}function yh({alpha:e,beta:t,fov:n},{centre:o,half:a,points:s},r,i=kg){const l=[Math.cos(e)*Math.sin(t),Math.cos(t),Math.sin(e)*Math.sin(t)],u=Ck([l[2],0,-l[0]]),c=Mk(l,u),d=i*Math.tan(n/2),h=d*r;let f=0;for(const p of Tk(o,a,s)){const v=Math.max(Math.abs(Cf(p,u))/h,Math.abs(Cf(p,c))/d);f=Math.max(f,Cf(p,l)+v)}return f}function*Tk(e,t,n){if(n?.length)for(let o=0;o<n.length;o+=3)yield[n[o]-e[0],n[o+1]-e[1],n[o+2]-e[2]];else for(let o=0;o<8;o++)yield t.map((a,s)=>o&1<<s?a:-a)}const Cf=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Mk=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ck=e=>{const t=Math.hypot(...e)||1;return e.map(n=>n/t)},Yp=e=>[e.alpha,e.beta,e.radius,...e.target.asArray()].join(),Rf={x:[1,0,0],y:[0,1,0],z:[0,0,1]},Rk={x:[0,Math.PI/2],y:[-Math.PI/2,.01],z:[-Math.PI/2,Math.PI/2]},Qp=[32,32,36,255],Af=.8;function Ak({engine:e,canvas:t,march:n}){const o=new ur(e,{virtual:!0}),a=new $0("preview",.8,1.1,5,pe.Zero(),o);a.minZ=.01;const s={mode:"shaded",axis:"z",offset:0};let r={centre:[0,0,0],half:[1,1,1]};const i=()=>[0,1,2].filter(y=>s.mode==="shaded"||Rf[s.axis][y]===0),l=()=>Math.max(...i().map(y=>r.half[y])),u=()=>{const y=Rf[s.axis];return[...y,y[0]*r.centre[0]+y[1]*r.centre[1]+y[2]*r.centre[2]+s.offset]},c=new pe(0,1,0),d=lu({scene:o,camera:a,light:c,size:()=>({width:t.width,height:t.height}),own:!1,refines:!1,settings:()=>({...n(),occluded:!1,selected:0,debug:s.mode==="distance"?"slice":"none",slice:u()})}),h=t.getContext("2d");let f=!0,p=!1,v=null,m=0;function g(){const y=d.program();r=gh(y,F=>d.program()===y&&(r=F)),a.target.set(...r.centre);const A=e.scenes[0]?.activeCamera;s.mode==="distance"?[a.alpha,a.beta]=Rk[s.axis]:A?.alpha!==void 0&&([a.alpha,a.beta]=[A.alpha,A.beta]);const M=t.width/t.height;s.mode==="distance"?a.radius=l()/(Af*Math.tan(a.fov/2)*Math.min(1,M)):a.radius=yh(a,r,M,Af),m=2}function x(y,A,M){const F=[A,M],$=[-1,-1];for(let V=0;V<M;V++)for(let q=0;q<A;q++)y(V,q)&&(F[0]=Math.min(F[0],q),F[1]=Math.min(F[1],V),$[0]=Math.max($[0],q+1),$[1]=Math.max($[1],V+1));if($[0]<0)return;const W=2*a.radius*Math.tan(a.fov/2)/M,B=a.getDirection(pe.Right()).scale(W*((F[0]+$[0]-A)/2)),T=a.getDirection(pe.Down()).scale(W*((F[1]+$[1]-M)/2));a.target.addInPlace(B).addInPlace(T),a.radius*=Math.max($[0]-F[0],$[1]-F[1])/(Af*Math.min(A,M))}function _(){a.viewport.height=e.getRenderWidth()/e.getRenderHeight()/(t.width/t.height)}function k(){if(!f||p||!t.width||!t.height)return;if(_(),a.getDirection(pe.Backward()).add(a.getDirection(pe.Up()).scale(.7)).add(a.getDirection(pe.Right()).scale(.3)).normalizeToRef(c),d.drawing()==="preparing")return D();const y=d.marches();d.march(),d.marches()!==y&&(p=!0,d.pixels().then(S).finally(()=>p=!1))}const b=e.onBeginFrameObservable.add(k),z=e.scenes[0],O=z?.onDisposeObservable.add(()=>C());function D(){h.fillStyle=`rgb(${Qp.slice(0,3).join()})`,h.fillRect(0,0,t.width,t.height),h.fillStyle="#bbb",h.font=`${Math.round(t.height/14)}px sans-serif`,h.textAlign="center",h.fillText("Preparing…",t.width/2,t.height/2)}function S({width:y,height:A,data:M}){if(!M||y!==t.width||A!==t.height)return;(v?.width!==y||v.height!==A)&&(v=h.createImageData(y,A));const F=2*a.radius*Math.tan(a.fov/2)/A,$=s.mode==="distance"?qk(l(),F):zg,W=v.data;for(let T=0;T<A;T++)for(let V=0;V<y;V++){const q=4*((A-1-T)*y+V),N=4*(T*y+V);M[q+1]>.5?$(M[q],W,N):W.set(Qp,N)}if(h.putImageData(v,0,0),!m)return;m--;const B=s.mode==="distance";x((T,V)=>{const q=4*((A-1-T)*y+V);return M[q+1]>.5&&(!B||M[q]<=0)},y,A)}let E=!1;function C(){E||(E=!0,e.onBeginFrameObservable.remove(b),z?.onDisposeObservable.remove(O),d.dispose(),o.dispose())}return{view:s,raymarcher:d,setNode(y,{reframe:A=!1}={}){y&&(d.setTree(y),A&&g())},frame:g,reach:()=>1.2*r.half[Rf[s.axis].indexOf(1)],orbit(y,A){a.alpha-=y,a.beta=Math.min(Math.PI-.01,Math.max(.01,a.beta-A))},zoom(y){a.radius*=y},setVisible(y){f=y},dispose:C}}function zg(e,t,n){t[n]=e%256,t[n+1]=Math.floor(e/256)%256,t[n+2]=Math.floor(e/65536),t[n+3]=255}const Ok=[.9,.6,.3],Ek=[.65,.85,1];function qk(e,t){const n=e/2;return(o,a,s)=>{const r=o/n,i=r>0?Ok:Ek,l=(1-Math.exp(-4*Math.abs(r)))*(.8+.2*Math.cos(4*Math.PI*r)),u=1-Pk(.5*t,1.5*t,Math.abs(o));for(let c=0;c<3;c++)a[s+c]=255*(i[c]*l+(1-i[c]*l)*u);a[s+3]=255}}const Pk=(e,t,n)=>{const o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},$k=20,js=2*$k,Tc=2*js,Ik=256,Dk=3*Math.PI/4,Bk=1.1,Nk=.85,Fk=.45,Zp=300;function Vk({engine:e,sdf:t,march:n}){const o=new ur(e,{virtual:!0}),a=new $0("icons",Dk,Bk,5,pe.Zero(),o);a.minZ=.01;const s=a.getDirection(pe.Backward()).add(new pe(0,.7,0)).normalize(),r=lu({scene:o,camera:a,light:s,own:!1,size:()=>({width:Tc,height:Tc}),refines:!1,settings:()=>({...n(),max_steps:Ik,samples:0,occluded:!1,selected:0,debug:"none",shading:"solid",grid:!1,rim:Fk})}),i=document.createElement("canvas");i.width=i.height=js;const l=i.getContext("2d",{willReadFrequently:!0}),u=l.createImageData(js,js),c=new Uint8ClampedArray(4),d=new EventTarget,h=new Map,f=new Map,p=new Map;let v=[],m=null,g=0,x=!0;const _=M=>JSON.stringify(M.serialize(!0));function k(){x=!1,v=[],f.clear(),t.traverse(F=>{const $=_(F);f.set(F.id,$),h.has($)||v.push(F.id)});const M=new Set(f.values());for(const F of h.keys())M.has(F)||h.delete(F)}let b=null;function z(M){const F=t.findNodeById(M),$=f.get(M);if(!F||h.has($))return null;if(b!==$&&r.setTree(F),b=$,["none","preparing"].includes(r.drawing()))return v.unshift(M),null;const W=gh(r.program(),()=>{h.delete($),v.push(M)});return a.target.set(...W.centre),a.radius=yh(a,W,1,Nk),a.viewport.height=e.getRenderWidth()/e.getRenderHeight(),r.march(!0),r.pixels().then(({data:B})=>{if(!B)return;for(let V=0;V<js;V++)for(let q=0;q<js;q++){const N=[0,0,0,0];for(const[J,re]of[[0,0],[0,1],[1,0],[1,1]]){const Z=4*((Tc-1-(2*V+J))*Tc+2*q+re);if(!(B[Z+1]<=.5)){zg(B[Z],c,0);for(let ue=0;ue<3;ue++)N[ue]+=c[ue];N[3]++}}const H=4*(V*js+q);for(let J=0;J<3;J++)u.data[H+J]=N[3]?N[J]/N[3]:0;u.data[H+3]=255*N[3]/4}l.putImageData(u,0,0);const T=i.toDataURL();h.set($,T),p.set(M,T),d.dispatchEvent(new Event("icons"))})}const O=new Float32Array(16);function D(){const M=e.scenes[0]?.activeCamera?.getViewMatrix().m;M&&M.some((F,$)=>F!==O[$])&&(O.set(M),g=performance.now()+Zp),!(m||performance.now()<g)&&(x&&k(),v.length&&(m=z(v.shift())?.finally(()=>m=null)??null))}const S=e.onBeginFrameObservable.add(D),E=t.onNeedsRedrawObservable.add(()=>{g=performance.now()+Zp,x=!0}),C=e.scenes[0],y=C?.onDisposeObservable.add(()=>A());function A(){e.onBeginFrameObservable.remove(S),t.onNeedsRedrawObservable.remove(E),C?.onDisposeObservable.remove(y),r.dispose(),o.dispose()}return{iconFor(M){const F=h.get(f.get(M));return{url:F??p.get(M)??null,ready:!!F}},events:d,dispose:A}}const Tg={shape:{color:"#f2a65a"},combine:{color:"#6aa9ff"},warp:{color:"#b993f5"},modify:{color:"#5fd08f"}},Mg="/sdf-editor/op-icons/",Of=(e,t,n)=>`${Mg}${n?"small/":""}${e}${t>1?`@${t}x`:""}.png`,uu=(e,t=!1)=>e?.startsWith("bjs")?{src:`${Mg}babylon.svg`}:{src:Of(e,1,t),srcset:`${Of(e,2,t)} 2x, ${Of(e,3,t)} 3x`},Lk={class:"outliner column no-wrap fit","data-outliner":""},Gk={class:"outliner-head row items-center no-wrap"},Uk={key:0,class:"text-caption text-grey-6"},jk=["aria-level","aria-selected","aria-expanded","data-id","onClick","onDblclick","onContextmenu","onDragstart","onDragover"],Wk=["aria-label","onClick"],Hk={key:1,class:"toggle"},Kk=["src"],Xk={key:1,class:"mark"},Yk=["value","onBlur"],Qk={key:3,class:"name ellipsis"},Zk={key:4,class:"badge"},Jk=["aria-label","aria-pressed","onClick"],e4=["onPointerdown"],Ef=14,t4="opTranslate",n4="opRotateY",o4="opScale",Gs=24,Jp=8,em=48,a4={__name:"SceneOutliner",props:{root:{type:Object,required:!0}},setup(e){const t=[{kind:"viewport",label:"Show in viewport (H hides)",on:vb,off:mb},{kind:"render",label:"Show when Rendered",on:bv,off:yv}],n=e,o=Bt("sdf_scene"),a=Bt("state"),s=Bt("doSelect"),r=Bt("engine",null),i=ae(null),l=Bt("validateDrop"),u=Bt("global_settings"),c=Bt("viewport"),d=ae(!!o.value?.root?.view);Ce(()=>o.value,X=>d.value=!!X?.root?.view);const h=Q0(),f=go(null),p=ae(0),v=()=>p.value++;Ce(o,X=>{f.value?.events.removeEventListener("icons",v),f.value?.dispose(),f.value=X&&r?.value&&!r.value.isDisposed?Vk({engine:r.value,sdf:X,march:()=>u.value.display.raymarch}):null,f.value?.events.addEventListener("icons",v)},{immediate:!0,flush:"sync"}),It(()=>f.value?.dispose());const m=X=>p.value>=0&&f.value?.iconFor(X).url,g=X=>Ur[X]?.kind??"shape",x=X=>/Smooth/.test(X)?"~":/Chamfer/.test(X)?"/":"",_=X=>Math.abs(X)>=100?X.toFixed(0):Number(X.toPrecision(2)).toString(),k=X=>{const[U]=Ur[X.op]?.args?.[0]??[];return g(X.op)==="combine"&&typeof X.args?.[U]=="number"?`${U} ${_(X.args[U])}`:""},b=X=>{const U=X.material;return g(X.op)!=="shape"||typeof U?.r!="number"?"":`rgb(${[U.r,U.g,U.b].map(ne=>Math.round(ne*255)).join(",")})`},z=(X,U)=>Math.abs(X-U)<1e-5,O=(X,U)=>Array.isArray(X)?X.every((ne,ce)=>z(ne,U[ce])):z(X,U);function D(X){if(X.op==="opTransform"){const ce=X.args.transform,Fe=[0,4,8].map(st=>[ce[st],ce[st+1],ce[st+2]]),vt=Fe.map(st=>Math.hypot(...st)),Gt=Fe.some((st,Me)=>st.some((Ze,tt)=>!z(Ze/vt[Me],Me===tt?1:0)));return[[12,13,14].some(st=>!z(ce[st],0))&&t4,Gt&&n4,vt.some(st=>!z(st,1))&&o4].filter(Boolean)}const U=Ur[X.op]?.defaults??{};return/^op(Translate|Rotate[XYZE]|Scale)$/.test(X.op)&&Object.entries(U).every(([ce,Fe])=>O(X.args[ce],Fe))?[]:[X.op]}const S=X=>{const U=new Map;for(const ne of X.modifiers)for(const ce of D(ne))(U.get(ce)??U.set(ce,{icon:ce,kind:g(ne.op),titles:[]}).get(ce)).titles.push(Ur[ne.op]?.title??ne.op);return[...U.values()].map(ne=>({...ne,titles:ne.titles.join(", ")}))},E=X=>X?X.name||Ur[X.op]?.title||X.def?.title||X.op:"",C=X=>!!X&&l(X.id),y=Ks(new Set),A=I(()=>{const X=[],U=(ne,ce,Fe)=>{if(X.push({node:ne,depth:ce,ancestors:Fe,kind:g(ne.op),mark:x(ne.op),badge:k(ne),swatch:b(ne),modifiers:S(ne)}),!y.has(ne.id))for(const vt of ne.children)U(vt,ce+1,[...Fe,ne.id])};return U(n.root,0,[]),X}),M=ae(0),F=ae(0);let $;no(()=>($=new ResizeObserver(()=>F.value=J.value?.clientHeight??0)).observe(J.value)),It(()=>$?.disconnect());const W=I(()=>{const X=Math.max(0,Math.floor(M.value/Gs)-Jp)&-2,U=Math.min(A.value.length,Math.ceil((M.value+F.value)/Gs)+Jp);return{first:X,rows:A.value.slice(X,U)}}),B=I(()=>a.value.selected_shape_id),T=I(()=>new Set(a.value.selection));Ce(B,X=>{const U=A.value.findIndex(ce=>ce.node.id===X)*Gs,ne=J.value;U<0||!ne||(U<ne.scrollTop?ne.scrollTop=U:U+Gs>ne.scrollTop+ne.clientHeight&&(ne.scrollTop=U+Gs-ne.clientHeight))});const V=()=>A.value.find(X=>X.node.id===B.value)?.node??n.root,q=ae(null),N=ae(null);function H({target:X,detail:{id:U,x:ne,y:ce}}){const Fe=U&&o.value.findNodeById(U)||n.root;s(Fe);const vt=X.getBoundingClientRect();Kt(()=>N.value?.show({clientX:vt.left+ne,clientY:vt.top+ce,target:X}))}no(()=>addEventListener("node-menu",H)),It(()=>removeEventListener("node-menu",H));const J=ae(null),re=()=>J.value?.focus(),Z=(X,U={})=>{U.ctrlKey||U.metaKey?nh(a.value,X.id):U.shiftKey?Wb(a.value,ue(X)):(vi(a.value,X.id),s(X)),J.value?.focus()},ue=X=>{const U=A.value.map(vt=>vt.node.id),ne=U.indexOf(X.id),ce=U.indexOf(B.value);if(ce<0)return[X.id];const Fe=U.slice(Math.min(ce,ne),Math.max(ce,ne)+1);return ce>ne?Fe.reverse():Fe},ie=X=>T.value.has(X.id)?a.value.selected_shape_id=X.id:Z(X),te=X=>y.has(X.id)?y.delete(X.id):y.add(X.id),de=()=>{const X=q.value??V();return C(X)?X:X.parent??n.root},ke=()=>{y.delete(de().id),q.value=null,a.value.add=(a.value.add??0)+1};function Ie(X){if(!X?.parent)return;const U=o.value.duplicateNode(X.id,!0);U&&Z(U)}function $e(X){if(!X?.parent)return;const U=X.parent.children,ne=U.indexOf(X),ce=U[ne+1]??U[ne-1]??X.parent;o.value.removeNodeById(X.id),Z(ce)}const De=ae(null);let Oe=null;const K=X=>Oe=X,le=()=>{Oe?.(),Oe=null},me=ae(""),_e=X=>(me.value=X?E(X):"",De.value=X?.id??null);function He(X,U){if(De.value!==X.id)return;De.value=null;const ne=U.target.value.trim();ne&&ne!==E(X)&&(X.name=ne),re()}const Pe=()=>a.value.group=(a.value.group??0)+1;function he(X){if(X.key.toLowerCase()==="g"&&(X.ctrlKey||X.metaKey))return X.preventDefault(),Pe();if(Av(X,a.value,o.value))return;const U=V(),ne=A.value.findIndex(st=>st.node===U),ce=st=>A.value[ne+st]&&Z(A.value[ne+st].node),Fe=X.key,Gt={ArrowDown:()=>ce(1),ArrowUp:()=>ce(-1),ArrowRight:()=>U.children.length&&y.has(U.id)?te(U):ce(1),ArrowLeft:()=>U.children.length&&!y.has(U.id)?te(U):U.parent&&Z(U.parent),F2:()=>_e(U),Delete:()=>$e(U),x:()=>!X.shiftKey&&$e(U),D:()=>X.shiftKey&&Ie(U),A:()=>X.shiftKey&&(q.value=null,ke())}[Fe.length===1&&X.shiftKey?Fe.toUpperCase():Fe];!Gt||X.ctrlKey||X.metaKey||X.altKey||(X.preventDefault(),Gt())}const xe=ae(null),ye=ae(null),Re=(X,U)=>{for(let ne=X;ne;ne=ne.parent)if(ne===U)return!0;return!1};function be(X,U){xe.value=U,X.dataTransfer.effectAllowed="move",X.dataTransfer.setData("text/plain",String(U.id))}function Ae(X,U,ne){const ce=(U-X.top)/X.height,Fe=C(ne.node);return Fe&&ce>.25&&ce<.75?"into":ne.node.parent?ce<.5?"before":"after":Fe?"into":null}function Le(X,U,ne){const ce=xe.value,Fe=ce&&Ae(U,ne,X),vt=Fe==="into"?X.node:X.node.parent;return!Fe||!ce.parent||Re(X.node,ce)||!C(vt)?!!(ye.value=null):(ye.value={id:X.node.id,place:Fe,node:X.node},!0)}function ot(X,U){Le(U,X.currentTarget.getBoundingClientRect(),X.clientY)&&X.preventDefault()}function ut(X){X.preventDefault(),Be()}const dt=matchMedia("(pointer: coarse)").matches;function ft(X,U){const ne=document.elementFromPoint(X,U)?.closest("[role=treeitem]"),ce=ne&&A.value.find(Fe=>Fe.node.id===Number(ne.dataset.id));ce?Le(ce,ne.getBoundingClientRect(),U):ye.value=null}function ve(X,U){X.preventDefault();const ne=X.currentTarget;ne.setPointerCapture(X.pointerId),xe.value=U.node;let ce=X.clientX,Fe=X.clientY,vt=0;const Gt=tt=>{[ce,Fe]=[tt.clientX,tt.clientY],ft(ce,Fe)},st=()=>{const tt=J.value.getBoundingClientRect(),zt=Math.min(0,Fe-tt.top-em)||Math.max(0,Fe-tt.bottom+em);zt&&(J.value.scrollTop+=zt*.25,ft(ce,Fe)),vt=requestAnimationFrame(st)},Me=tt=>{cancelAnimationFrame(vt);for(const zt of["pointermove","pointerup","pointercancel"])ne.removeEventListener(zt,Ze[zt]);tt.type==="pointerup"?Be():xe.value=ye.value=null},Ze={pointermove:Gt,pointerup:Me,pointercancel:Me};for(const[tt,zt]of Object.entries(Ze))ne.addEventListener(tt,zt);vt=requestAnimationFrame(st)}function Be(){const X=xe.value,U=ye.value;if(xe.value=ye.value=null,!X||!U)return;const ne=U.place==="into"?U.node:U.node.parent;let ce=U.place==="into"?ne.children.length:ne.children.indexOf(U.node)+(U.place==="after"?1:0);X.parent===ne&&ne.children.indexOf(X)<ce&&ce--,y.delete(ne.id),o.value.moveNode(X.id,ne.id,ce),Z(X)}const je=(X,U)=>{const ne=X?.parent?.children??[],ce=ne.indexOf(X)+U;return ne.includes(X)&&ce>=0&&ce<ne.length};function Je(X,U){je(X,U)&&(o.value.moveNode(X.id,X.parent.id,X.parent.children.indexOf(X)+U),Z(X))}const pt=X=>C(X?.parent?.parent);function Ot(X){if(!pt(X))return;const U=X.parent,ne=U.parent;o.value.moveNode(X.id,ne.id,ne.children.indexOf(U)+1),Z(X)}const Nt=[{label:"Scene JSON at node",text:X=>JSON.stringify(X.serialize(!0),null,"  ")},{label:"Shadertoy (GLSL)",text:X=>Ep(X,"shadertoy",r?.value)},{label:"compute.toys (WGSL)",text:X=>Ep(X,"computetoys",r?.value)}];function yt(X){try{Y0(X.text(q.value??V())).then(()=>h.notify({message:`Copied ${X.label}`}),()=>{})}catch(U){h.notify({type:"negative",message:`Cannot export: ${U.message}`})}}return(X,U)=>(G(),se("div",Lk,[L("div",Gk,[U[27]||(U[27]=L("span",{class:"col text-caption"},"Scene",-1)),w(We,{flat:"",dense:"",round:"",size:"sm",icon:"mdi-plus","aria-label":"Add",onClick:ke},{default:P(()=>[w(Ge,null,{default:P(()=>[ee("Add to "+we(E(de()))+" (Shift A)",1)]),_:1})]),_:1})]),L("div",{class:"row-item camera-row",role:"button",tabindex:"0",onClick:U[4]||(U[4]=ne=>Q(c).defaultView?.go()),onContextmenu:U[5]||(U[5]=Dn(()=>{},["prevent"]))},[U[31]||(U[31]=L("span",{class:"toggle"},null,-1)),w(Q(Ub),{size:14,class:"camera-icon"}),U[32]||(U[32]=L("span",{class:"col name"},"Camera",-1)),d.value?Ne("",!0):(G(),se("span",Uk,"no default view")),w(Ge,{delay:600},{default:P(()=>[ee(we(d.value?"Click to view from the default view":"Right-click to set the default view"),1)]),_:1}),w(Zo,{"context-menu":"","touch-position":"",onBeforeShow:U[3]||(U[3]=ne=>d.value=Q(c).defaultView?.has())},{default:P(()=>[w(nr,{dense:"",dark:"",style:{"min-width":"180px"}},{default:P(()=>[et((G(),Se(At,{clickable:"",onClick:U[0]||(U[0]=ne=>{Q(c).defaultView.set(),d.value=!0})},{default:P(()=>[w(Ue,null,{default:P(()=>U[28]||(U[28]=[ee("Set Default View")])),_:1})]),_:1})),[[bt]]),et((G(),Se(At,{clickable:"",disable:!d.value,onClick:U[1]||(U[1]=ne=>Q(c).defaultView.go())},{default:P(()=>[w(Ue,null,{default:P(()=>U[29]||(U[29]=[ee("View from Default")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"",disable:!d.value,onClick:U[2]||(U[2]=ne=>{Q(c).defaultView.clear(),d.value=!1})},{default:P(()=>[w(Ue,null,{default:P(()=>U[30]||(U[30]=[ee("Clear Default View")])),_:1})]),_:1},8,["disable"])),[[bt]])]),_:1})]),_:1})],32),L("div",{ref_key:"list",ref:J,class:"outliner-rows col",role:"tree","aria-label":"Scene",tabindex:"0",onKeydown:he,onScroll:U[15]||(U[15]=ne=>M.value=J.value.scrollTop)},[L("div",{style:on({height:`${A.value.length*Gs}px`})},[L("div",{style:on({transform:`translateY(${W.value.first*Gs}px)`})},[(G(!0),se(Xe,null,ht(W.value.rows,ne=>(G(),se("div",{key:ne.node.id,role:"treeitem",class:Rt(["row-item",{selected:T.value.has(ne.node.id),active:ne.node.id===B.value,dragging:xe.value===ne.node,[`drop-${ye.value?.place}`]:ye.value?.id===ne.node.id}]),"aria-level":ne.depth+1,"aria-selected":T.value.has(ne.node.id),"aria-expanded":ne.node.children.length?!y.has(ne.node.id):void 0,"data-id":ne.node.id,style:on({paddingLeft:`${ne.depth*Ef+2}px`,"--drop-indent":`${ne.depth*Ef+20}px`}),draggable:"true",onClick:ce=>Z(ne.node,ce),onDblclick:ce=>_e(ne.node),onContextmenu:ce=>ie(ne.node),onDragstart:ce=>be(ce,ne.node),onDragover:ce=>ot(ce,ne),onDragend:U[13]||(U[13]=ce=>ye.value=null),onDrop:U[14]||(U[14]=ce=>ut(ce))},[(G(!0),se(Xe,null,ht(ne.ancestors,(ce,Fe)=>(G(),se("span",{key:Fe,class:Rt(["guide",{tinted:ce===B.value}]),style:on({left:`${Fe*Ef+10}px`})},null,6))),128)),ne.node.children.length?(G(),se("button",{key:0,type:"button",class:"toggle","aria-label":y.has(ne.node.id)?"Open":"Close",onClick:Dn(ce=>te(ne.node),["stop"])},[w(Bn,{name:"mdi-menu-right",class:Rt({open:!y.has(ne.node.id)})},null,8,["class"])],8,Wk)):(G(),se("span",Hk)),L("span",{class:"type",style:on({color:Q(Tg)[ne.kind]?.color})},[m(ne.node.id)?(G(),se("img",{key:0,class:"thumb",src:m(ne.node.id),alt:""},null,8,Kk)):Ne("",!0),L("img",lr({class:"op",ref_for:!0},Q(uu)(ne.node.op,!0),{alt:"",draggable:"false"}),null,16),ne.mark?(G(),se("span",Xk,we(ne.mark),1)):Ne("",!0)],4),De.value===ne.node.id?(G(),se("input",{key:2,class:"rename",value:me.value,onInput:U[6]||(U[6]=ce=>me.value=ce.target.value),"aria-label":"Name",onVnodeMounted:U[7]||(U[7]=({el:ce})=>(ce.focus(),ce.select())),onClick:U[8]||(U[8]=Dn(()=>{},["stop"])),onKeydown:[U[9]||(U[9]=Dn(()=>{},["stop"])),U[10]||(U[10]=Qs(ce=>ce.target.blur(),["enter"])),U[11]||(U[11]=Qs(ce=>De.value=null,["esc"]))],onBlur:ce=>He(ne.node,ce)},null,40,Yk)):(G(),se("span",Qk,we(E(ne.node)),1)),(G(!0),se(Xe,null,ht(ne.modifiers,ce=>(G(),se("span",{key:ce.icon,class:"modifier"},[L("img",lr({class:"op",ref_for:!0},Q(uu)(ce.icon,!0),{alt:"",draggable:"false"}),null,16),w(Ge,null,{default:P(()=>[ee(we(ce.titles),1)]),_:2},1024)]))),128)),U[33]||(U[33]=L("span",{class:"col"},null,-1)),ne.badge?(G(),se("span",Zk,we(ne.badge),1)):Ne("",!0),ne.swatch?(G(),se("span",{key:5,class:"swatch",style:on({background:ne.swatch})},null,4)):Ne("",!0),ne.node.parent?(G(),se(Xe,{key:6},ht(t,ce=>L("button",{key:ce.kind,type:"button",class:Rt(["visibility",{off:ne.node.hidden?.[ce.kind]}]),"aria-label":ce.label,"aria-pressed":!ne.node.hidden?.[ce.kind],onClick:Dn(Fe=>ne.node.setHidden(ce.kind,!ne.node.hidden?.[ce.kind]),["stop"])},[(G(),Se(Ao(ne.node.hidden?.[ce.kind]?ce.off:ce.on),{size:13})),w(Ge,null,{default:P(()=>[ee(we(ce.label),1)]),_:2},1024)],10,Jk)),64)):Ne("",!0),Q(dt)&&ne.node.parent?(G(),se("span",{key:7,class:"grip","aria-label":"Drag to move",onPointerdown:ce=>ve(ce,ne),onClick:U[12]||(U[12]=Dn(()=>{},["stop"]))},[w(Bn,{name:"mdi-drag-horizontal-variant"})],40,e4)):Ne("",!0)],46,jk))),128))],4)],4)],544),w(Zo,{ref_key:"nodeMenu",ref:N,"context-menu":"","touch-position":"",target:X.$refs.list,onBeforeShow:U[24]||(U[24]=ne=>q.value=V()),onHide:U[25]||(U[25]=ne=>le())},{default:P(()=>[w(nr,{dense:"",style:{"min-width":"220px"}},{default:P(()=>[et((G(),Se(At,{clickable:"",disable:!C(q.value),onClick:ke},{default:P(()=>[w(Ue,null,{default:P(()=>U[34]||(U[34]=[ee("Add")])),_:1}),w(Ue,{side:""},{default:P(()=>U[35]||(U[35]=[ee("Shift A")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"",disable:!q.value?.parent,onClick:U[16]||(U[16]=ne=>Q(a).modify=(Q(a).modify??0)+1)},{default:P(()=>[w(Ue,null,{default:P(()=>U[36]||(U[36]=[ee("Add Modifier…")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"",disable:!q.value?.parent,onClick:Pe},{default:P(()=>[w(Ue,null,{default:P(()=>U[37]||(U[37]=[ee("Group…")])),_:1}),w(Ue,{side:""},{default:P(()=>U[38]||(U[38]=[ee("Ctrl G")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"",disable:!q.value?.parent,onClick:U[17]||(U[17]=ne=>Ie(q.value))},{default:P(()=>[w(Ue,null,{default:P(()=>U[39]||(U[39]=[ee("Duplicate")])),_:1}),w(Ue,{side:""},{default:P(()=>U[40]||(U[40]=[ee("Shift D")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"",onClick:U[18]||(U[18]=ne=>K(()=>_e(q.value)))},{default:P(()=>[w(Ue,null,{default:P(()=>U[41]||(U[41]=[ee("Rename")])),_:1}),w(Ue,{side:""},{default:P(()=>U[42]||(U[42]=[ee("F2")])),_:1})]),_:1})),[[bt]]),et((G(),Se(At,{clickable:"",disable:!q.value?.parent,onClick:U[19]||(U[19]=ne=>$e(q.value))},{default:P(()=>[w(Ue,null,{default:P(()=>U[43]||(U[43]=[ee("Delete")])),_:1}),w(Ue,{side:""},{default:P(()=>U[44]||(U[44]=[ee("X")])),_:1})]),_:1},8,["disable"])),[[bt]]),w(Ga),et((G(),Se(At,{clickable:"",disable:!je(q.value,-1),onClick:U[20]||(U[20]=ne=>Je(q.value,-1))},{default:P(()=>[w(Ue,null,{default:P(()=>U[45]||(U[45]=[ee("Move Up")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"",disable:!je(q.value,1),onClick:U[21]||(U[21]=ne=>Je(q.value,1))},{default:P(()=>[w(Ue,null,{default:P(()=>U[46]||(U[46]=[ee("Move Down")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"",disable:!pt(q.value),onClick:U[22]||(U[22]=ne=>Ot(q.value))},{default:P(()=>[w(Ue,null,{default:P(()=>[ee("Move Out of "+we(E(q.value?.parent)),1)]),_:1})]),_:1},8,["disable"])),[[bt]]),w(Ga),et((G(),Se(At,{clickable:"",onClick:U[23]||(U[23]=ne=>i.value=q.value)},{default:P(()=>[w(Ue,null,{default:P(()=>U[47]||(U[47]=[ee("Export code…")])),_:1})]),_:1})),[[bt]]),w(At,{clickable:""},{default:P(()=>[w(Ue,null,{default:P(()=>U[48]||(U[48]=[ee("Copy as")])),_:1}),w(Ue,{side:""},{default:P(()=>[w(Bn,{name:"mdi-chevron-right"})]),_:1}),w(Zo,{anchor:"top end",self:"top start"},{default:P(()=>[w(nr,{dense:""},{default:P(()=>[(G(),se(Xe,null,ht(Nt,ne=>et(w(At,{key:ne.label,clickable:"",onClick:ce=>yt(ne)},{default:P(()=>[w(Ue,null,{default:P(()=>[ee(we(ne.label),1)]),_:2},1024)]),_:2},1032,["onClick"]),[[bt]])),64))]),_:1})]),_:1})]),_:1})]),_:1})]),_:1},8,["target"]),w(pg,{node:i.value,onClose:U[26]||(U[26]=ne=>i.value=null)},null,8,["node"])]))}},s4=$t(a4,[["__scopeId","data-v-b77e9a2f"]]);function Hn(e,t,n){return n<=t?t:Math.min(n,Math.max(t,e))}function tm(e,t,n){if(n<=t)return t;const o=n-t+1;let a=t+(e-t)%o;return a<t&&(a=o+a),a===0?0:a}const nm="q-slider__marker-labels",r4=e=>({value:e}),i4=({marker:e})=>oe("div",{key:e.value,style:e.style,class:e.classes},e.label),bh=[34,37,40,33,39,38],Cg={...oo,...mi,min:{type:Number,default:0},max:{type:Number,default:100},innerMin:Number,innerMax:Number,step:{type:Number,default:1,validator:e=>e>=0},snap:Boolean,vertical:Boolean,reverse:Boolean,color:String,markerLabelsClass:String,label:Boolean,labelColor:String,labelTextColor:String,labelAlways:Boolean,switchLabelSide:Boolean,markers:[Boolean,Number],markerLabels:[Boolean,Array,Object,Function],switchMarkerLabelsSide:Boolean,trackImg:String,trackColor:String,innerTrackImg:String,innerTrackColor:String,selectionColor:String,selectionImg:String,thumbSize:{type:String,default:"20px"},trackSize:{type:String,default:"4px"},disable:Boolean,readonly:Boolean,dense:Boolean,tabindex:[String,Number],thumbColor:String,thumbPath:{type:String,default:"M 4, 10 a 6,6 0 1,0 12,0 a 6,6 0 1,0 -12,0"}},Rg=["pan","update:modelValue","change"];function Ag({updateValue:e,updatePosition:t,getDragging:n,formAttrs:o}){const{props:a,emit:s,slots:r,proxy:{$q:i}}=wt(),l=ao(a,i),u=_u(o),c=ae(!1),d=ae(!1),h=ae(!1),f=ae(!1),p=I(()=>a.vertical===!0?"--v":"--h"),v=I(()=>"-"+(a.switchLabelSide===!0?"switched":"standard")),m=I(()=>a.vertical===!0?a.reverse===!0:a.reverse!==(i.lang.rtl===!0)),g=I(()=>isNaN(a.innerMin)===!0||a.innerMin<a.min?a.min:a.innerMin),x=I(()=>isNaN(a.innerMax)===!0||a.innerMax>a.max?a.max:a.innerMax),_=I(()=>a.disable!==!0&&a.readonly!==!0&&g.value<x.value),k=I(()=>{if(a.step===0)return Be=>Be;const ve=(String(a.step).trim().split(".")[1]||"").length;return Be=>parseFloat(Be.toFixed(ve))}),b=I(()=>a.step===0?1:a.step),z=I(()=>_.value===!0?a.tabindex||0:-1),O=I(()=>a.max-a.min),D=I(()=>x.value-g.value),S=I(()=>ke(g.value)),E=I(()=>ke(x.value)),C=I(()=>a.vertical===!0?m.value===!0?"bottom":"top":m.value===!0?"right":"left"),y=I(()=>a.vertical===!0?"height":"width"),A=I(()=>a.vertical===!0?"width":"height"),M=I(()=>a.vertical===!0?"vertical":"horizontal"),F=I(()=>{const ve={role:"slider","aria-valuemin":g.value,"aria-valuemax":x.value,"aria-orientation":M.value,"data-step":a.step};return a.disable===!0?ve["aria-disabled"]="true":a.readonly===!0&&(ve["aria-readonly"]="true"),ve}),$=I(()=>`q-slider q-slider${p.value} q-slider--${c.value===!0?"":"in"}active inline no-wrap `+(a.vertical===!0?"row":"column")+(a.disable===!0?" disabled":" q-slider--enabled"+(_.value===!0?" q-slider--editable":""))+(h.value==="both"?" q-slider--focus":"")+(a.label||a.labelAlways===!0?" q-slider--label":"")+(a.labelAlways===!0?" q-slider--label-always":"")+(l.value===!0?" q-slider--dark":"")+(a.dense===!0?" q-slider--dense q-slider--dense"+p.value:""));function W(ve){const Be="q-slider__"+ve;return`${Be} ${Be}${p.value} ${Be}${p.value}${v.value}`}function B(ve){const Be="q-slider__"+ve;return`${Be} ${Be}${p.value}`}const T=I(()=>{const ve=a.selectionColor||a.color;return"q-slider__selection absolute"+(ve!==void 0?` text-${ve}`:"")}),V=I(()=>B("markers")+" absolute overflow-hidden"),q=I(()=>B("track-container")),N=I(()=>W("pin")),H=I(()=>W("label")),J=I(()=>W("text-container")),re=I(()=>W("marker-labels-container")+(a.markerLabelsClass!==void 0?` ${a.markerLabelsClass}`:"")),Z=I(()=>"q-slider__track relative-position no-outline"+(a.trackColor!==void 0?` bg-${a.trackColor}`:"")),ue=I(()=>{const ve={[A.value]:a.trackSize};return a.trackImg!==void 0&&(ve.backgroundImage=`url(${a.trackImg}) !important`),ve}),ie=I(()=>"q-slider__inner absolute"+(a.innerTrackColor!==void 0?` bg-${a.innerTrackColor}`:"")),te=I(()=>{const ve=E.value-S.value,Be={[C.value]:`${100*S.value}%`,[y.value]:ve===0?"2px":`${100*ve}%`};return a.innerTrackImg!==void 0&&(Be.backgroundImage=`url(${a.innerTrackImg}) !important`),Be});function de(ve){const{min:Be,max:je,step:Je}=a;let pt=Be+ve*(je-Be);if(Je>0){const Ot=(pt-g.value)%Je;pt+=(Math.abs(Ot)>=Je/2?(Ot<0?-1:1)*Je:0)-Ot}return pt=k.value(pt),Hn(pt,g.value,x.value)}function ke(ve){return O.value===0?0:(ve-a.min)/O.value}function Ie(ve,Be){const je=ir(ve),Je=a.vertical===!0?Hn((je.top-Be.top)/Be.height,0,1):Hn((je.left-Be.left)/Be.width,0,1);return Hn(m.value===!0?1-Je:Je,S.value,E.value)}const $e=I(()=>a2(a.markers)===!0?a.markers:b.value),De=I(()=>{const ve=[],Be=$e.value,je=a.max;let Je=a.min;do ve.push(Je),Je+=Be;while(Je<je);return ve.push(je),ve}),Oe=I(()=>{const ve=` ${nm}${p.value}-`;return nm+`${ve}${a.switchMarkerLabelsSide===!0?"switched":"standard"}${ve}${m.value===!0?"rtl":"ltr"}`}),K=I(()=>a.markerLabels===!1?null:_e(a.markerLabels).map((ve,Be)=>({index:Be,value:ve.value,label:ve.label||ve.value,classes:Oe.value+(ve.classes!==void 0?" "+ve.classes:""),style:{...He(ve.value),...ve.style||{}}}))),le=I(()=>({markerList:K.value,markerMap:Pe.value,classes:Oe.value,getStyle:He})),me=I(()=>{const ve=D.value===0?"2px":100*$e.value/D.value;return{...te.value,backgroundSize:a.vertical===!0?`2px ${ve}%`:`${ve}% 2px`}});function _e(ve){if(ve===!1)return null;if(ve===!0)return De.value.map(r4);if(typeof ve=="function")return De.value.map(je=>{const Je=ve(je);return Ec(Je)===!0?{...Je,value:je}:{value:je,label:Je}});const Be=({value:je})=>je>=a.min&&je<=a.max;return Array.isArray(ve)===!0?ve.map(je=>Ec(je)===!0?je:{value:je}).filter(Be):Object.keys(ve).map(je=>{const Je=ve[je],pt=Number(je);return Ec(Je)===!0?{...Je,value:pt}:{value:pt,label:Je}}).filter(Be)}function He(ve){return{[C.value]:`${100*(ve-a.min)/O.value}%`}}const Pe=I(()=>{if(a.markerLabels===!1)return null;const ve={};return K.value.forEach(Be=>{ve[Be.value]=Be}),ve});function he(){if(r["marker-label-group"]!==void 0)return r["marker-label-group"](le.value);const ve=r["marker-label"]||i4;return K.value.map(Be=>ve({marker:Be,...le.value}))}const xe=I(()=>[[nu,ye,void 0,{[M.value]:!0,prevent:!0,stop:!0,mouse:!0,mouseAllDir:!0}]]);function ye(ve){ve.isFinal===!0?(f.value!==void 0&&(t(ve.evt),ve.touch===!0&&e(!0),f.value=void 0,s("pan","end")),c.value=!1,h.value=!1):ve.isFirst===!0?(f.value=n(ve.evt),t(ve.evt),e(),c.value=!0,s("pan","start")):(t(ve.evt),e())}function Re(){h.value=!1}function be(ve){t(ve,n(ve)),e(),d.value=!0,c.value=!0,document.addEventListener("mouseup",Ae,!0)}function Ae(){d.value=!1,c.value=!1,e(!0),Re(),document.removeEventListener("mouseup",Ae,!0)}function Le(ve){t(ve,n(ve)),e(!0)}function ot(ve){bh.includes(ve.keyCode)&&e(!0)}function ut(ve){if(a.vertical===!0)return null;const Be=i.lang.rtl!==a.reverse?1-ve:ve;return{transform:`translateX(calc(${2*Be-1} * ${a.thumbSize} / 2 + ${50-100*Be}%))`}}function dt(ve){const Be=I(()=>d.value===!1&&(h.value===ve.focusValue||h.value==="both")?" q-slider--focus":""),je=I(()=>`q-slider__thumb q-slider__thumb${p.value} q-slider__thumb${p.value}-${m.value===!0?"rtl":"ltr"} absolute non-selectable`+Be.value+(ve.thumbColor.value!==void 0?` text-${ve.thumbColor.value}`:"")),Je=I(()=>({width:a.thumbSize,height:a.thumbSize,[C.value]:`${100*ve.ratio.value}%`,zIndex:h.value===ve.focusValue?2:void 0})),pt=I(()=>ve.labelColor.value!==void 0?` text-${ve.labelColor.value}`:""),Ot=I(()=>ut(ve.ratio.value)),Nt=I(()=>"q-slider__text"+(ve.labelTextColor.value!==void 0?` text-${ve.labelTextColor.value}`:""));return()=>{const yt=[oe("svg",{class:"q-slider__thumb-shape absolute-full",viewBox:"0 0 20 20","aria-hidden":"true"},[oe("path",{d:a.thumbPath})]),oe("div",{class:"q-slider__focus-ring fit"})];return(a.label===!0||a.labelAlways===!0)&&(yt.push(oe("div",{class:N.value+" absolute fit no-pointer-events"+pt.value},[oe("div",{class:H.value,style:{minWidth:a.thumbSize}},[oe("div",{class:J.value,style:Ot.value},[oe("span",{class:Nt.value},ve.label.value)])])])),a.name!==void 0&&a.disable!==!0&&u(yt,"push")),oe("div",{class:je.value,style:Je.value,...ve.getNodeData()},yt)}}function ft(ve,Be,je,Je){const pt=[];a.innerTrackColor!=="transparent"&&pt.push(oe("div",{key:"inner",class:ie.value,style:te.value})),a.selectionColor!=="transparent"&&pt.push(oe("div",{key:"selection",class:T.value,style:ve.value})),a.markers!==!1&&pt.push(oe("div",{key:"marker",class:V.value,style:me.value})),Je(pt);const Ot=[bu("div",{key:"trackC",class:q.value,tabindex:Be.value,...je.value},[oe("div",{class:Z.value,style:ue.value},pt)],"slide",_.value,()=>xe.value)];if(a.markerLabels!==!1){const Nt=a.switchMarkerLabelsSide===!0?"unshift":"push";Ot[Nt](oe("div",{key:"markerL",class:re.value},he()))}return Ot}return It(()=>{document.removeEventListener("mouseup",Ae,!0)}),{state:{active:c,focus:h,preventFocus:d,dragging:f,editable:_,classes:$,tabindex:z,attributes:F,roundValueFn:k,keyStep:b,trackLen:O,innerMin:g,innerMinRatio:S,innerMax:x,innerMaxRatio:E,positionProp:C,sizeProp:y,isReversed:m},methods:{onActivate:be,onMobileClick:Le,onBlur:Re,onKeyup:ot,getContent:ft,getThumbRenderFn:dt,convertRatioToModel:de,convertModelToRatio:ke,getDraggingRatio:Ie}}}const l4=()=>({}),du=Pt({name:"QSlider",props:{...Cg,modelValue:{required:!0,default:null,validator:e=>typeof e=="number"||e===null},labelValue:[String,Number]},emits:Rg,setup(e,{emit:t}){const{proxy:{$q:n}}=wt(),{state:o,methods:a}=Ag({updateValue:p,updatePosition:m,getDragging:v,formAttrs:Py(e)}),s=ae(null),r=ae(0),i=ae(0);function l(){i.value=e.modelValue===null?o.innerMin.value:Hn(e.modelValue,o.innerMin.value,o.innerMax.value)}Ce(()=>`${e.modelValue}|${o.innerMin.value}|${o.innerMax.value}`,l),l();const u=I(()=>a.convertModelToRatio(i.value)),c=I(()=>o.active.value===!0?r.value:u.value),d=I(()=>{const _={[o.positionProp.value]:`${100*o.innerMinRatio.value}%`,[o.sizeProp.value]:`${100*(c.value-o.innerMinRatio.value)}%`};return e.selectionImg!==void 0&&(_.backgroundImage=`url(${e.selectionImg}) !important`),_}),h=a.getThumbRenderFn({focusValue:!0,getNodeData:l4,ratio:c,label:I(()=>e.labelValue!==void 0?e.labelValue:i.value),thumbColor:I(()=>e.thumbColor||e.color),labelColor:I(()=>e.labelColor),labelTextColor:I(()=>e.labelTextColor)}),f=I(()=>o.editable.value!==!0?{}:n.platform.is.mobile===!0?{onClick:a.onMobileClick}:{onMousedown:a.onActivate,onFocus:g,onBlur:a.onBlur,onKeydown:x,onKeyup:a.onKeyup});function p(_){i.value!==e.modelValue&&t("update:modelValue",i.value),_===!0&&t("change",i.value)}function v(){return s.value.getBoundingClientRect()}function m(_,k=o.dragging.value){const b=a.getDraggingRatio(_,k);i.value=a.convertRatioToModel(b),r.value=e.snap!==!0||e.step===0?b:a.convertModelToRatio(i.value)}function g(){o.focus.value=!0}function x(_){if(bh.includes(_.keyCode)===!1)return;un(_);const k=([34,33].includes(_.keyCode)?10:1)*o.keyStep.value,b=([34,37,40].includes(_.keyCode)?-1:1)*(o.isReversed.value===!0?-1:1)*(e.vertical===!0?-1:1)*k;i.value=Hn(o.roundValueFn.value(i.value+b),o.innerMin.value,o.innerMax.value),p()}return()=>{const _=a.getContent(d,o.tabindex,f,k=>{k.push(h())});return oe("div",{ref:s,class:o.classes.value+(e.modelValue===null?" q-slider--no-value":""),...o.attributes.value,"aria-valuenow":e.modelValue},_)}}}),c4={class:"matrix-editor q-pa-sm bg-grey-9"},u4={key:1,class:"matrix-row row no-wrap items-center"},qf={__name:"VectorOrScalarEditor",props:{modelValue:{type:[Number,Array],required:!0},wgslType:{type:String,default:""},defaultValue:{type:[Number,Array],default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,o=t,a=I(()=>Array.isArray(n.modelValue)?n.modelValue:[n.modelValue]),s=I(()=>Array.isArray(n.modelValue)),r=I(()=>{const x=n.wgslType.trim();let _;return _=/^mat(\d+)x(\d+)<.*>$/.exec(x),_?{cols:parseInt(_[1],10),rows:parseInt(_[2],10)}:(_=/^matrix<[^,]+,\s*(\d+),\s*(\d+)>$/.exec(x),_?{cols:parseInt(_[1],10),rows:parseInt(_[2],10)}:null)}),i=I(()=>r.value&&s.value&&r.value.cols>1?r.value.cols:0),l=I(()=>{if(!i.value)return[];const x=[],_=a.value;for(let k=0;k<_.length;k+=i.value)x.push(_.slice(k,k+i.value));return x});function u(x,_,k){const b=x===0&&_===0,z=i.value?x===l.value.length-1&&_===k-1:x===0&&_===k-1;return{"rounded-left":b,"rounded-right":z}}function c(x,_){const k=parseFloat(_),b=isNaN(k)?0:k;s.value?o("update:modelValue",n.modelValue.map((z,O)=>O===x?b:z)):o("update:modelValue",b)}function d(x,_){c(x,_)}const h=x=>String(Math.round(Number(x)*1e3)/1e3),f=x=>a.value.length>1&&x<3?`axis-${"xyz"[x]}`:"";function p(x,_){if(_.button!==0||document.activeElement===_.target)return;const k=Number(a.value[x])||0,b=Math.max(Math.abs(k),1)*.005;let z=!1;_.preventDefault();const O=S=>{const E=S.clientX-_.clientX;if(!z&&Math.abs(E)<3)return;z=!0,document.body.style.cursor="ew-resize";const C=k+E*b*(S.shiftKey?.1:1);c(x,S.ctrlKey?Math.round(C):Math.round(C*1e3)/1e3)},D=()=>{window.removeEventListener("pointermove",O),window.removeEventListener("pointerup",D),document.body.style.cursor="",z||(_.target.focus(),_.target.select?.())};window.addEventListener("pointermove",O),window.addEventListener("pointerup",D)}function v(x,_){if(!_.ctrlKey)return;_.preventDefault();const k=_.deltaY<0?1:-1,b=_.shiftKey?.1:1,z=Number(a.value[x])||0;c(x,z+k*b)}const m=ae(null);function g(x){if(x.key!=="Backspace"||m.value===null||n.defaultValue===null||document.activeElement?.closest?.("input, textarea"))return;x.preventDefault();const _=Array.isArray(n.defaultValue)?n.defaultValue[m.value]:n.defaultValue;c(m.value,_)}return window.addEventListener("keydown",g),It(()=>window.removeEventListener("keydown",g)),(x,_)=>(G(),se("div",c4,[s.value&&i.value>1?(G(!0),se(Xe,{key:0},ht(l.value,(k,b)=>(G(),se("div",{class:"matrix-row row no-wrap items-center q-mb-xs",key:b},[(G(!0),se(Xe,null,ht(k,(z,O)=>(G(),Se(fr,{key:`r${b}c${O}`,dense:"",dark:"",outlined:"",class:Rt(["vector-cell",u(b,O,k.length)]),"input-class":"vose-text-input-centered","model-value":h(z),"onUpdate:modelValue":D=>d(b*i.value+O,D),onWheel:D=>v(b*i.value+O,D),onPointerdown:D=>p(b*i.value+O,D),onPointerenter:D=>m.value=b*i.value+O,onPointerleave:_[0]||(_[0]=D=>m.value=null)},null,8,["model-value","onUpdate:modelValue","onWheel","onPointerdown","onPointerenter","class"]))),128))]))),128)):(G(),se("div",u4,[(G(!0),se(Xe,null,ht(a.value,(k,b)=>(G(),Se(fr,{key:b,dense:"",dark:"",outlined:"",class:Rt(["vector-cell",[u(0,b,a.value.length),f(b)]]),"input-class":"vose-text-input-centered","model-value":h(k),"onUpdate:modelValue":z=>d(b,z),onWheel:z=>v(b,z),onPointerdown:z=>p(b,z),onPointerenter:z=>m.value=b,onPointerleave:_[1]||(_[1]=z=>m.value=null)},null,8,["model-value","onUpdate:modelValue","onWheel","onPointerdown","onPointerenter","class"]))),128))]))]))}},Hs=180/Math.PI,d4={r:"Radius",R:"Ring radius",h:"Height",b:"Half size",k:"Blend",s:"Scale",t:"Offset",a:"Angle",e:"Thickness",n:"Normal",c:"Spacing",d:"Thickness",sincos:"Angle",r1:"Bottom radius",r2:"Top radius",ra:"Bottom radius",rb:"Top radius",le:"Length",re:"Edge radius",lim:"Count",thickness:"Thickness",z:"Depth",o:"Offset",A:"Point A",B:"Point B",C:"Point C",transform:"Transform"},f4={sdEllipsoid:{r:"Radii"},sdTorus:{r:"Tube radius"},sdCappedTorus:{r:"Tube radius"},sdLink:{r:"Tube radius"},sdCapsule:{a:"Start",b:"End"},sdCylinder:{a:"Start",b:"End"},sdCappedCone:{a:"Start",b:"End"},sdRoundCone:{a:"Start",b:"End",r1:"Start radius",r2:"End radius"},sdHexPrism:{h:"Size"},sdTriPrism:{h:"Size"},sdInfiniteCylinder:{c:"Centre and radius"},sdBoxFrame:{e:"Frame thickness"},opRotateE:{e:"Axis"},opElongate:{h:"Stretch"},opElongateCorrect:{h:"Stretch"},udTriangle:{a:"Point A",b:"Point B",c:"Point C"}},h4=new Set(["opRotateX","opRotateY","opRotateZ","opRotateE","opTwist"]),Pf={show:e=>e,store:e=>e};function p4(e,t,n=""){const o=f4[e]?.[t]??d4[t]??t;return n.startsWith("mat4")?{label:o,kind:"transform",show:g4,store:v4}:t==="sincos"?{label:o,kind:"angle",show:([a,s])=>Math.round(Math.atan2(a,s)*Hs*100)/100,store:a=>[Math.sin(a/Hs),Math.cos(a/Hs)]}:t==="a"&&h4.has(e)?{label:o,kind:"angle",show:a=>Math.round(a*Hs*100)/100,store:a=>a/Hs}:t==="k"?{label:o,kind:"blend",...Pf}:t==="lim"?{label:o,kind:"count",...Pf}:{label:o,kind:n.startsWith("vec")?"vector":"number",...Pf}}function m4([e,t,n]){const[o,a,s,r,i,l]=[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)],u=[s*i+r*a*l,-s*l+r*a*i,r*o,o*l,o*i,-a,-r*i+s*a*l,r*l+s*a*i,s*o];return[u[0],u[3],u[6],0,u[1],u[4],u[7],0,u[2],u[5],u[8],0,0,0,0,1]}function v4({position:e,rotation:t,scale:n}){const a=m4(t.map(s=>s/Hs)).map((s,r)=>r<12&&r%4<3?s*n[Math.floor(r/4)]:s);return a[12]=e[0],a[13]=e[1],a[14]=e[2],Og(a)}function g4(e){const t=Og(e),n=[0,1,2].map(l=>Math.hypot(t[4*l],t[4*l+1],t[4*l+2])),o=[0,1,2].map(l=>[0,1,2].map(u=>t[4*l+u]/(n[l]||1))),a=Math.asin(Math.max(-1,Math.min(1,-o[2][1]))),s=Math.atan2(o[2][0],o[2][2]),r=Math.atan2(o[0][1],o[1][1]),i=l=>Math.round(l*1e3)/1e3;return{position:[t[12],t[13],t[14]].map(i),rotation:[a,s,r].map(l=>i(l*Hs)),scale:n.map(i)}}function Og(e){const t=new Array(16);t[0]=e[5]*e[10]*e[15]-e[5]*e[11]*e[14]-e[9]*e[6]*e[15]+e[9]*e[7]*e[14]+e[13]*e[6]*e[11]-e[13]*e[7]*e[10],t[4]=-e[4]*e[10]*e[15]+e[4]*e[11]*e[14]+e[8]*e[6]*e[15]-e[8]*e[7]*e[14]-e[12]*e[6]*e[11]+e[12]*e[7]*e[10],t[8]=e[4]*e[9]*e[15]-e[4]*e[11]*e[13]-e[8]*e[5]*e[15]+e[8]*e[7]*e[13]+e[12]*e[5]*e[11]-e[12]*e[7]*e[9],t[12]=-e[4]*e[9]*e[14]+e[4]*e[10]*e[13]+e[8]*e[5]*e[14]-e[8]*e[6]*e[13]-e[12]*e[5]*e[10]+e[12]*e[6]*e[9],t[1]=-e[1]*e[10]*e[15]+e[1]*e[11]*e[14]+e[9]*e[2]*e[15]-e[9]*e[3]*e[14]-e[13]*e[2]*e[11]+e[13]*e[3]*e[10],t[5]=e[0]*e[10]*e[15]-e[0]*e[11]*e[14]-e[8]*e[2]*e[15]+e[8]*e[3]*e[14]+e[12]*e[2]*e[11]-e[12]*e[3]*e[10],t[9]=-e[0]*e[9]*e[15]+e[0]*e[11]*e[13]+e[8]*e[1]*e[15]-e[8]*e[3]*e[13]-e[12]*e[1]*e[11]+e[12]*e[3]*e[9],t[13]=e[0]*e[9]*e[14]-e[0]*e[10]*e[13]-e[8]*e[1]*e[14]+e[8]*e[2]*e[13]+e[12]*e[1]*e[10]-e[12]*e[2]*e[9],t[2]=e[1]*e[6]*e[15]-e[1]*e[7]*e[14]-e[5]*e[2]*e[15]+e[5]*e[3]*e[14]+e[13]*e[2]*e[7]-e[13]*e[3]*e[6],t[6]=-e[0]*e[6]*e[15]+e[0]*e[7]*e[14]+e[4]*e[2]*e[15]-e[4]*e[3]*e[14]-e[12]*e[2]*e[7]+e[12]*e[3]*e[6],t[10]=e[0]*e[5]*e[15]-e[0]*e[7]*e[13]-e[4]*e[1]*e[15]+e[4]*e[3]*e[13]+e[12]*e[1]*e[7]-e[12]*e[3]*e[5],t[14]=-e[0]*e[5]*e[14]+e[0]*e[6]*e[13]+e[4]*e[1]*e[14]-e[4]*e[2]*e[13]-e[12]*e[1]*e[6]+e[12]*e[2]*e[5],t[3]=-e[1]*e[6]*e[11]+e[1]*e[7]*e[10]+e[5]*e[2]*e[11]-e[5]*e[3]*e[10]-e[9]*e[2]*e[7]+e[9]*e[3]*e[6],t[7]=e[0]*e[6]*e[11]-e[0]*e[7]*e[10]-e[4]*e[2]*e[11]+e[4]*e[3]*e[10]+e[8]*e[2]*e[7]-e[8]*e[3]*e[6],t[11]=-e[0]*e[5]*e[11]+e[0]*e[7]*e[9]+e[4]*e[1]*e[11]-e[4]*e[3]*e[9]-e[8]*e[1]*e[7]+e[8]*e[3]*e[5],t[15]=e[0]*e[5]*e[10]-e[0]*e[6]*e[9]-e[4]*e[1]*e[10]+e[4]*e[2]*e[9]+e[8]*e[1]*e[6]-e[8]*e[2]*e[5];const n=e[0]*t[0]+e[1]*t[4]+e[2]*t[8]+e[3]*t[12];return t.map(o=>o/n)}const y4={class:"property-field q-mb-sm"},b4={class:"text-caption text-grey-4"},x4={key:0},_4={class:"text-caption text-grey-5 part-label"},w4={key:1,class:"row items-center no-wrap q-gutter-sm"},S4={__name:"PropertyField",props:{modelValue:{type:[Number,Array,String],required:!0},op:String,name:String,type:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,o=t,a=I(()=>p4(n.op,n.name,n.type)),s=Bt("sdf_scene"),r=I(()=>{try{return s.value?._makeConfigFromLib(n.op).args?.[n.name]??null}catch{return null}}),i={Position:"position",Rotation:"rotation",Scale:"scale"},l=I(()=>{const c=a.value.show(n.modelValue);return Object.fromEntries(Object.entries(i).map(([d,h])=>[d,c[h]]))}),u=(c,d)=>o("update:modelValue",a.value.store({...a.value.show(n.modelValue),[i[c]]:d}));return(c,d)=>(G(),se("div",y4,[L("div",b4,[ee(we(a.value.label),1),a.value.kind==="angle"?(G(),se("span",x4," (°)")):Ne("",!0)]),a.value.kind==="transform"?(G(),se(Xe,{key:0},ht(i,(h,f)=>L("div",{key:f,class:"row items-center no-wrap"},[L("div",_4,we(f),1),w(qf,{"model-value":l.value[f],"onUpdate:modelValue":p=>u(f,p)},null,8,["model-value","onUpdate:modelValue"])])),64)):a.value.kind==="blend"?(G(),se("div",w4,[w(du,{dark:"",dense:"","model-value":e.modelValue,min:0,max:2,step:.01,class:"col","onUpdate:modelValue":d[0]||(d[0]=h=>o("update:modelValue",h))},null,8,["model-value"]),w(qf,{"model-value":e.modelValue,"default-value":r.value,"onUpdate:modelValue":d[1]||(d[1]=h=>o("update:modelValue",h))},null,8,["model-value","default-value"])])):typeof e.modelValue=="string"?(G(),Se(fr,{key:2,dense:"",dark:"",outlined:"","model-value":e.modelValue,debounce:"400","onUpdate:modelValue":d[2]||(d[2]=h=>o("update:modelValue",h))},null,8,["model-value"])):(G(),Se(qf,{key:3,"model-value":a.value.show(e.modelValue),"default-value":r.value===null?null:a.value.show(r.value),"onUpdate:modelValue":d[3]||(d[3]=h=>o("update:modelValue",a.value.store(a.value.kind==="count"?h.map?.(Math.round)??Math.round(h):h)))},null,8,["model-value","default-value"]))]))}},k4=$t(S4,[["__scopeId","data-v-18c827a8"]]),z4={name:"CheatSheetOverlay",props:{modelValue:{type:Boolean,default:!1}},emits:["update:modelValue"],computed:{isOpen:{get(){return this.modelValue},set(e){this.$emit("update:modelValue",e)}}}};function T4(e,t,n,o,a,s){return G(),Se(Ro,{modelValue:s.isOpen,"onUpdate:modelValue":t[1]||(t[1]=r=>s.isOpen=r),persistent:"",dark:""},{default:P(()=>[w(Co,{class:"bg-dark text-white",style:{"min-width":"400px","max-width":"800px"}},{default:P(()=>[w(cn,{class:"text-h6"},{default:P(()=>t[2]||(t[2]=[ee("Controls Cheat Sheet")])),_:1}),w(Ga,{dark:""}),w(cn,null,{default:P(()=>t[3]||(t[3]=[L("div",null,[L("strong",null,"General")],-1),L("ul",null,[L("li",null,"Click: Select (on empty space: deselect)"),L("li",null,[L("kbd",null,"Esc"),ee(": Cancel transform")]),L("li",null,[L("kbd",null,"Shift+D"),ee(": Duplicate selection")]),L("li",null,[L("kbd",null,"Delete"),ee(": Delete selection")]),L("li",null,[L("kbd",null,"Ctrl+Z"),ee(" / "),L("kbd",null,"Ctrl+Shift+Z"),ee(" or "),L("kbd",null,"Ctrl+Y"),ee(": Undo / Redo")]),L("li",null,[L("kbd",null,"Ctrl+S"),ee(": Save ("),L("kbd",null,"Ctrl+Shift+S"),ee(": Save as)")]),L("li",null,[L("kbd",null,"Ctrl+Alt+I"),ee(": Toggle inspector")])],-1),L("div",null,[L("strong",null,"Transforms")],-1),L("ul",null,[L("li",null,[L("kbd",null,"G"),ee(": Grab (Translate)")]),L("li",null,[L("kbd",null,"R"),ee(": Rotate")]),L("li",null,[L("kbd",null,"S"),ee(": Scale")]),L("li",null,"Then:"),L("ul",null,[L("li",null,[L("kbd",null,"X"),ee("/"),L("kbd",null,"Y"),ee("/"),L("kbd",null,"Z"),ee(": Axis constrain")]),L("li",null,[ee("Type "),L("kbd",null,"0–9"),ee("/"),L("kbd",null,"."),ee(": Numeric input")]),L("li",null,[L("kbd",null,"Backspace"),ee(": Remove digit")])])],-1),L("div",null,[L("strong",null,"Viewport Navigation")],-1),L("ul",null,[L("li",null,[L("kbd",null,"1"),ee(": Front ("),L("kbd",null,"Ctrl+1"),ee(": Back)")]),L("li",null,[L("kbd",null,"3"),ee(": Left ("),L("kbd",null,"Ctrl+3"),ee(": Right)")]),L("li",null,[L("kbd",null,"7"),ee(": Top ("),L("kbd",null,"Ctrl+7"),ee(": Bottom)")]),L("li",null,[L("kbd",null,"5"),ee(": Toggle orthographic")]),L("li",null,[L("kbd",null,"0"),ee(": Camera view ("),L("kbd",null,"Ctrl+Alt+0"),ee(": Reset)")]),L("li",null,[L("kbd",null,"2/4/6/8"),ee(": Rotate/Pan view")]),L("li",null,[L("kbd",null,"."),ee(": Zoom to selection")]),L("li",null,[L("kbd",null,"Home"),ee(": Frame all")]),L("li",null,[L("kbd",null,"/"),ee(": Local view (the selection alone)")]),L("li",null,[L("kbd",null,"Z"),ee(": Shading pie (hold and release on one, or tap and click)")]),L("li",null,[L("kbd",null,"Shift+Z"),ee(": Wireframe and back")]),L("li",null,[L("kbd",null,"Alt+Z"),ee(": Toggle X-ray")]),L("li",null,"Scroll wheel: Zoom")],-1),L("div",null,[L("strong",null,"Property fields")],-1),L("ul",null,[L("li",null,[ee("Drag sideways: Change ("),L("kbd",null,"Shift"),ee(": finer, "),L("kbd",null,"Ctrl"),ee(": whole steps)")]),L("li",null,[L("kbd",null,"Ctrl"),ee("+wheel: Step the value ("),L("kbd",null,"Shift"),ee(": finer)")]),L("li",null,[L("kbd",null,"Backspace"),ee(" over a field: Reset to default")]),L("li",null,"Click: Type a value")],-1)])),_:1}),w(va,{align:"right"},{default:P(()=>[w(We,{flat:"",dark:"",label:"Close",onClick:t[0]||(t[0]=r=>e.$emit("update:modelValue",!1))})]),_:1})]),_:1})]),_:1},8,["modelValue"])}const M4=$t(z4,[["render",T4],["__scopeId","data-v-6b689944"]]),C4=Pt({name:"QField",inheritAttrs:!1,props:{...xu,tag:{type:String,default:"label"}},emits:W0,setup(){return K0(H0({tagProp:!0}))}}),R4={xs:8,sm:10,md:14,lg:20,xl:24},A4=Pt({name:"QChip",props:{...oo,...O0,dense:Boolean,icon:String,iconRight:String,iconRemove:String,iconSelected:String,label:[String,Number],color:String,textColor:String,modelValue:{type:Boolean,default:!0},selected:{type:Boolean,default:null},square:Boolean,outline:Boolean,clickable:Boolean,removable:Boolean,removeAriaLabel:String,tabindex:[String,Number],disable:Boolean,ripple:{type:[Boolean,Object],default:!0}},emits:["update:modelValue","update:selected","remove","click"],setup(e,{slots:t,emit:n}){const{proxy:{$q:o}}=wt(),a=ao(e,o),s=E0(e,R4),r=I(()=>e.selected===!0||e.icon!==void 0),i=I(()=>e.selected===!0?e.iconSelected||o.iconSet.chip.selected:e.icon),l=I(()=>e.iconRemove||o.iconSet.chip.remove),u=I(()=>e.disable===!1&&(e.clickable===!0||e.selected!==null)),c=I(()=>{const m=e.outline===!0&&e.color||e.textColor;return"q-chip row inline no-wrap items-center"+(e.outline===!1&&e.color!==void 0?` bg-${e.color}`:"")+(m?` text-${m} q-chip--colored`:"")+(e.disable===!0?" disabled":"")+(e.dense===!0?" q-chip--dense":"")+(e.outline===!0?" q-chip--outline":"")+(e.selected===!0?" q-chip--selected":"")+(u.value===!0?" q-chip--clickable cursor-pointer non-selectable q-hoverable":"")+(e.square===!0?" q-chip--square":"")+(a.value===!0?" q-chip--dark q-dark":"")}),d=I(()=>{const m=e.disable===!0?{tabindex:-1,"aria-disabled":"true"}:{tabindex:e.tabindex||0},g={...m,role:"button","aria-hidden":"false","aria-label":e.removeAriaLabel||o.lang.label.remove};return{chip:m,remove:g}});function h(m){m.keyCode===13&&f(m)}function f(m){e.disable||(n("update:selected",!e.selected),n("click",m))}function p(m){(m.keyCode===void 0||m.keyCode===13)&&(un(m),e.disable===!1&&(n("update:modelValue",!1),n("remove")))}function v(){const m=[];u.value===!0&&m.push(oe("div",{class:"q-focus-helper"})),r.value===!0&&m.push(oe(Bn,{class:"q-chip__icon q-chip__icon--left",name:i.value}));const g=e.label!==void 0?[oe("div",{class:"ellipsis"},[e.label])]:void 0;return m.push(oe("div",{class:"q-chip__content col row no-wrap items-center q-anchor--skip"},s2(t.default,g))),e.iconRight&&m.push(oe(Bn,{class:"q-chip__icon q-chip__icon--right",name:e.iconRight})),e.removable===!0&&m.push(oe(Bn,{class:"q-chip__icon q-chip__icon--remove cursor-pointer",name:l.value,...d.value.remove,onClick:p,onKeyup:p})),m}return()=>{if(e.modelValue===!1)return;const m={class:c.value,style:s.value};return u.value===!0&&Object.assign(m,d.value.chip,{onClick:f,onKeyup:h}),bu("div",m,v(),"ripple",e.ripple!==!1&&e.disable!==!0,()=>[[Wm,e.ripple]])}}}),Ho=1e3,O4=["start","center","end","start-force","center-force","end-force"],Eg=Array.prototype.filter,E4=window.getComputedStyle(document.body).overflowAnchor===void 0?A0:function(e,t){e!==null&&(e._qOverflowAnimationFrame!==void 0&&cancelAnimationFrame(e._qOverflowAnimationFrame),e._qOverflowAnimationFrame=requestAnimationFrame(()=>{if(e===null)return;e._qOverflowAnimationFrame=void 0;const n=e.children||[];Eg.call(n,a=>a.dataset&&a.dataset.qVsAnchor!==void 0).forEach(a=>{delete a.dataset.qVsAnchor});const o=n[t];o?.dataset&&(o.dataset.qVsAnchor="")}))};function ci(e,t){return e+t}function $f(e,t,n,o,a,s,r,i){const l=e===window?document.scrollingElement||document.documentElement:e,u=a===!0?"offsetWidth":"offsetHeight",c={scrollStart:0,scrollViewSize:-r-i,scrollMaxSize:0,offsetStart:-r,offsetEnd:-i};if(a===!0?(e===window?(c.scrollStart=window.pageXOffset||window.scrollX||document.body.scrollLeft||0,c.scrollViewSize+=document.documentElement.clientWidth):(c.scrollStart=l.scrollLeft,c.scrollViewSize+=l.clientWidth),c.scrollMaxSize=l.scrollWidth,s===!0&&(c.scrollStart=(ql===!0?c.scrollMaxSize-c.scrollViewSize:0)-c.scrollStart)):(e===window?(c.scrollStart=window.pageYOffset||window.scrollY||document.body.scrollTop||0,c.scrollViewSize+=document.documentElement.clientHeight):(c.scrollStart=l.scrollTop,c.scrollViewSize+=l.clientHeight),c.scrollMaxSize=l.scrollHeight),n!==null)for(let d=n.previousElementSibling;d!==null;d=d.previousElementSibling)d.classList.contains("q-virtual-scroll--skip")===!1&&(c.offsetStart+=d[u]);if(o!==null)for(let d=o.nextElementSibling;d!==null;d=d.nextElementSibling)d.classList.contains("q-virtual-scroll--skip")===!1&&(c.offsetEnd+=d[u]);if(t!==e){const d=l.getBoundingClientRect(),h=t.getBoundingClientRect();a===!0?(c.offsetStart+=h.left-d.left,c.offsetEnd-=h.width):(c.offsetStart+=h.top-d.top,c.offsetEnd-=h.height),e!==window&&(c.offsetStart+=c.scrollStart),c.offsetEnd+=c.scrollMaxSize-c.offsetStart}return c}function om(e,t,n,o){t==="end"&&(t=(e===window?document.body:e)[n===!0?"scrollWidth":"scrollHeight"]),e===window?n===!0?(o===!0&&(t=(ql===!0?document.body.scrollWidth-document.documentElement.clientWidth:0)-t),window.scrollTo(t,window.pageYOffset||window.scrollY||document.body.scrollTop||0)):window.scrollTo(window.pageXOffset||window.scrollX||document.body.scrollLeft||0,t):n===!0?(o===!0&&(t=(ql===!0?e.scrollWidth-e.offsetWidth:0)-t),e.scrollLeft=t):e.scrollTop=t}function pl(e,t,n,o){if(n>=o)return 0;const a=t.length,s=Math.floor(n/Ho),r=Math.floor((o-1)/Ho)+1;let i=e.slice(s,r).reduce(ci,0);return n%Ho!==0&&(i-=t.slice(s*Ho,n).reduce(ci,0)),o%Ho!==0&&o!==a&&(i-=t.slice(o,r*Ho).reduce(ci,0)),i}const q4={virtualScrollSliceSize:{type:[Number,String],default:10},virtualScrollSliceRatioBefore:{type:[Number,String],default:1},virtualScrollSliceRatioAfter:{type:[Number,String],default:1},virtualScrollItemSize:{type:[Number,String],default:24},virtualScrollStickySizeStart:{type:[Number,String],default:0},virtualScrollStickySizeEnd:{type:[Number,String],default:0},tableColspan:[Number,String]},am={virtualScrollHorizontal:Boolean,onVirtualScroll:Function,...q4};function P4({virtualScrollLength:e,getVirtualScrollTarget:t,getVirtualScrollEl:n,virtualScrollItemSizeComputed:o}){const a=wt(),{props:s,emit:r,proxy:i}=a,{$q:l}=i;let u,c,d,h=[],f;const p=ae(0),v=ae(0),m=ae({}),g=ae(null),x=ae(null),_=ae(null),k=ae({from:0,to:0}),b=I(()=>s.tableColspan!==void 0?s.tableColspan:100);o===void 0&&(o=I(()=>s.virtualScrollItemSize));const z=I(()=>o.value+";"+s.virtualScrollHorizontal),O=I(()=>z.value+";"+s.virtualScrollSliceRatioBefore+";"+s.virtualScrollSliceRatioAfter);Ce(O,()=>{$()}),Ce(z,D);function D(){F(c,!0)}function S(q){F(q===void 0?c:q)}function E(q,N){const H=t();if(H==null||H.nodeType===8)return;const J=$f(H,n(),g.value,x.value,s.virtualScrollHorizontal,l.lang.rtl,s.virtualScrollStickySizeStart,s.virtualScrollStickySizeEnd);d!==J.scrollViewSize&&$(J.scrollViewSize),y(H,J,Math.min(e.value-1,Math.max(0,parseInt(q,10)||0)),0,O4.indexOf(N)!==-1?N:c!==-1&&q>c?"end":"start")}function C(){const q=t();if(q==null||q.nodeType===8)return;const N=$f(q,n(),g.value,x.value,s.virtualScrollHorizontal,l.lang.rtl,s.virtualScrollStickySizeStart,s.virtualScrollStickySizeEnd),H=e.value-1,J=N.scrollMaxSize-N.offsetStart-N.offsetEnd-v.value;if(u===N.scrollStart)return;if(N.scrollMaxSize<=0){y(q,N,0,0);return}d!==N.scrollViewSize&&$(N.scrollViewSize),A(k.value.from);const re=Math.floor(N.scrollMaxSize-Math.max(N.scrollViewSize,N.offsetEnd)-Math.min(f[H],N.scrollViewSize/2));if(re>0&&Math.ceil(N.scrollStart)>=re){y(q,N,H,N.scrollMaxSize-N.offsetEnd-h.reduce(ci,0));return}let Z=0,ue=N.scrollStart-N.offsetStart,ie=ue;if(ue<=J&&ue+N.scrollViewSize>=p.value)ue-=p.value,Z=k.value.from,ie=ue;else for(let te=0;ue>=h[te]&&Z<H;te++)ue-=h[te],Z+=Ho;for(;ue>0&&Z<H;)ue-=f[Z],ue>-N.scrollViewSize?(Z++,ie=ue):ie=f[Z]+ue;y(q,N,Z,ie)}function y(q,N,H,J,re){const Z=typeof re=="string"&&re.indexOf("-force")!==-1,ue=Z===!0?re.replace("-force",""):re,ie=ue!==void 0?ue:"start";let te=Math.max(0,H-m.value[ie]),de=te+m.value.total;de>e.value&&(de=e.value,te=Math.max(0,de-m.value.total)),u=N.scrollStart;const ke=te!==k.value.from||de!==k.value.to;if(ke===!1&&ue===void 0){B(H);return}const{activeElement:Ie}=document,$e=_.value;ke===!0&&$e!==null&&$e!==Ie&&$e.contains(Ie)===!0&&($e.addEventListener("focusout",M),setTimeout(()=>{$e?.removeEventListener("focusout",M)})),E4($e,H-te);const De=ue!==void 0?f.slice(te,H).reduce(ci,0):0;if(ke===!0){const Oe=de>=k.value.from&&te<=k.value.to?k.value.to:de;k.value={from:te,to:Oe},p.value=pl(h,f,0,te),v.value=pl(h,f,de,e.value),requestAnimationFrame(()=>{k.value.to!==de&&u===N.scrollStart&&(k.value={from:k.value.from,to:de},v.value=pl(h,f,de,e.value))})}requestAnimationFrame(()=>{if(u!==N.scrollStart)return;ke===!0&&A(te);const Oe=f.slice(te,H).reduce(ci,0),K=Oe+N.offsetStart+p.value,le=K+f[H];let me=K+J;if(ue!==void 0){const _e=Oe-De,He=N.scrollStart+_e;me=Z!==!0&&He<K&&le<He+N.scrollViewSize?He:ue==="end"?le-N.scrollViewSize:K-(ue==="start"?0:Math.round((N.scrollViewSize-f[H])/2))}u=me,om(q,me,s.virtualScrollHorizontal,l.lang.rtl),B(H)})}function A(q){const N=_.value;if(N){const H=Eg.call(N.children,te=>te.classList&&te.classList.contains("q-virtual-scroll--skip")===!1),J=H.length,re=s.virtualScrollHorizontal===!0?te=>te.getBoundingClientRect().width:te=>te.offsetHeight;let Z=q,ue,ie;for(let te=0;te<J;){for(ue=re(H[te]),te++;te<J&&H[te].classList.contains("q-virtual-scroll--with-prev")===!0;)ue+=re(H[te]),te++;ie=ue-f[Z],ie!==0&&(f[Z]+=ie,h[Math.floor(Z/Ho)]+=ie),Z++}}}function M(){_.value?.focus()}function F(q,N){const H=1*o.value;(N===!0||Array.isArray(f)===!1)&&(f=[]);const J=f.length;f.length=e.value;for(let Z=e.value-1;Z>=J;Z--)f[Z]=H;const re=Math.floor((e.value-1)/Ho);h=[];for(let Z=0;Z<=re;Z++){let ue=0;const ie=Math.min((Z+1)*Ho,e.value);for(let te=Z*Ho;te<ie;te++)ue+=f[te];h.push(ue)}c=-1,u=void 0,p.value=pl(h,f,0,k.value.from),v.value=pl(h,f,k.value.to,e.value),q>=0?(A(k.value.from),Kt(()=>{E(q)})):T()}function $(q){if(q===void 0&&typeof window<"u"){const ue=t();ue!=null&&ue.nodeType!==8&&(q=$f(ue,n(),g.value,x.value,s.virtualScrollHorizontal,l.lang.rtl,s.virtualScrollStickySizeStart,s.virtualScrollStickySizeEnd).scrollViewSize)}d=q;const N=parseFloat(s.virtualScrollSliceRatioBefore)||0,H=parseFloat(s.virtualScrollSliceRatioAfter)||0,J=1+N+H,re=q===void 0||q<=0?1:Math.ceil(q/o.value),Z=Math.max(1,re,Math.ceil((s.virtualScrollSliceSize>0?s.virtualScrollSliceSize:10)/J));m.value={total:Math.ceil(Z*J),start:Math.ceil(Z*N),center:Math.ceil(Z*(.5+N)),end:Math.ceil(Z*(1+N)),view:re}}function W(q,N){const H=s.virtualScrollHorizontal===!0?"width":"height",J={["--q-virtual-scroll-item-"+H]:o.value+"px"};return[q==="tbody"?oe(q,{class:"q-virtual-scroll__padding",key:"before",ref:g},[oe("tr",[oe("td",{style:{[H]:`${p.value}px`,...J},colspan:b.value})])]):oe(q,{class:"q-virtual-scroll__padding",key:"before",ref:g,style:{[H]:`${p.value}px`,...J}}),oe(q,{class:"q-virtual-scroll__content",key:"content",ref:_,tabindex:-1},N.flat()),q==="tbody"?oe(q,{class:"q-virtual-scroll__padding",key:"after",ref:x},[oe("tr",[oe("td",{style:{[H]:`${v.value}px`,...J},colspan:b.value})])]):oe(q,{class:"q-virtual-scroll__padding",key:"after",ref:x,style:{[H]:`${v.value}px`,...J}})]}function B(q){c!==q&&(s.onVirtualScroll!==void 0&&r("virtualScroll",{index:q,from:k.value.from,to:k.value.to-1,direction:q<c?"decrease":"increase",ref:i}),c=q)}$();const T=C0(C,l.platform.is.ios===!0?120:35);r2(()=>{$()});let V=!1;return pr(()=>{V=!0}),Ll(()=>{if(V!==!0)return;const q=t();u!==void 0&&q!==void 0&&q!==null&&q.nodeType!==8?om(q,u,s.virtualScrollHorizontal,l.lang.rtl):E(c)}),It(()=>{T.cancel()}),Object.assign(i,{scrollTo:E,reset:D,refresh:S}),{virtualScrollSliceRange:k,virtualScrollSliceSizeComputed:m,setVirtualScrollSize:$,onVirtualScrollEvt:T,localResetVirtualScroll:F,padVirtualScroll:W,scrollTo:E,reset:D,refresh:S}}const sm=e=>["add","add-unique","toggle"].includes(e),$4=".*+?^${}()|[]\\",I4=Object.keys(xu);function If(e,t){if(typeof e=="function")return e;const n=e!==void 0?e:t;return o=>o!==null&&typeof o=="object"&&n in o?o[n]:o}const D4=Pt({name:"QSelect",inheritAttrs:!1,props:{...am,...mi,...xu,modelValue:{required:!0},multiple:Boolean,displayValue:[String,Number],displayValueHtml:Boolean,dropdownIcon:String,options:{type:Array,default:()=>[]},optionValue:[Function,String],optionLabel:[Function,String],optionDisable:[Function,String],hideSelected:Boolean,hideDropdownIcon:Boolean,fillInput:Boolean,maxValues:[Number,String],optionsDense:Boolean,optionsDark:{type:Boolean,default:null},optionsSelectedClass:String,optionsHtml:Boolean,optionsCover:Boolean,menuShrink:Boolean,menuAnchor:String,menuSelf:String,menuOffset:Array,popupContentClass:String,popupContentStyle:[String,Array,Object],popupNoRouteDismiss:Boolean,useInput:Boolean,useChips:Boolean,newValueMode:{type:String,validator:sm},mapOptions:Boolean,emitValue:Boolean,disableTabSelection:Boolean,inputDebounce:{type:[Number,String],default:500},inputClass:[Array,String,Object],inputStyle:[Array,String,Object],tabindex:{type:[String,Number],default:0},autocomplete:String,transitionShow:{},transitionHide:{},transitionDuration:{},behavior:{type:String,validator:e=>["default","menu","dialog"].includes(e),default:"default"},virtualScrollItemSize:am.virtualScrollItemSize.type,onNewValue:Function,onFilter:Function},emits:[...W0,"add","remove","inputValue","keyup","keypress","keydown","popupShow","popupHide","filterAbort"],setup(e,{slots:t,emit:n}){const{proxy:o}=wt(),{$q:a}=o,s=ae(!1),r=ae(!1),i=ae(-1),l=ae(""),u=ae(!1),c=ae(!1);let d=null,h=null,f,p,v,m=null,g,x,_,k;const b=ae(null),z=ae(null),O=ae(null),D=ae(null),S=ae(null),E=mv(e),C=vv(Fe),y=I(()=>Array.isArray(e.options)?e.options.length:0),A=I(()=>e.virtualScrollItemSize===void 0?e.optionsDense===!0?24:48:e.virtualScrollItemSize),{virtualScrollSliceRange:M,virtualScrollSliceSizeComputed:F,localResetVirtualScroll:$,padVirtualScroll:W,onVirtualScrollEvt:B,scrollTo:T,setVirtualScrollSize:V}=P4({virtualScrollLength:y,getVirtualScrollTarget:X,getVirtualScrollEl:yt,virtualScrollItemSizeComputed:A}),q=H0(),N=I(()=>{const j=e.mapOptions===!0&&e.multiple!==!0,Ee=e.modelValue!==void 0&&(e.modelValue!==null||j===!0)?e.multiple===!0&&Array.isArray(e.modelValue)?e.modelValue:[e.modelValue]:[];if(e.mapOptions===!0&&Array.isArray(e.options)===!0){const qe=e.mapOptions===!0&&f!==void 0?f:[],rt=Ee.map(Ct=>ve(Ct,qe));return e.modelValue===null&&j===!0?rt.filter(Ct=>Ct!==null):rt}return Ee}),H=I(()=>{const j={};return I4.forEach(Ee=>{const qe=e[Ee];qe!==void 0&&(j[Ee]=qe)}),j}),J=I(()=>e.optionsDark===null?q.isDark.value:e.optionsDark),re=I(()=>Pl(N.value)),Z=I(()=>{let j="q-field__input q-placeholder col";return e.hideSelected===!0||N.value.length===0?[j,e.inputClass]:(j+=" q-field__input--padding",e.inputClass===void 0?j:[j,e.inputClass])}),ue=I(()=>(e.virtualScrollHorizontal===!0?"q-virtual-scroll--horizontal":"")+(e.popupContentClass?" "+e.popupContentClass:"")),ie=I(()=>y.value===0),te=I(()=>N.value.map(j=>he.value(j)).join(", ")),de=I(()=>e.displayValue!==void 0?e.displayValue:te.value),ke=I(()=>e.optionsHtml===!0?()=>!0:j=>j?.html===!0),Ie=I(()=>e.displayValueHtml===!0||e.displayValue===void 0&&(e.optionsHtml===!0||N.value.some(ke.value))),$e=I(()=>q.focused.value===!0?e.tabindex:-1),De=I(()=>{const j={tabindex:e.tabindex,role:"combobox","aria-label":e.label,"aria-readonly":e.readonly===!0?"true":"false","aria-autocomplete":e.useInput===!0?"list":"none","aria-expanded":s.value===!0?"true":"false","aria-controls":`${q.targetUid.value}_lb`};return i.value>=0&&(j["aria-activedescendant"]=`${q.targetUid.value}_${i.value}`),j}),Oe=I(()=>({id:`${q.targetUid.value}_lb`,role:"listbox","aria-multiselectable":e.multiple===!0?"true":"false"})),K=I(()=>N.value.map((j,Ee)=>({index:Ee,opt:j,html:ke.value(j),selected:!0,removeAtIndex:Le,toggleOption:ut,tabindex:$e.value}))),le=I(()=>{if(y.value===0)return[];const{from:j,to:Ee}=M.value;return e.options.slice(j,Ee).map((qe,rt)=>{const Ct=xe.value(qe)===!0,St=Be(qe)===!0,Ut=j+rt,Et={clickable:!0,active:St,activeClass:He.value,manualFocus:!0,focused:!1,disable:Ct,tabindex:-1,dense:e.optionsDense,dark:J.value,role:"option","aria-selected":St===!0?"true":"false",id:`${q.targetUid.value}_${Ut}`,onClick:()=>{ut(qe)}};return Ct!==!0&&(i.value===Ut&&(Et.focused=!0),a.platform.is.desktop===!0&&(Et.onMousemove=()=>{s.value===!0&&dt(Ut)})),{index:Ut,opt:qe,html:ke.value(qe),label:he.value(qe),selected:Et.active,focused:Et.focused,toggleOption:ut,setOptionIndex:dt,itemProps:Et}})}),me=I(()=>e.dropdownIcon!==void 0?e.dropdownIcon:a.iconSet.arrow.dropdown),_e=I(()=>e.optionsCover===!1&&e.outlined!==!0&&e.standout!==!0&&e.borderless!==!0&&e.rounded!==!0),He=I(()=>e.optionsSelectedClass!==void 0?e.optionsSelectedClass:e.color!==void 0?`text-${e.color}`:""),Pe=I(()=>If(e.optionValue,"value")),he=I(()=>If(e.optionLabel,"label")),xe=I(()=>If(e.optionDisable,"disable")),ye=I(()=>N.value.map(Pe.value)),Re=I(()=>{const j={onInput:Fe,onChange:C,onKeydown:Nt,onKeyup:pt,onKeypress:Ot,onFocus:je,onClick(Ee){p===!0&&jo(Ee)}};return j.onCompositionstart=j.onCompositionupdate=j.onCompositionend=C,j});Ce(N,j=>{f=j,e.useInput===!0&&e.fillInput===!0&&e.multiple!==!0&&q.innerLoading.value!==!0&&(r.value!==!0&&s.value!==!0||re.value!==!0)&&(v!==!0&&Mt(),(r.value===!0||s.value===!0)&&st(""))},{immediate:!0}),Ce(()=>e.fillInput,Mt),Ce(s,_t),Ce(y,Fn);function be(j){return e.emitValue===!0?Pe.value(j):j}function Ae(j){if(j!==-1&&j<N.value.length)if(e.multiple===!0){const Ee=e.modelValue.slice();n("remove",{index:j,value:Ee.splice(j,1)[0]}),n("update:modelValue",Ee)}else n("update:modelValue",null)}function Le(j){Ae(j),q.focus()}function ot(j,Ee){const qe=be(j);if(e.multiple!==!0){e.fillInput===!0&&Gt(he.value(j),!0,!0),n("update:modelValue",qe);return}if(N.value.length===0){n("add",{index:0,value:qe}),n("update:modelValue",e.multiple===!0?[qe]:qe);return}if(Ee===!0&&Be(j)===!0||e.maxValues!==void 0&&e.modelValue.length>=e.maxValues)return;const rt=e.modelValue.slice();n("add",{index:rt.length,value:qe}),rt.push(qe),n("update:modelValue",rt)}function ut(j,Ee){if(q.editable.value!==!0||j===void 0||xe.value(j)===!0)return;const qe=Pe.value(j);if(e.multiple!==!0){Ee!==!0&&(Gt(e.fillInput===!0?he.value(j):"",!0,!0),xt()),z.value?.focus(),(N.value.length===0||Gr(Pe.value(N.value[0]),qe)!==!0)&&n("update:modelValue",e.emitValue===!0?qe:j);return}if((p!==!0||u.value===!0)&&q.focus(),je(),N.value.length===0){const St=e.emitValue===!0?qe:j;n("add",{index:0,value:St}),n("update:modelValue",e.multiple===!0?[St]:St);return}const rt=e.modelValue.slice(),Ct=ye.value.findIndex(St=>Gr(St,qe));if(Ct!==-1)n("remove",{index:Ct,value:rt.splice(Ct,1)[0]});else{if(e.maxValues!==void 0&&rt.length>=e.maxValues)return;const St=e.emitValue===!0?qe:j;n("add",{index:rt.length,value:St}),rt.push(St)}n("update:modelValue",rt)}function dt(j){if(a.platform.is.desktop!==!0)return;const Ee=j!==-1&&j<y.value?j:-1;i.value!==Ee&&(i.value=Ee)}function ft(j=1,Ee){if(s.value===!0){let qe=i.value;do qe=tm(qe+j,-1,y.value-1);while(qe!==-1&&qe!==i.value&&xe.value(e.options[qe])===!0);i.value!==qe&&(dt(qe),T(qe),Ee!==!0&&e.useInput===!0&&e.fillInput===!0&&vt(qe>=0?he.value(e.options[qe]):g,!0))}}function ve(j,Ee){const qe=rt=>Gr(Pe.value(rt),j);return e.options.find(qe)||Ee.find(qe)||j}function Be(j){const Ee=Pe.value(j);return ye.value.find(qe=>Gr(qe,Ee))!==void 0}function je(j){e.useInput===!0&&z.value!==null&&(j===void 0||z.value===j.target&&j.target.value===te.value)&&z.value.select()}function Je(j){Vl(j,27)===!0&&s.value===!0&&(jo(j),xt(),Mt()),n("keyup",j)}function pt(j){const{value:Ee}=j.target;if(j.keyCode!==void 0){Je(j);return}if(j.target.value="",d!==null&&(clearTimeout(d),d=null),h!==null&&(clearTimeout(h),h=null),Mt(),typeof Ee=="string"&&Ee.length!==0){const qe=Ee.toLocaleLowerCase(),rt=St=>{const Ut=e.options.find(Et=>String(St.value(Et)).toLocaleLowerCase()===qe);return Ut===void 0?!1:(N.value.indexOf(Ut)===-1?ut(Ut):xt(),!0)},Ct=St=>{rt(Pe)!==!0&&St!==!0&&rt(he)!==!0&&st(Ee,!0,()=>Ct(!0))};Ct()}else q.clearValue(j)}function Ot(j){n("keypress",j)}function Nt(j){if(n("keydown",j),M0(j)===!0)return;const Ee=l.value.length!==0&&(e.newValueMode!==void 0||e.onNewValue!==void 0),qe=j.shiftKey!==!0&&e.disableTabSelection!==!0&&e.multiple!==!0&&(i.value!==-1||Ee===!0);if(j.keyCode===27){To(j);return}if(j.keyCode===9&&qe===!1){Pn();return}if(j.target===void 0||j.target.id!==q.targetUid.value||q.editable.value!==!0)return;if(j.keyCode===40&&q.innerLoading.value!==!0&&s.value===!1){un(j),Tt();return}if(j.keyCode===8&&(e.useChips===!0||e.clearable===!0)&&e.hideSelected!==!0&&l.value.length===0){e.multiple===!0&&Array.isArray(e.modelValue)===!0?Ae(e.modelValue.length-1):e.multiple!==!0&&e.modelValue!==null&&n("update:modelValue",null);return}(j.keyCode===35||j.keyCode===36)&&(typeof l.value!="string"||l.value.length===0)&&(un(j),i.value=-1,ft(j.keyCode===36?1:-1,e.multiple)),(j.keyCode===33||j.keyCode===34)&&F.value!==void 0&&(un(j),i.value=Math.max(-1,Math.min(y.value,i.value+(j.keyCode===33?-1:1)*F.value.view)),ft(j.keyCode===33?1:-1,e.multiple)),(j.keyCode===38||j.keyCode===40)&&(un(j),ft(j.keyCode===38?-1:1,e.multiple));const rt=y.value;if((_===void 0||k<Date.now())&&(_=""),rt>0&&e.useInput!==!0&&j.key!==void 0&&j.key.length===1&&j.altKey===!1&&j.ctrlKey===!1&&j.metaKey===!1&&(j.keyCode!==32||_.length!==0)){s.value!==!0&&Tt(j);const Ct=j.key.toLocaleLowerCase(),St=_.length===1&&_[0]===Ct;k=Date.now()+1500,St===!1&&(un(j),_+=Ct);const Ut=new RegExp("^"+_.split("").map(Un=>$4.indexOf(Un)!==-1?"\\"+Un:Un).join(".*"),"i");let Et=i.value;if(St===!0||Et<0||Ut.test(he.value(e.options[Et]))!==!0)do Et=tm(Et+1,-1,rt-1);while(Et!==i.value&&(xe.value(e.options[Et])===!0||Ut.test(he.value(e.options[Et]))!==!0));i.value!==Et&&Kt(()=>{dt(Et),T(Et),Et>=0&&e.useInput===!0&&e.fillInput===!0&&vt(he.value(e.options[Et]),!0)});return}if(!(j.keyCode!==13&&(j.keyCode!==32||e.useInput===!0||_!=="")&&(j.keyCode!==9||qe===!1))){if(j.keyCode!==9&&un(j),i.value!==-1&&i.value<rt){ut(e.options[i.value]);return}if(Ee===!0){const Ct=(St,Ut)=>{if(Ut){if(sm(Ut)!==!0)return}else Ut=e.newValueMode;if(Gt("",e.multiple!==!0,!0),St==null)return;(Ut==="toggle"?ut:ot)(St,Ut==="add-unique"),e.multiple!==!0&&(z.value?.focus(),xt())};if(e.onNewValue!==void 0?n("newValue",l.value,Ct):Ct(l.value),e.multiple!==!0)return}s.value===!0?Pn():q.innerLoading.value!==!0&&Tt()}}function yt(){return p===!0?S.value:O.value!==null&&O.value.contentEl!==null?O.value.contentEl:void 0}function X(){return yt()}function U(){return e.hideSelected===!0?[]:t["selected-item"]!==void 0?K.value.map(j=>t["selected-item"](j)).slice():t.selected!==void 0?[].concat(t.selected()):e.useChips===!0?K.value.map((j,Ee)=>oe(A4,{key:"option-"+Ee,removable:q.editable.value===!0&&xe.value(j.opt)!==!0,dense:!0,textColor:e.color,tabindex:$e.value,onRemove(){j.removeAtIndex(Ee)}},()=>oe("span",{class:"ellipsis",[j.html===!0?"innerHTML":"textContent"]:he.value(j.opt)}))):[oe("span",{class:"ellipsis",[Ie.value===!0?"innerHTML":"textContent"]:de.value})]}function ne(){if(ie.value===!0)return t["no-option"]!==void 0?t["no-option"]({inputValue:l.value}):void 0;const j=t.option!==void 0?t.option:qe=>oe(At,{key:qe.index,...qe.itemProps},()=>oe(Ue,()=>oe(Ac,()=>oe("span",{[qe.html===!0?"innerHTML":"textContent"]:qe.label}))));let Ee=W("div",le.value.map(j));return t["before-options"]!==void 0&&(Ee=t["before-options"]().concat(Ee)),mr(t["after-options"],Ee)}function ce(j,Ee){const qe=Ee===!0?{...De.value,...q.splitAttrs.attributes.value}:void 0,rt={ref:Ee===!0?z:void 0,key:"i_t",class:Z.value,style:e.inputStyle,value:l.value!==void 0?l.value:"",type:"search",...qe,id:Ee===!0?q.targetUid.value:void 0,maxlength:e.maxlength,autocomplete:e.autocomplete,"data-autofocus":j===!0||e.autofocus===!0||void 0,disabled:e.disable===!0,readonly:e.readonly===!0,...Re.value};return j!==!0&&p===!0&&(Array.isArray(rt.class)===!0?rt.class=[...rt.class,"no-pointer-events"]:rt.class+=" no-pointer-events"),oe("input",rt)}function Fe(j){d!==null&&(clearTimeout(d),d=null),h!==null&&(clearTimeout(h),h=null),!(j&&j.target&&j.target.qComposing===!0)&&(vt(j.target.value||""),v=!0,g=l.value,q.focused.value!==!0&&(p!==!0||u.value===!0)&&q.focus(),e.onFilter!==void 0&&(d=setTimeout(()=>{d=null,st(l.value)},e.inputDebounce)))}function vt(j,Ee){l.value!==j&&(l.value=j,Ee===!0||e.inputDebounce===0||e.inputDebounce==="0"?n("inputValue",j):h=setTimeout(()=>{h=null,n("inputValue",j)},e.inputDebounce))}function Gt(j,Ee,qe){v=qe!==!0,e.useInput===!0&&(vt(j,!0),(Ee===!0||qe!==!0)&&(g=j),Ee!==!0&&st(j))}function st(j,Ee,qe){if(e.onFilter===void 0||Ee!==!0&&q.focused.value!==!0)return;q.innerLoading.value===!0?n("filterAbort"):(q.innerLoading.value=!0,c.value=!0),j!==""&&e.multiple!==!0&&N.value.length!==0&&v!==!0&&j===he.value(N.value[0])&&(j="");const rt=setTimeout(()=>{s.value===!0&&(s.value=!1)},10);m!==null&&clearTimeout(m),m=rt,n("filter",j,(Ct,St)=>{(Ee===!0||q.focused.value===!0)&&m===rt&&(clearTimeout(m),typeof Ct=="function"&&Ct(),c.value=!1,Kt(()=>{q.innerLoading.value=!1,q.editable.value===!0&&(Ee===!0?s.value===!0&&xt():s.value===!0?_t(!0):s.value=!0),typeof St=="function"&&Kt(()=>{St(o)}),typeof qe=="function"&&Kt(()=>{qe(o)})}))},()=>{q.focused.value===!0&&m===rt&&(clearTimeout(m),q.innerLoading.value=!1,c.value=!1),s.value===!0&&(s.value=!1)})}function Me(){return oe(Zo,{ref:O,class:ue.value,style:e.popupContentStyle,modelValue:s.value,fit:e.menuShrink!==!0,cover:e.optionsCover===!0&&ie.value!==!0&&e.useInput!==!0,anchor:e.menuAnchor,self:e.menuSelf,offset:e.menuOffset,dark:J.value,noParentEvent:!0,noRefocus:!0,noFocus:!0,noRouteDismiss:e.popupNoRouteDismiss,square:_e.value,transitionShow:e.transitionShow,transitionHide:e.transitionHide,transitionDuration:e.transitionDuration,separateClosePopup:!0,...Oe.value,onScrollPassive:B,onBeforeShow:$n,onBeforeHide:Ze,onShow:tt},ne)}function Ze(j){an(j),Pn()}function tt(){V()}function zt(j){jo(j),z.value?.focus(),u.value=!0,window.scrollTo(window.pageXOffset||window.scrollX||document.body.scrollLeft||0,0)}function Cn(j){jo(j),Kt(()=>{u.value=!1})}function Rn(){const j=[oe(C4,{class:`col-auto ${q.fieldClass.value}`,...H.value,for:q.targetUid.value,dark:J.value,square:!0,loading:c.value,itemAligned:!1,filled:!0,stackLabel:l.value.length!==0,...q.splitAttrs.listeners.value,onFocus:zt,onBlur:Cn},{...t,rawControl:()=>q.getControl(!0),before:void 0,after:void 0})];return s.value===!0&&j.push(oe("div",{ref:S,class:ue.value+" scroll",style:e.popupContentStyle,...Oe.value,onClick:To,onScrollPassive:B},ne())),oe(Ro,{ref:D,modelValue:r.value,position:e.useInput===!0?"top":void 0,transitionShow:x,transitionHide:e.transitionHide,transitionDuration:e.transitionDuration,noRouteDismiss:e.popupNoRouteDismiss,onBeforeShow:$n,onBeforeHide:bn,onHide:Nn,onShow:Gn},()=>oe("div",{class:"q-select__dialog"+(J.value===!0?" q-select__dialog--dark q-dark":"")+(u.value===!0?" q-select__dialog--focused":"")},j))}function bn(j){an(j),D.value!==null&&D.value.__updateRefocusTarget(q.rootRef.value.querySelector(".q-field__native > [tabindex]:last-child")),q.focused.value=!1}function Nn(j){xt(),q.focused.value===!1&&n("blur",j),Mt()}function Gn(){const j=document.activeElement;(j===null||j.id!==q.targetUid.value)&&z.value!==null&&z.value!==j&&z.value.focus(),V()}function Pn(){r.value!==!0&&(i.value=-1,s.value===!0&&(s.value=!1),q.focused.value===!1&&(m!==null&&(clearTimeout(m),m=null),q.innerLoading.value===!0&&(n("filterAbort"),q.innerLoading.value=!1,c.value=!1)))}function Tt(j){q.editable.value===!0&&(p===!0?(q.onControlFocusin(j),r.value=!0,Kt(()=>{q.focus()})):q.focus(),e.onFilter!==void 0?st(l.value):(ie.value!==!0||t["no-option"]!==void 0)&&(s.value=!0))}function xt(){r.value=!1,Pn()}function Mt(){e.useInput===!0&&Gt(e.multiple!==!0&&e.fillInput===!0&&N.value.length!==0&&he.value(N.value[0])||"",!0,!0)}function _t(j){let Ee=-1;if(j===!0){if(N.value.length!==0){const qe=Pe.value(N.value[0]);Ee=e.options.findIndex(rt=>Gr(Pe.value(rt),qe))}$(Ee)}dt(Ee)}function Fn(j,Ee){s.value===!0&&q.innerLoading.value===!1&&($(-1,!0),Kt(()=>{s.value===!0&&q.innerLoading.value===!1&&(j>Ee?$():_t(!0))}))}function dn(){r.value===!1&&O.value!==null&&O.value.updatePosition()}function $n(j){j!==void 0&&jo(j),n("popupShow",j),q.hasPopupOpen=!0,q.onControlFocusin(j)}function an(j){j!==void 0&&jo(j),n("popupHide",j),q.hasPopupOpen=!1,q.onControlFocusout(j)}function xn(){p=a.platform.is.mobile!==!0&&e.behavior!=="dialog"?!1:e.behavior!=="menu"&&(e.useInput===!0?t["no-option"]!==void 0||e.onFilter!==void 0||ie.value===!1:!0),x=a.platform.is.ios===!0&&p===!0&&e.useInput===!0?"fade":e.transitionShow}return Hm(xn),i2(dn),xn(),It(()=>{d!==null&&clearTimeout(d),h!==null&&clearTimeout(h)}),Object.assign(o,{showPopup:Tt,hidePopup:xt,removeAtIndex:Ae,add:ot,toggleOption:ut,getOptionIndex:()=>i.value,setOptionIndex:dt,moveOptionSelection:ft,filter:st,updateMenuPosition:dn,updateInputValue:Gt,isOptionSelected:Be,getEmittingOptionValue:be,isOptionDisabled:(...j)=>xe.value.apply(null,j)===!0,getOptionValue:(...j)=>Pe.value.apply(null,j),getOptionLabel:(...j)=>he.value.apply(null,j)}),Object.assign(q,{innerValue:N,fieldClass:I(()=>`q-select q-field--auto-height q-select--with${e.useInput!==!0?"out":""}-input q-select--with${e.useChips!==!0?"out":""}-chips q-select--${e.multiple===!0?"multiple":"single"}`),inputRef:b,targetRef:z,hasValue:re,showPopup:Tt,floatingLabel:I(()=>e.hideSelected!==!0&&re.value===!0||typeof l.value=="number"||l.value.length!==0||Pl(e.displayValue)),getControlChild:()=>{if(q.editable.value!==!1&&(r.value===!0||ie.value!==!0||t["no-option"]!==void 0))return p===!0?Rn():Me();q.hasPopupOpen===!0&&(q.hasPopupOpen=!1)},controlEvents:{onFocusin(j){q.onControlFocusin(j)},onFocusout(j){q.onControlFocusout(j,()=>{Mt(),Pn()})},onClick(j){if(To(j),p!==!0&&s.value===!0){Pn(),z.value?.focus();return}Tt(j)}},getControl:j=>{const Ee=U(),qe=j===!0||r.value!==!0||p!==!0;if(e.useInput===!0)Ee.push(ce(j,qe));else if(q.editable.value===!0){const Ct=qe===!0?De.value:void 0;Ee.push(oe("input",{ref:qe===!0?z:void 0,key:"d_t",class:"q-select__focus-target",id:qe===!0?q.targetUid.value:void 0,value:de.value,readonly:!0,"data-autofocus":j===!0||e.autofocus===!0||void 0,...Ct,onKeydown:Nt,onKeyup:Je,onKeypress:Ot})),qe===!0&&typeof e.autocomplete=="string"&&e.autocomplete.length!==0&&Ee.push(oe("input",{class:"q-select__autocomplete-input",autocomplete:e.autocomplete,tabindex:-1,onKeyup:pt}))}if(E.value!==void 0&&e.disable!==!0&&ye.value.length!==0){const Ct=ye.value.map(St=>oe("option",{value:St,selected:!0}));Ee.push(oe("select",{class:"hidden",name:E.value,multiple:e.multiple},Ct))}const rt=e.useInput===!0||qe!==!0?void 0:q.splitAttrs.attributes.value;return oe("div",{class:"q-field__native row items-center",...rt,...q.splitAttrs.listeners.value},Ee)},getInnerAppend:()=>e.loading!==!0&&c.value!==!0&&e.hideDropdownIcon!==!0?[oe(Bn,{class:"q-select__dropdown-icon"+(s.value===!0?" rotate-180":""),name:me.value})]:null}),K0(q)}}),ls={MIN:0,RANGE:1,MAX:2},B4=Pt({name:"QRange",props:{...Cg,modelValue:{type:Object,default:()=>({min:null,max:null}),validator:e=>"min"in e&&"max"in e},dragRange:Boolean,dragOnlyRange:Boolean,leftLabelColor:String,leftLabelTextColor:String,rightLabelColor:String,rightLabelTextColor:String,leftLabelValue:[String,Number],rightLabelValue:[String,Number],leftThumbColor:String,rightThumbColor:String},emits:Rg,setup(e,{emit:t}){const{proxy:{$q:n}}=wt(),{state:o,methods:a}=Ag({updateValue:D,updatePosition:E,getDragging:S,formAttrs:I(()=>({type:"hidden",name:e.name,value:`${e.modelValue.min}|${e.modelValue.max}`}))}),s=ae(null),r=ae(0),i=ae(0),l=ae({min:0,max:0});function u(){l.value.min=e.modelValue.min===null?o.innerMin.value:Hn(e.modelValue.min,o.innerMin.value,o.innerMax.value),l.value.max=e.modelValue.max===null?o.innerMax.value:Hn(e.modelValue.max,o.innerMin.value,o.innerMax.value)}Ce(()=>`${e.modelValue.min}|${e.modelValue.max}|${o.innerMin.value}|${o.innerMax.value}`,u),u();const c=I(()=>a.convertModelToRatio(l.value.min)),d=I(()=>a.convertModelToRatio(l.value.max)),h=I(()=>o.active.value===!0?r.value:c.value),f=I(()=>o.active.value===!0?i.value:d.value),p=I(()=>{const y={[o.positionProp.value]:`${100*h.value}%`,[o.sizeProp.value]:`${100*(f.value-h.value)}%`};return e.selectionImg!==void 0&&(y.backgroundImage=`url(${e.selectionImg}) !important`),y}),v=I(()=>{if(o.editable.value!==!0)return{};if(n.platform.is.mobile===!0)return{onClick:a.onMobileClick};const y={onMousedown:a.onActivate};return(e.dragRange===!0||e.dragOnlyRange===!0)&&Object.assign(y,{onFocus:()=>{o.focus.value="both"},onBlur:a.onBlur,onKeydown:C,onKeyup:a.onKeyup}),y});function m(y){return n.platform.is.mobile!==!0&&o.editable.value===!0&&e.dragOnlyRange!==!0?{onFocus:()=>{o.focus.value=y},onBlur:a.onBlur,onKeydown:C,onKeyup:a.onKeyup}:{}}const g=I(()=>e.dragOnlyRange!==!0?o.tabindex.value:null),x=I(()=>n.platform.is.mobile!==!0&&(e.dragRange||e.dragOnlyRange===!0)?o.tabindex.value:null),_=ae(null),k=I(()=>m("min")),b=a.getThumbRenderFn({focusValue:"min",getNodeData:()=>({ref:_,key:"tmin",...k.value,tabindex:g.value}),ratio:h,label:I(()=>e.leftLabelValue!==void 0?e.leftLabelValue:l.value.min),thumbColor:I(()=>e.leftThumbColor||e.thumbColor||e.color),labelColor:I(()=>e.leftLabelColor||e.labelColor),labelTextColor:I(()=>e.leftLabelTextColor||e.labelTextColor)}),z=I(()=>m("max")),O=a.getThumbRenderFn({focusValue:"max",getNodeData:()=>({...z.value,key:"tmax",tabindex:g.value}),ratio:f,label:I(()=>e.rightLabelValue!==void 0?e.rightLabelValue:l.value.max),thumbColor:I(()=>e.rightThumbColor||e.thumbColor||e.color),labelColor:I(()=>e.rightLabelColor||e.labelColor),labelTextColor:I(()=>e.rightLabelTextColor||e.labelTextColor)});function D(y){(l.value.min!==e.modelValue.min||l.value.max!==e.modelValue.max)&&t("update:modelValue",{...l.value}),y===!0&&t("change",{...l.value})}function S(y){const{left:A,top:M,width:F,height:$}=s.value.getBoundingClientRect(),W=e.dragOnlyRange===!0?0:e.vertical===!0?_.value.offsetHeight/(2*$):_.value.offsetWidth/(2*F),B={left:A,top:M,width:F,height:$,valueMin:l.value.min,valueMax:l.value.max,ratioMin:c.value,ratioMax:d.value},T=a.getDraggingRatio(y,B);return e.dragOnlyRange!==!0&&T<B.ratioMin+W?B.type=ls.MIN:e.dragOnlyRange===!0||T<B.ratioMax-W?e.dragRange===!0||e.dragOnlyRange===!0?(B.type=ls.RANGE,Object.assign(B,{offsetRatio:T,offsetModel:a.convertRatioToModel(T),rangeValue:B.valueMax-B.valueMin,rangeRatio:B.ratioMax-B.ratioMin})):B.type=B.ratioMax-T<T-B.ratioMin?ls.MAX:ls.MIN:B.type=ls.MAX,B}function E(y,A=o.dragging.value){let M;const F=a.getDraggingRatio(y,A),$=a.convertRatioToModel(F);switch(A.type){case ls.MIN:F<=A.ratioMax?(M={minR:F,maxR:A.ratioMax,min:$,max:A.valueMax},o.focus.value="min"):(M={minR:A.ratioMax,maxR:F,min:A.valueMax,max:$},o.focus.value="max");break;case ls.MAX:F>=A.ratioMin?(M={minR:A.ratioMin,maxR:F,min:A.valueMin,max:$},o.focus.value="max"):(M={minR:F,maxR:A.ratioMin,min:$,max:A.valueMin},o.focus.value="min");break;case ls.RANGE:const W=F-A.offsetRatio,B=Hn(A.ratioMin+W,o.innerMinRatio.value,o.innerMaxRatio.value-A.rangeRatio),T=$-A.offsetModel,V=Hn(A.valueMin+T,o.innerMin.value,o.innerMax.value-A.rangeValue);M={minR:B,maxR:B+A.rangeRatio,min:o.roundValueFn.value(V),max:o.roundValueFn.value(V+A.rangeValue)},o.focus.value="both";break}l.value=l.value.min===null||l.value.max===null?{min:M.min||e.min,max:M.max||e.max}:{min:M.min,max:M.max},e.snap!==!0||e.step===0?(r.value=M.minR,i.value=M.maxR):(r.value=a.convertModelToRatio(l.value.min),i.value=a.convertModelToRatio(l.value.max))}function C(y){if(bh.includes(y.keyCode)===!1)return;un(y);const A=([34,33].includes(y.keyCode)?10:1)*o.keyStep.value,M=([34,37,40].includes(y.keyCode)?-1:1)*(o.isReversed.value===!0?-1:1)*(e.vertical===!0?-1:1)*A;if(o.focus.value==="both"){const F=l.value.max-l.value.min,$=Hn(o.roundValueFn.value(l.value.min+M),o.innerMin.value,o.innerMax.value-F);l.value={min:$,max:o.roundValueFn.value($+F)}}else{if(o.focus.value===!1)return;{const F=o.focus.value;l.value={...l.value,[F]:Hn(o.roundValueFn.value(l.value[F]+M),F==="min"?o.innerMin.value:l.value.min,F==="max"?o.innerMax.value:l.value.max)}}}D()}return()=>{const y=a.getContent(p,x,v,A=>{A.push(b(),O())});return oe("div",{ref:s,class:"q-range "+o.classes.value+(e.modelValue.min===null||e.modelValue.max===null?" q-slider--no-value":""),...o.attributes.value,"aria-valuenow":e.modelValue.min+"|"+e.modelValue.max},y)}}}),N4=Pt({props:["store","barStyle","verticalBarStyle","horizontalBarStyle"],setup(e){return()=>[oe("div",{class:e.store.scroll.vertical.barClass.value,style:[e.barStyle,e.verticalBarStyle],"aria-hidden":"true",onMousedown:e.store.onVerticalMousedown}),oe("div",{class:e.store.scroll.horizontal.barClass.value,style:[e.barStyle,e.horizontalBarStyle],"aria-hidden":"true",onMousedown:e.store.onHorizontalMousedown}),et(oe("div",{ref:e.store.scroll.vertical.ref,class:e.store.scroll.vertical.thumbClass.value,style:e.store.scroll.vertical.style.value,"aria-hidden":"true"}),e.store.thumbVertDir),et(oe("div",{ref:e.store.scroll.horizontal.ref,class:e.store.scroll.horizontal.thumbClass.value,style:e.store.scroll.horizontal.style.value,"aria-hidden":"true"}),e.store.thumbHorizDir)]}}),rm=["vertical","horizontal"],Df={vertical:{offset:"offsetY",scroll:"scrollTop",dir:"down",dist:"y"},horizontal:{offset:"offsetX",scroll:"scrollLeft",dir:"right",dist:"x"}},im={prevent:!0,mouse:!0,mouseAllDir:!0},lm=e=>e>=250?50:Math.ceil(e/5),F4=Pt({name:"QScrollArea",props:{...oo,thumbStyle:Object,verticalThumbStyle:Object,horizontalThumbStyle:Object,barStyle:[Array,String,Object],verticalBarStyle:[Array,String,Object],horizontalBarStyle:[Array,String,Object],verticalOffset:{type:Array,default:[0,0]},horizontalOffset:{type:Array,default:[0,0]},contentStyle:[Array,String,Object],contentActiveStyle:[Array,String,Object],delay:{type:[String,Number],default:1e3},visible:{type:Boolean,default:null},tabindex:[String,Number],onScroll:Function},setup(e,{slots:t,emit:n}){const o=ae(!1),a=ae(!1),s=ae(!1),r={vertical:ae(0),horizontal:ae(0)},i={vertical:{ref:ae(null),position:ae(0),size:ae(0)},horizontal:{ref:ae(null),position:ae(0),size:ae(0)}},{proxy:l}=wt(),u=ao(e,l.$q);let c=null,d;const h=ae(null),f=I(()=>"q-scrollarea"+(u.value===!0?" q-scrollarea--dark":""));Object.assign(r,{verticalInner:I(()=>r.vertical.value-e.verticalOffset[0]-e.verticalOffset[1]),horizontalInner:I(()=>r.horizontal.value-e.horizontalOffset[0]-e.horizontalOffset[1])}),i.vertical.percentage=I(()=>{const M=i.vertical.size.value-r.vertical.value;if(M<=0)return 0;const F=Hn(i.vertical.position.value/M,0,1);return Math.round(F*1e4)/1e4}),i.vertical.thumbHidden=I(()=>(e.visible===null?s.value:e.visible)!==!0&&o.value===!1&&a.value===!1||i.vertical.size.value<=r.vertical.value+1),i.vertical.thumbStart=I(()=>e.verticalOffset[0]+i.vertical.percentage.value*(r.verticalInner.value-i.vertical.thumbSize.value)),i.vertical.thumbSize=I(()=>Math.round(Hn(r.verticalInner.value*r.verticalInner.value/i.vertical.size.value,lm(r.verticalInner.value),r.verticalInner.value))),i.vertical.style=I(()=>({...e.thumbStyle,...e.verticalThumbStyle,top:`${i.vertical.thumbStart.value}px`,height:`${i.vertical.thumbSize.value}px`,right:`${e.horizontalOffset[1]}px`})),i.vertical.thumbClass=I(()=>"q-scrollarea__thumb q-scrollarea__thumb--v absolute-right"+(i.vertical.thumbHidden.value===!0?" q-scrollarea__thumb--invisible":"")),i.vertical.barClass=I(()=>"q-scrollarea__bar q-scrollarea__bar--v absolute-right"+(i.vertical.thumbHidden.value===!0?" q-scrollarea__bar--invisible":"")),i.horizontal.percentage=I(()=>{const M=i.horizontal.size.value-r.horizontal.value;if(M<=0)return 0;const F=Hn(Math.abs(i.horizontal.position.value)/M,0,1);return Math.round(F*1e4)/1e4}),i.horizontal.thumbHidden=I(()=>(e.visible===null?s.value:e.visible)!==!0&&o.value===!1&&a.value===!1||i.horizontal.size.value<=r.horizontal.value+1),i.horizontal.thumbStart=I(()=>e.horizontalOffset[0]+i.horizontal.percentage.value*(r.horizontalInner.value-i.horizontal.thumbSize.value)),i.horizontal.thumbSize=I(()=>Math.round(Hn(r.horizontalInner.value*r.horizontalInner.value/i.horizontal.size.value,lm(r.horizontalInner.value),r.horizontalInner.value))),i.horizontal.style=I(()=>({...e.thumbStyle,...e.horizontalThumbStyle,[l.$q.lang.rtl===!0?"right":"left"]:`${i.horizontal.thumbStart.value}px`,width:`${i.horizontal.thumbSize.value}px`,bottom:`${e.verticalOffset[1]}px`})),i.horizontal.thumbClass=I(()=>"q-scrollarea__thumb q-scrollarea__thumb--h absolute-bottom"+(i.horizontal.thumbHidden.value===!0?" q-scrollarea__thumb--invisible":"")),i.horizontal.barClass=I(()=>"q-scrollarea__bar q-scrollarea__bar--h absolute-bottom"+(i.horizontal.thumbHidden.value===!0?" q-scrollarea__bar--invisible":""));const p=I(()=>i.vertical.thumbHidden.value===!0&&i.horizontal.thumbHidden.value===!0?e.contentStyle:e.contentActiveStyle);function v(){const M={};return rm.forEach(F=>{const $=i[F];Object.assign(M,{[F+"Position"]:$.position.value,[F+"Percentage"]:$.percentage.value,[F+"Size"]:$.size.value,[F+"ContainerSize"]:r[F].value,[F+"ContainerInnerSize"]:r[F+"Inner"].value})}),M}const m=C0(()=>{const M=v();M.ref=l,n("scroll",M)},0);function g(M,F,$){if(rm.includes(M)===!1){console.error("[QScrollArea]: wrong first param of setScrollPosition (vertical/horizontal)");return}(M==="vertical"?Ih:Qd)(h.value,F,$)}function x({height:M,width:F}){let $=!1;r.vertical.value!==M&&(r.vertical.value=M,$=!0),r.horizontal.value!==F&&(r.horizontal.value=F,$=!0),$===!0&&O()}function _({position:M}){let F=!1;i.vertical.position.value!==M.top&&(i.vertical.position.value=M.top,F=!0),i.horizontal.position.value!==M.left&&(i.horizontal.position.value=M.left,F=!0),F===!0&&O()}function k({height:M,width:F}){i.horizontal.size.value!==F&&(i.horizontal.size.value=F,O()),i.vertical.size.value!==M&&(i.vertical.size.value=M,O())}function b(M,F){const $=i[F];if(M.isFirst===!0){if($.thumbHidden.value===!0)return;d=$.position.value,a.value=!0}else if(a.value!==!0)return;M.isFinal===!0&&(a.value=!1);const W=Df[F],B=($.size.value-r[F].value)/(r[F+"Inner"].value-$.thumbSize.value),T=M.distance[W.dist],V=d+(M.direction===W.dir?1:-1)*T*B;D(V,F)}function z(M,F){const $=i[F];if($.thumbHidden.value!==!0){const W=F==="vertical"?e.verticalOffset[0]:e.horizontalOffset[0],B=M[Df[F].offset]-W,T=$.thumbStart.value-W;if(B<T||B>T+$.thumbSize.value){const V=B-$.thumbSize.value/2,q=Hn(V/(r[F+"Inner"].value-$.thumbSize.value),0,1);D(q*Math.max(0,$.size.value-r[F].value),F)}$.ref.value!==null&&$.ref.value.dispatchEvent(new MouseEvent(M.type,M))}}function O(){o.value=!0,c!==null&&clearTimeout(c),c=setTimeout(()=>{c=null,o.value=!1},e.delay),e.onScroll!==void 0&&m()}function D(M,F){h.value[Df[F].scroll]=M}let S=null;function E(){S!==null&&clearTimeout(S),S=setTimeout(()=>{S=null,s.value=!0},l.$q.platform.is.ios?50:0)}function C(){S!==null&&(clearTimeout(S),S=null),s.value=!1}let y=null;Ce(()=>l.$q.lang.rtl,M=>{h.value!==null&&Qd(h.value,Math.abs(i.horizontal.position.value)*(M===!0?-1:1))}),pr(()=>{y={top:i.vertical.position.value,left:i.horizontal.position.value}}),Ll(()=>{if(y===null)return;const M=h.value;M!==null&&(Qd(M,y.left),Ih(M,y.top))}),It(m.cancel),Object.assign(l,{getScrollTarget:()=>h.value,getScroll:v,getScrollPosition:()=>({top:i.vertical.position.value,left:i.horizontal.position.value}),getScrollPercentage:()=>({top:i.vertical.percentage.value,left:i.horizontal.percentage.value}),setScrollPosition:g,setScrollPercentage(M,F,$){g(M,F*(i[M].size.value-r[M].value)*(M==="horizontal"&&l.$q.lang.rtl===!0?-1:1),$)}});const A={scroll:i,thumbVertDir:[[nu,M=>{b(M,"vertical")},void 0,{vertical:!0,...im}]],thumbHorizDir:[[nu,M=>{b(M,"horizontal")},void 0,{horizontal:!0,...im}]],onVerticalMousedown(M){z(M,"vertical")},onHorizontalMousedown(M){z(M,"horizontal")}};return()=>oe("div",{class:f.value,onMouseenter:E,onMouseleave:C},[oe("div",{ref:h,class:"q-scrollarea__container scroll relative-position fit hide-scrollbar",tabindex:e.tabindex!==void 0?e.tabindex:void 0},[oe("div",{class:"q-scrollarea__content absolute",style:p.value},mr(t.default,[oe(e0,{debounce:0,onResize:k})])),oe(V1,{axis:"both",onScroll:_})]),oe(e0,{debounce:0,onResize:x}),oe(N4,{store:A,barStyle:e.barStyle,verticalBarStyle:e.verticalBarStyle,horizontalBarStyle:e.horizontalBarStyle})])}}),sr={poly:0,combined:1,raymarched:2},V4=["value"],L4=["aria-label","aria-valuenow"],G4={class:"label"},U4={class:"value"},j4={__name:"NumberField",props:{modelValue:{type:Number,required:!0},label:{type:String,default:""},unit:{type:String,default:""},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},step:{type:Number,default:.01}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,o=t,a=I(()=>Math.max(0,Math.ceil(-Math.log10(n.step)))),s=I(()=>n.modelValue.toFixed(a.value)),r=I(()=>Number.isFinite(n.min)&&Number.isFinite(n.max)?(n.modelValue-n.min)/(n.max-n.min):0),i=p=>Math.min(n.max,Math.max(n.min,p)),l=p=>o("update:modelValue",i(Number(p.toFixed(a.value)))),u=ae(!1),c=ae(null);function d(){u.value=!0,Kt(()=>c.value?.select())}function h(p){const v=parseFloat(p.target.value);u.value=!1,Number.isFinite(v)&&l(v)}function f(p){const v=n.modelValue,m=p.clientX;let g=!1;p.currentTarget.setPointerCapture(p.pointerId);const x=k=>{const b=k.clientX-m;!g&&Math.abs(b)<3||(g=!0,l(v+b*n.step*(k.shiftKey?.1:1)))},_=k=>{k.currentTarget.removeEventListener("pointermove",x),k.currentTarget.removeEventListener("pointerup",_),g||d()};p.currentTarget.addEventListener("pointermove",x),p.currentTarget.addEventListener("pointerup",_)}return(p,v)=>u.value?(G(),se("input",{key:0,ref_key:"input",ref:c,class:"number typing",value:s.value,onKeydown:[Qs(h,["enter"]),v[0]||(v[0]=Qs(m=>u.value=!1,["esc"]))],onBlur:h},null,40,V4)):(G(),se("div",{key:1,class:"number",style:on({"--fill":`${r.value*100}%`}),tabindex:"0",role:"slider","aria-label":e.label,"aria-valuenow":e.modelValue,onPointerdown:f,onKeydown:Qs(d,["enter"])},[L("span",G4,we(e.label),1),L("span",U4,we(s.value)+we(e.unit),1)],44,L4))}},$a=$t(j4,[["__scopeId","data-v-d2c2eaeb"]]),W4=["aria-label"],H4=["aria-checked","disabled","onClick"],K4={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},label:{type:String,default:""}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(o,a)=>(G(),se("div",{class:"segmented",role:"radiogroup","aria-label":e.label},[(G(!0),se(Xe,null,ht(e.options,s=>(G(),se("button",{key:s.value,type:"button",class:Rt({on:e.modelValue===s.value}),role:"radio","aria-checked":e.modelValue===s.value,disabled:s.disable,onClick:r=>n("update:modelValue",s.value)},we(s.label),11,H4))),128))],8,W4))}},qg=$t(K4,[["__scopeId","data-v-1c27a27d"]]),X4=["data-panel"],Y4=["aria-expanded"],Q4={class:"title"},Z4={class:"body"},Mc=Ks(gt.prefs.get("panels",{})??{}),J4={__name:"Panel",props:{title:{type:String,required:!0},id:{type:String,default:""},closed:Boolean,sub:Boolean},setup(e){const t=e,n=I(()=>t.id||t.title.toLowerCase()),o=I({get:()=>Mc[n.value]??!t.closed,set:s=>{Mc[n.value]=s,gt.prefs.set("panels",{...Mc})}});function a(s){if(!(s.ctrlKey||s.metaKey))return o.value=!o.value;for(const r of s.currentTarget.closest(".panel").parentElement.querySelectorAll(":scope > .panel"))Mc[r.dataset.panel]=!1;o.value=!0}return(s,r)=>(G(),se("section",{class:Rt(["panel",{sub:e.sub,closed:!o.value}]),"data-panel":n.value},[L("button",{type:"button",class:"head","aria-expanded":o.value,onClick:a},[w(Q(r0),{size:12,class:"chevron"}),L("span",Q4,we(e.title),1),L("span",{class:"aside",onClick:r[0]||(r[0]=Dn(()=>{},["stop"]))},[cr(s.$slots,"aside",{},void 0)])],8,Y4),et(L("div",Z4,[cr(s.$slots,"default",{},void 0)],512),[[ma,o.value]])],10,X4))}},Lc=$t(J4,[["__scopeId","data-v-be1b2e86"]]),ez={key:0,class:"note"},tz={class:"presets"},nz=["title","data-preset","onClick"],oz={class:"name"},az={class:"row-field"},sz={class:"swatches"},rz=["value"],iz=["value"],lz=["value"],cz={class:"row-field"},uz={class:"swatches"},dz=["value"],fz={class:"row-field"},hz={class:"swatches"},pz=["value"],mz={__name:"WorldPanel",setup(e){const t=Bt("sdf_scene"),n=Bt("global_settings"),o=go(null);let a=null;Ce(t,(m,g)=>{g?.onWorldChangedObservable?.remove(a),o.value=m?.world??null,a=m?.onWorldChangedObservable?.add(x=>o.value=x)},{immediate:!0}),It(()=>t.value?.onWorldChangedObservable?.remove(a));const s=ah.map(m=>({label:m[0].toUpperCase()+m.slice(1),value:m})),r=[{key:"elevation",label:"Sun elevation",unit:"°",min:-10,max:90,step:1},{key:"azimuth",label:"Sun azimuth",unit:"°",min:0,max:360,step:1},{key:"strength",label:"Sun strength",min:0,max:20,step:.01},{key:"size",label:"Sun size",unit:"°",min:0,max:30,step:.1}],i=m=>t.value?.setWorld(JSON.parse(JSON.stringify(m))),l=(m,g)=>i({...o.value,[m]:{...o.value[m],...g}}),u=m=>JSON.stringify(m)===JSON.stringify(o.value),c=I(()=>n.value.display.shading==="rendered"),d=()=>n.value.display.shading="rendered",h=m=>Math.round(Math.min(1,Math.max(0,m))*255).toString(16).padStart(2,"0"),f=({r:m,g,b:x})=>`#${h(m)}${h(g)}${h(x)}`;function p(m){const g=parseInt(m.target.value.slice(1),16);return{r:(g>>16)/255,g:(g>>8&255)/255,b:(g&255)/255}}function v(m){const g=$l(m),x=b=>`rgb(${b.map(z=>Math.round(Math.min(1,z)*255)).join(",")})`,_=[1,.5,.15,0,-.3].map((b,z)=>`${x(Ov({...g,sunDisc:1},[0,b,Math.sqrt(1-b*b)]))} ${z*25}%`);return{background:`${m.sun.visible?`radial-gradient(circle at 70% ${Math.round(60-m.sun.elevation*.55)}%, ${x(g.sunColour)} 0 3px, transparent 4px), `:""}linear-gradient(${_.join(", ")})`}}return(m,g)=>o.value?(G(),Se(Lc,{key:0,title:"World",class:"world","data-world":""},{default:P(()=>[c.value?Ne("",!0):(G(),se("div",ez,[g[9]||(g[9]=ee(" The World shows in Rendered. ")),L("button",{class:"link","data-show-rendered":"",onClick:d},"Show in Rendered")])),L("div",tz,[(G(!0),se(Xe,null,ht(Q(ex),(x,_)=>(G(),se("button",{key:_,class:Rt(["preset",{on:u(x.world)}]),title:x.title,"data-preset":_,onClick:k=>i(x.world)},[L("span",{class:"swatch",style:on(v(x.world))},null,4),L("span",oz,we(x.title),1)],10,nz))),128))]),w(qg,{"model-value":o.value.sky.kind,options:Q(s),label:"Sky","onUpdate:modelValue":g[0]||(g[0]=x=>l("sky",{kind:x}))},null,8,["model-value","options"]),L("div",az,[L("span",null,we(o.value.sky.kind==="solid"?"Colour":"Sky colours"),1),L("div",sz,[o.value.sky.kind!=="solid"?(G(),se("input",{key:0,type:"color",value:f(o.value.sky.zenith),title:"Zenith",onInput:g[1]||(g[1]=x=>l("sky",{zenith:p(x)}))},null,40,rz)):Ne("",!0),L("input",{type:"color",value:f(o.value.sky.horizon),title:"Horizon",onInput:g[2]||(g[2]=x=>l("sky",{horizon:p(x)}))},null,40,iz),o.value.sky.kind!=="solid"?(G(),se("input",{key:1,type:"color",value:f(o.value.sky.ground),title:"Ground",onInput:g[3]||(g[3]=x=>l("sky",{ground:p(x)}))},null,40,lz)):Ne("",!0)])]),w($a,{"model-value":o.value.ambient,label:"Ambient",min:0,max:2,step:.01,"onUpdate:modelValue":g[4]||(g[4]=x=>i({...o.value,ambient:x}))},null,8,["model-value"]),w(Lc,{title:"Sun",id:"world-sun",sub:""},{default:P(()=>[L("div",cz,[g[10]||(g[10]=L("span",null,"Sun colour",-1)),L("div",uz,[L("input",{type:"color",value:f(o.value.sun.colour),title:"Sun colour",onInput:g[5]||(g[5]=x=>l("sun",{colour:p(x)}))},null,40,dz),w(Ht,{"model-value":o.value.sun.visible,dense:"",dark:"",size:"sm",label:"Disc in the sky","onUpdate:modelValue":g[6]||(g[6]=x=>l("sun",{visible:x}))},null,8,["model-value"])])]),(G(),se(Xe,null,ht(r,x=>w($a,lr({key:x.key,"model-value":o.value.sun[x.key],ref_for:!0},x,{"onUpdate:modelValue":_=>l("sun",{[x.key]:_})}),null,16,["model-value","onUpdate:modelValue"])),64))]),_:1}),w(Lc,{title:"Fog",id:"world-fog",sub:"",closed:""},{default:P(()=>[L("div",fz,[g[11]||(g[11]=L("span",null,"Fog colour",-1)),L("div",hz,[L("input",{type:"color",value:f(o.value.fog.colour),title:"Fog colour",onInput:g[7]||(g[7]=x=>l("fog",{colour:p(x)}))},null,40,pz)])]),w($a,{"model-value":o.value.fog.density,label:"Fog density",unit:" /m",min:0,max:1,step:.001,"onUpdate:modelValue":g[8]||(g[8]=x=>l("fog",{density:x}))},null,8,["model-value"])]),_:1})]),_:1})):Ne("",!0)}},vz=$t(mz,[["__scopeId","data-v-f7ea582f"]]),Bf=e=>`rgb(${e.map(t=>Math.round(t*255)).join(",")})`,gz=[[[1,.55,0],[0,.8,.75]],[[.95,.2,.6],[.3,.85,.2]],[[1,.85,0],[.55,.3,1]],[[.9,.15,.15],[.15,.45,1]]],yz={name:"GlobalSettingsPane",components:{WorldPanel:vz,NumberField:$a,Segmented:qg,Panel:Lc},inject:["global_settings","sdf_scene","state"],data:()=>({droppedModel:gt.prefs.get("droppedModel","ask")}),created(){this.PALETTES=gz,this.TIP={delay:400,anchor:"center right",self:"center left",offset:[8,0],maxWidth:"240px",class:"text-body2"}},computed:{HW_SCALING:{get(){return 1/this.global_settings.display.resolution_multiplier},set(e){this.global_settings.display.resolution_multiplier=1/e}},overlay(){return this.global_settings.display.overlay},gap(){return this.overlay.metric==="gap"},targetOptions(){const e=[],t=(n,o)=>{const a=!!dr[n.op];e.push({value:o?n.id:null,label:o?n.name||n.op:"Root (everything)",icon:a?"mdi-cube-outline":"mdi-shape-outline",depth:o});for(const s of n.children??[])t(s,o+1)};return this.sdf_scene?.root&&t(this.sdf_scene.root,0),e},metricOptions:()=>[{label:"Off",value:"none"},{label:"Gap",value:"gap"},{label:"SDF Z",value:"sdf"},{label:"Mesh Z",value:"mesh"}],overlayGradient(){const{lo:e,hi:t,band:n,scale:[o,a]}=this.overlay,s=u=>`${(u-o)/(a-o)*100}%`,{below:r,above:i}=this.overlay,l=this.gap?[`${Bf(r)} ${s(e)}`,`#808080 ${s(-n)}`,`#808080 ${s(n)}`,`${Bf(i)} ${s(t)}`]:["#f00","#ff0","#0f0","#00f","#000"].map((u,c)=>`${u} ${s(e+(t-e)*c/4)}`);return`linear-gradient(90deg, #333 ${s(e)}, ${l.join(", ")}, #333 ${s(t)})`},tileOptions:()=>[0,32,64,128].map(e=>({label:e?String(e):"Whole",value:e})),placementOptions:()=>["mass","projected","regularised","qef","surface"].map(e=>({label:e==="qef"?"QEF":e[0].toUpperCase()+e.slice(1),value:e})),gradientOptions:()=>[{label:"Analytic",value:"analytic"},{label:"Differences",value:"differences"}],fpsOptions:()=>[30,60,90,120].map(e=>({label:String(e),value:e})).concat({label:"Display",value:"display"}),droppedOptions:()=>[{label:"Ask",value:"ask"},{label:"Add",value:"add"},{label:"New scene",value:"new"}],debugOptions:()=>[{label:"Off",value:"none"},{label:"Steps",value:"steps"},{label:"Nodes",value:"nodes"}],deviceOptions(){return[{label:"WebGPU",value:"webgpu",disable:!navigator.gpu},{label:"WebGL",value:"webgl"},{label:"CPU",value:"cpu"}]},modeOptions(){const e={poly:"Mesh",combined:"Both",raymarched:"Raymarch"};return Object.entries(sr).map(([t,n])=>({label:e[t],value:n}))}},methods:{css:Bf,short:e=>Number(e.toPrecision(2)).toString(),setRange({min:e,max:t}){const n=this.gap?this.overlay.band:-1/0;Object.assign(this.overlay,{lo:Math.min(e,-n),hi:Math.max(t,n),auto:!1})},setDropped(e){this.droppedModel=e,gt.prefs.set("droppedModel",e)},setTransitionsEnabled(e){const t=e?"remove":"add";document.body.classList[t]("notransition")}},watch:{"global_settings.display.disable_animations":{handler(e,t){this.setTransitionsEnabled(!e)},immediate:!0}}},bz={class:"settings-pane"},xz={class:"stacked"},_z={class:"wires-row"},wz={class:"stacked"},Sz={class:"stacked"},kz={class:"row no-wrap items-center"},zz={class:"stacked"},Tz={class:"overlay-labels"},Mz={key:0},Cz={key:0,class:"palettes"},Rz=["onClick"],Az={key:1,class:"stacked"},Oz={class:"stacked"},Ez={class:"stacked"},qz={key:0},Pz={class:"stacked"},$z={class:"stacked"},Iz={class:"stacked"},Dz={key:1},Bz={class:"q-mt-sm"};function Nz(e,t,n,o,a,s){const r=nn("Segmented"),i=nn("Panel"),l=nn("WorldPanel"),u=nn("NumberField");return G(),se("div",bz,[t[106]||(t[106]=L("div",{class:"pane-title"},"Settings",-1)),w(F4,{class:"pane-body",dark:""},{default:P(()=>[w(i,{title:"Device"},{default:P(()=>[L("div",null,[w(r,{modelValue:s.global_settings.device,"onUpdate:modelValue":t[0]||(t[0]=c=>s.global_settings.device=c),options:s.deviceOptions,label:"Device"},null,8,["modelValue","options"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[47]||(t[47]=[ee("WebGPU is fastest and meshes on the GPU. WebGL works in more browsers. CPU draws only the mesh, made on the CPU")])),_:1},16)]),w(Ht,{modelValue:s.global_settings.display.stats,"onUpdate:modelValue":t[1]||(t[1]=c=>s.global_settings.display.stats=c),dense:"",dark:"",label:"Stats"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[48]||(t[48]=[ee("Show the GPU, engine, frame rate and the time each enabled step takes")])),_:1},16)]),_:1},8,["modelValue"])]),_:1}),w(l),w(i,{title:"Viewport"},{default:P(()=>[L("div",xz,[L("span",null,[t[50]||(t[50]=ee("Mode")),w(Ge,at(it(e.TIP)),{default:P(()=>t[49]||(t[49]=[ee("What the viewport draws: the polygon mesh, the raymarched surface, or both")])),_:1},16)]),w(r,{modelValue:s.global_settings.display.mode,"onUpdate:modelValue":t[2]||(t[2]=c=>s.global_settings.display.mode=c),options:s.modeOptions,label:"Mode"},null,8,["modelValue","options"])]),L("div",null,[w(u,{modelValue:s.global_settings.display.outline,"onUpdate:modelValue":t[3]||(t[3]=c=>s.global_settings.display.outline=c),label:"Outline",min:1,max:8,step:.5},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[51]||(t[51]=[ee("Width of the selection outline in screen pixels")])),_:1},16)]),w(Ht,{modelValue:s.global_settings.display.show_world_grid,"onUpdate:modelValue":t[4]||(t[4]=c=>s.global_settings.display.show_world_grid=c),dense:"",dark:"",label:"World grid"},null,8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.rendered_grid,"onUpdate:modelValue":t[5]||(t[5]=c=>s.global_settings.display.rendered_grid=c),dense:"",dark:"",label:"Grid in Rendered"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[52]||(t[52]=[ee("Draw the grid over Rendered too, which otherwise shows the World alone")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.rendered_selection,"onUpdate:modelValue":t[6]||(t[6]=c=>s.global_settings.display.rendered_selection=c),dense:"",dark:"",label:"Selection in Rendered"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[53]||(t[53]=[ee("Outline the selected shapes in Rendered too")])),_:1},16)]),_:1},8,["modelValue"]),w(i,{title:"Wireframe",sub:""},{default:P(()=>[L("div",_z,[t[55]||(t[55]=L("span",null,"Wires",-1)),(G(),se(Xe,null,ht(["sdf","meshes"],c=>w(We,{key:c,dense:"",flat:"","no-caps":"",size:"sm",label:c==="sdf"?"SDF":"Meshes",class:Rt({on:s.global_settings.display.wireframe[c]!==!1}),onClick:d=>s.global_settings.display.wireframe[c]=s.global_settings.display.wireframe[c]===!1},null,8,["label","class","onClick"])),64)),w(Ge,at(it(e.TIP)),{default:P(()=>t[54]||(t[54]=[ee("Which draw as wires in Wireframe; the others stay solid. Also in the shading pie (Z)")])),_:1},16)]),L("div",null,[w(u,{modelValue:s.global_settings.display.wireframe.contour,"onUpdate:modelValue":t[7]||(t[7]=c=>s.global_settings.display.wireframe.contour=c),label:"Contours",min:.05,max:2,step:.05},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[56]||(t[56]=[ee("Spacing of the lines traced across the surface, in scene units")])),_:1},16)]),L("div",null,[w(u,{modelValue:s.global_settings.display.wireframe.crease,"onUpdate:modelValue":t[8]||(t[8]=c=>s.global_settings.display.wireframe.crease=c),label:"Crease angle",unit:"°",min:5,max:90,step:1},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[57]||(t[57]=[ee("How sharply the surface must turn to draw a crease")])),_:1},16)]),w(Ht,{modelValue:s.global_settings.display.wireframe.outlines,"onUpdate:modelValue":t[9]||(t[9]=c=>s.global_settings.display.wireframe.outlines=c),dense:"",dark:"",label:"Shape outlines"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[58]||(t[58]=[ee("Draw where one shape meets another on the surface")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.wireframe.xray,"onUpdate:modelValue":t[10]||(t[10]=c=>s.global_settings.display.wireframe.xray=c),dense:"",dark:"",label:"X-ray"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[59]||(t[59]=[ee("See the grid through the surfaces")])),_:1},16)]),_:1},8,["modelValue"])]),_:1}),w(i,{title:"Overlay",sub:"",closed:""},{default:P(()=>[L("div",wz,[L("span",null,[t[61]||(t[61]=ee("Metric")),w(Ge,at(it(e.TIP)),{default:P(()=>t[60]||(t[60]=[ee("Colour the view by a measure. Gap: how far the SDF lies behind the mesh at each pixel, grey within the band and more coloured the further either way. SDF Z and Mesh Z: how far the SDF or the meshes lie from the eye, near hot")])),_:1},16)]),w(r,{"model-value":s.overlay.metric,options:s.metricOptions,label:"Metric","onUpdate:modelValue":t[11]||(t[11]=c=>Object.assign(s.overlay,{metric:c,auto:!0}))},null,8,["model-value","options"])]),s.overlay.metric!=="none"?(G(),se(Xe,{key:0},[L("div",Sz,[L("span",null,[t[63]||(t[63]=ee("Target")),w(Ge,at(it(e.TIP)),{default:P(()=>t[62]||(t[62]=[ee("The node measured: an SDF node narrows the SDF to its shapes, a Babylon node narrows the meshes to its own. The root measures everything")])),_:1},16)]),L("div",kz,[w(D4,{modelValue:s.overlay.target,"onUpdate:modelValue":t[12]||(t[12]=c=>s.overlay.target=c),options:s.targetOptions,"emit-value":"","map-options":"","options-dense":"",dense:"",dark:"",outlined:"",class:"col"},{option:P(({itemProps:c,opt:d})=>[w(At,lr(c,{dense:""}),{default:P(()=>[w(Ue,{style:on({paddingLeft:d.depth*12+"px"})},{default:P(()=>[L("span",null,[w(Bn,{name:d.icon,size:"xs",class:"q-mr-xs"},null,8,["name"]),ee(we(d.label),1)])]),_:2},1032,["style"])]),_:2},1040)]),_:1},8,["modelValue","options"]),w(We,{flat:"",dense:"",round:"",size:"sm",icon:"mdi-target",disable:!s.state.selected_shape_id,onClick:t[13]||(t[13]=c=>s.overlay.target=s.state.selected_shape_id)},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[64]||(t[64]=[ee("Target the active node")])),_:1},16)]),_:1},8,["disable"])])]),L("div",zz,[t[65]||(t[65]=L("span",null,"Opacity",-1)),w(du,{modelValue:s.overlay.opacity,"onUpdate:modelValue":t[14]||(t[14]=c=>s.overlay.opacity=c),min:0,max:1,step:.05,dense:"",dark:"",label:""},null,8,["modelValue"])]),L("div",{class:"overlay-scale",style:on({background:s.overlayGradient})},[w(B4,{"model-value":{min:s.overlay.lo,max:s.overlay.hi},min:s.overlay.scale[0],max:s.overlay.scale[1],step:0,dense:"",dark:"","track-color":"transparent","inner-track-color":"transparent","selection-color":"transparent","thumb-color":"white","onUpdate:modelValue":s.setRange},null,8,["model-value","min","max","onUpdate:modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[66]||(t[66]=[ee("The colour scale. Drag its ends to set where the colour is full. Past them the gap stays full and a depth is not coloured")])),_:1},16)],4),L("div",Tz,[L("span",null,we(s.short(s.overlay.lo)),1),s.gap?(G(),se("span",Mz,"0")):Ne("",!0),L("span",null,we(s.short(s.overlay.hi)),1)]),s.gap?(G(),se("div",Cz,[(G(!0),se(Xe,null,ht(e.PALETTES,(c,d)=>(G(),se("button",{key:d,type:"button",class:Rt({on:s.overlay.below.join()===c[0].join()&&s.overlay.above.join()===c[1].join()}),style:on({background:`linear-gradient(90deg, ${s.css(c[0])}, #808080 50%, ${s.css(c[1])})`}),onClick:h=>Object.assign(s.overlay,{below:c[0],above:c[1]})},null,14,Rz))),128)),w(Ge,at(it(e.TIP)),{default:P(()=>t[67]||(t[67]=[ee("The gap's colours: left where the mesh lies in front of the SDF, right where the SDF lies in front of the mesh")])),_:1},16)])):Ne("",!0),s.gap?(G(),se("div",Az,[L("span",null,"Grey within ±"+we(s.short(s.overlay.band)),1),w(du,{"model-value":s.overlay.band,min:0,max:Math.min(-s.overlay.lo,s.overlay.hi),step:0,dense:"",dark:"","onUpdate:modelValue":t[15]||(t[15]=c=>Object.assign(s.overlay,{band:c,auto:!1}))},null,8,["model-value","max"])])):Ne("",!0),w(Ht,{modelValue:s.overlay.auto,"onUpdate:modelValue":t[16]||(t[16]=c=>s.overlay.auto=c),dense:"",dark:"",label:"Auto fit"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[68]||(t[68]=[ee("Fit the scale to the scene's size and the view")])),_:1},16)]),_:1},8,["modelValue"])],64)):Ne("",!0)]),_:1}),w(i,{title:"Debug",sub:"",closed:""},{default:P(()=>[L("div",Oz,[L("span",null,[t[70]||(t[70]=ee("Debug view")),w(Ge,at(it(e.TIP)),{default:P(()=>t[69]||(t[69]=[ee("Colour each pixel by how many march steps, or how many shapes and operations, it took to draw")])),_:1},16)]),w(r,{modelValue:s.global_settings.display.debug,"onUpdate:modelValue":t[17]||(t[17]=c=>s.global_settings.display.debug=c),options:s.debugOptions,label:"Debug view"},null,8,["modelValue","options"])])]),_:1})]),_:1}),w(i,{title:"Quality"},{default:P(()=>[L("div",null,[w(u,{"model-value":Math.round(s.HW_SCALING*100),label:"Resolution",unit:"%",min:10,max:100,step:1,"onUpdate:modelValue":t[18]||(t[18]=c=>s.HW_SCALING=c/100)},null,8,["model-value"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[71]||(t[71]=[ee("The least share of the screen's pixels the raymarch draws while the view moves. It draws more as the frame rate allows, and every pixel once the view is still")])),_:1},16)]),L("div",Ez,[L("span",null,[t[73]||(t[73]=ee("Target frame rate")),w(Ge,at(it(e.TIP)),{default:P(()=>t[72]||(t[72]=[ee("The frame rate the raymarch's resolution adapts to hold while the view moves")])),_:1},16)]),w(r,{modelValue:s.global_settings.display.target_fps,"onUpdate:modelValue":t[19]||(t[19]=c=>s.global_settings.display.target_fps=c),options:s.fpsOptions,label:"Target frame rate"},null,8,["modelValue","options"])]),L("div",null,[w(u,{modelValue:s.global_settings.extract.points,"onUpdate:modelValue":t[20]||(t[20]=c=>s.global_settings.extract.points=c),label:"Mesh grid",unit:"³",min:32,max:512,step:16},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[74]||(t[74]=[ee("Cells a side of the grid the mesh is extracted on. Finer catches more detail but takes longer")])),_:1},16)]),w(i,{title:"Mesh",sub:"",closed:""},{default:P(()=>[w(Ht,{modelValue:s.global_settings.extract.fitPoints,"onUpdate:modelValue":t[21]||(t[21]=c=>s.global_settings.extract.fitPoints=c),dense:"",dark:"",label:"Grid from features"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[75]||(t[75]=[ee("Size the grid so the smallest part gets 8 cells across, up to the most below, in place of Mesh grid")])),_:1},16)]),_:1},8,["modelValue"]),s.global_settings.extract.fitPoints?(G(),se("div",qz,[w(u,{modelValue:s.global_settings.extract.most,"onUpdate:modelValue":t[22]||(t[22]=c=>s.global_settings.extract.most=c),label:"Most",unit:"³",min:64,max:4096,step:64},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[76]||(t[76]=[ee("The finest grid a fitted one may reach. Past 512 it is meshed in tiles")])),_:1},16)])):Ne("",!0),L("div",Pz,[L("span",null,[t[78]||(t[78]=ee("Tiles")),w(Ge,at(it(e.TIP)),{default:P(()=>t[77]||(t[77]=[ee("Mesh in tiles of this many cells a side, only where the scene's parts are, those in view first. Tiles join without seams")])),_:1},16)]),w(r,{modelValue:s.global_settings.extract.tileCells,"onUpdate:modelValue":t[23]||(t[23]=c=>s.global_settings.extract.tileCells=c),options:s.tileOptions,label:"Tiles"},null,8,["modelValue","options"])]),w(Ht,{modelValue:s.global_settings.extract.radial,"onUpdate:modelValue":t[24]||(t[24]=c=>s.global_settings.extract.radial=c),dense:"",dark:"",label:"From the view's centre"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[79]||(t[79]=[ee("Tiles in view first, from the centre of the view outward, so the mesh fills in where you look")])),_:1},16)]),_:1},8,["modelValue"]),L("div",$z,[L("span",null,[t[81]||(t[81]=ee("Vertices")),w(Ge,at(it(e.TIP)),{default:P(()=>t[80]||(t[80]=[ee("Mass: the cell's crossings' mean, smooth and fastest, rounds sharp edges. Projected: that moved onto the surface. Regularised: tangent planes drawn toward the mean, keeps edges, fast. QEF: the planes' corner within the cell. Surface: that, smooth parts moved onto the surface; most exact")])),_:1},16)]),w(r,{modelValue:s.global_settings.extract.placement,"onUpdate:modelValue":t[25]||(t[25]=c=>s.global_settings.extract.placement=c),options:s.placementOptions,label:"Vertices"},null,8,["modelValue","options"])]),L("div",Iz,[L("span",null,[t[83]||(t[83]=ee("Normals")),w(Ge,at(it(e.TIP)),{default:P(()=>t[82]||(t[82]=[ee("Analytic: each part's exact gradient, in one evaluation. Differences: four nearby samples")])),_:1},16)]),w(r,{modelValue:s.global_settings.extract.gradient,"onUpdate:modelValue":t[26]||(t[26]=c=>s.global_settings.extract.gradient=c),options:s.gradientOptions,label:"Normals"},null,8,["modelValue","options"])]),L("div",null,[w(u,{modelValue:s.global_settings.extract.simplify.iterations,"onUpdate:modelValue":t[27]||(t[27]=c=>s.global_settings.extract.simplify.iterations=c),label:"Simplify",unit:"rounds",min:0,max:32,step:1},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[84]||(t[84]=[ee("Rounds of edge collapses on the GPU, each merging about a fifth of what may merge. 0 keeps every triangle")])),_:1},16)]),s.global_settings.extract.simplify.iterations?(G(),se("div",Dz,[w(u,{modelValue:s.global_settings.extract.simplify.tolerance,"onUpdate:modelValue":t[28]||(t[28]=c=>s.global_settings.extract.simplify.tolerance=c),label:"Tolerance",unit:"cells",min:.01,max:4,step:.05},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[85]||(t[85]=[ee("How far, in cells, merged vertices may stray from the surface's planes")])),_:1},16)])):Ne("",!0)]),_:1}),w(i,{title:"Raymarch",sub:"",closed:""},{default:P(()=>[L("div",null,[w(u,{modelValue:s.global_settings.display.raymarch.epsilon,"onUpdate:modelValue":t[29]||(t[29]=c=>s.global_settings.display.raymarch.epsilon=c),label:"Epsilon",min:0,max:.1,step:1e-4},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[86]||(t[86]=[ee("How close a ray must get to the surface to count as a hit. Smaller is sharper and slower")])),_:1},16)]),w(Ht,{modelValue:s.global_settings.display.raymarch.adaptive_epsilon,"onUpdate:modelValue":t[30]||(t[30]=c=>s.global_settings.display.raymarch.adaptive_epsilon=c),dense:"",dark:"",label:"Adaptive epsilon"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[87]||(t[87]=[ee("Grow the hit distance with distance from the camera, so each pixel stops at its own size. Faster, and looks the same")])),_:1},16)]),_:1},8,["modelValue"]),L("div",null,[w(u,{modelValue:s.global_settings.display.raymarch.max_steps,"onUpdate:modelValue":t[31]||(t[31]=c=>s.global_settings.display.raymarch.max_steps=c),label:"Max steps",min:1,max:500,step:1},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[88]||(t[88]=[ee("Most steps a ray takes before giving up. Too few leaves holes near edges")])),_:1},16)]),L("div",null,[w(u,{modelValue:s.global_settings.display.raymarch.max_dist,"onUpdate:modelValue":t[32]||(t[32]=c=>s.global_settings.display.raymarch.max_dist=c),label:"Max distance",min:10,max:1e3,step:10},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[89]||(t[89]=[ee("Farthest a ray travels before it counts as a miss")])),_:1},16)]),L("div",null,[w(u,{modelValue:s.global_settings.display.raymarch.relax,"onUpdate:modelValue":t[33]||(t[33]=c=>s.global_settings.display.raymarch.relax=c),label:"Over-relaxation",min:1,max:2,step:.05},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[90]||(t[90]=[ee("Lengthens each march step by this factor, backing off when it overshoots. Above 1 takes fewer steps on smooth shapes")])),_:1},16)]),L("div",null,[w(u,{modelValue:s.global_settings.display.raymarch.ao_samples,"onUpdate:modelValue":t[34]||(t[34]=c=>s.global_settings.display.raymarch.ao_samples=c),label:"Occlusion",min:0,max:32,step:1},null,8,["modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[91]||(t[91]=[ee("Samples used to shade creases darker (ambient occlusion). 0 turns it off")])),_:1},16)])]),_:1})]),_:1}),w(i,{title:"Performance",closed:""},{default:P(()=>[t[101]||(t[101]=L("p",{class:"hint"},"Each speed-up on its own, to see what it does. Stats shows the frame and GPU times.",-1)),w(Ht,{modelValue:s.global_settings.display.optimise.prune,"onUpdate:modelValue":t[35]||(t[35]=c=>s.global_settings.display.optimise.prune=c),dense:"",dark:"",label:"Prune shapes"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[92]||(t[92]=[ee("Divide space into cells, each holding only the shapes near it, so a step evaluates a few shapes rather than all")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.optimise.own,"onUpdate:modelValue":t[36]||(t[36]=c=>s.global_settings.display.optimise.own=c),dense:"",dark:"",label:"Scene shader"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[93]||(t[93]=[ee("Compile a shader for this scene's structure, rather than interpreting the scene's program each step")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.optimise.dynamic,"onUpdate:modelValue":t[37]||(t[37]=c=>s.global_settings.display.optimise.dynamic=c),dense:"",dark:"",label:"Dynamic resolution"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[94]||(t[94]=[ee("March fewer pixels while the view moves, as many as the target frame rate allows, and every pixel once it is still")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.optimise.temporal,"onUpdate:modelValue":t[38]||(t[38]=c=>s.global_settings.display.optimise.temporal=c),dense:"",dark:"",label:"Temporal upscaling",disable:!s.global_settings.display.optimise.dynamic},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[95]||(t[95]=[ee("While the view moves, shift each frame's smaller march within its pixels and keep what earlier frames saw, moved to where it is now, so detail builds up over frames")])),_:1},16)]),_:1},8,["modelValue","disable"]),w(Ht,{modelValue:s.global_settings.display.optimise.edges,"onUpdate:modelValue":t[39]||(t[39]=c=>s.global_settings.display.optimise.edges=c),dense:"",dark:"",label:"Sharp edges while moving",disable:!s.global_settings.display.optimise.dynamic},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[96]||(t[96]=[ee("March the pixels along edges again at full resolution while the view moves, when the frame has room for it")])),_:1},16)]),_:1},8,["modelValue","disable"]),w(Ht,{modelValue:s.global_settings.display.optimise.warm,"onUpdate:modelValue":t[40]||(t[40]=c=>s.global_settings.display.optimise.warm=c),dense:"",dark:"",label:"Warm-start edges"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[97]||(t[97]=[ee("Start each edge ray just short of the nearest depth its neighbours found, not at the camera")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.optimise.ao,"onUpdate:modelValue":t[41]||(t[41]=c=>s.global_settings.display.optimise.ao=c),dense:"",dark:"",label:"Light occlusion while moving",disable:!s.global_settings.display.optimise.dynamic},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[98]||(t[98]=[ee("While the view moves, take a quarter of the occlusion's samples, each standing for the four around it, and all of them once it is still")])),_:1},16)]),_:1},8,["modelValue","disable"]),w(Ht,{modelValue:s.global_settings.display.optimise.volume,"onUpdate:modelValue":t[42]||(t[42]=c=>s.global_settings.display.optimise.volume=c),dense:"",dark:"",label:"Volume cache"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[99]||(t[99]=[ee("Once an edit settles, bake the scene's distance into a grid and march the grid, keeping the scene's own normals and colours: a big scene costs nearly as a small one")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.optimise.refine,"onUpdate:modelValue":t[43]||(t[43]=c=>s.global_settings.display.optimise.refine=c),dense:"",dark:"",label:"Refine when still"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[100]||(t[100]=[ee("Once the view is still, sample the edges again over a few frames, so they are smooth")])),_:1},16)]),_:1},8,["modelValue"])]),_:1}),w(i,{title:"Interface",closed:""},{default:P(()=>[w(Ht,{modelValue:s.global_settings.display.low_latency,"onUpdate:modelValue":t[44]||(t[44]=c=>s.global_settings.display.low_latency=c),dense:"",dark:"",label:"Low latency (may tear)"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[102]||(t[102]=[ee("Show each frame without the browser compositing it first: input shows sooner, but a frame can tear. WebGL only")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.render_only_on_change,"onUpdate:modelValue":t[45]||(t[45]=c=>s.global_settings.display.render_only_on_change=c),dense:"",dark:"",label:"Render only on change"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[103]||(t[103]=[ee("Draw only after an edit or a camera move, saving power while nothing changes")])),_:1},16)]),_:1},8,["modelValue"]),w(Ht,{modelValue:s.global_settings.display.disable_animations,"onUpdate:modelValue":t[46]||(t[46]=c=>s.global_settings.display.disable_animations=c),dense:"",dark:"",label:"No animations"},{default:P(()=>[w(Ge,at(it(e.TIP)),{default:P(()=>t[104]||(t[104]=[ee("Turn off the interface's transitions")])),_:1},16)]),_:1},8,["modelValue"]),L("div",Bz,[w(r,{"model-value":e.droppedModel,options:s.droppedOptions,label:"Dropped model","onUpdate:modelValue":s.setDropped},null,8,["model-value","options","onUpdate:modelValue"]),w(Ge,at(it(e.TIP)),{default:P(()=>t[105]||(t[105]=[ee("Where a .glb or .gltf dropped on the editor goes: asked each time, added to this scene, or opened as a new scene")])),_:1},16)])]),_:1})]),_:1})])}const Fz=$t(yz,[["render",Nz],["__scopeId","data-v-3866b79e"]]),Vz={class:"side-layout"},Lz={class:"side-main"},Gz={__name:"SidePane",props:{open:{type:Boolean,default:!0},storageKey:{type:String,default:"side-pane-width"},min:{type:Number,default:200},max:{type:Number,default:560}},setup(e){const t=e,n=r=>Math.min(t.max,Math.max(t.min,r)),o=ae(n(gt.prefs.get(t.storageKey,Number(localStorage.getItem(t.storageKey)))||280)),a=ae(!1);Ce(o,r=>gt.prefs.set(t.storageKey,r));function s(r){const i=o.value-r.clientX;a.value=!0,r.target.setPointerCapture(r.pointerId);const l=c=>o.value=n(i+c.clientX),u=()=>{a.value=!1,r.target.removeEventListener("pointermove",l)};r.target.addEventListener("pointermove",l),r.target.addEventListener("pointerup",u,{once:!0})}return(r,i)=>(G(),se("div",Vz,[L("div",{class:Rt(["side-pane",{dragging:a.value}]),style:on({width:`${e.open?o.value:0}px`})},[L("div",{class:"side-content",style:on({width:`${o.value}px`})},[cr(r.$slots,"pane",{},void 0)],4)],6),et(L("div",{class:"side-handle",onPointerdown:s},null,544),[[ma,e.open]]),L("div",Lz,[cr(r.$slots,"default",{},void 0)])]))}},Uz=$t(Gz,[["__scopeId","data-v-7fc888f8"]]),jz={class:"mobile-sheet column no-wrap","data-mobile-sheet":""},Wz={class:"sheet-head row items-center no-wrap"},Hz={class:"tab"},Kz={class:"tab"},Xz={class:"tab"},Yz={class:"sheet-body col"},Qz={id:"sheet-tree",class:"fit"},Zz={id:"sheet-props",class:"fit"},Jz={class:"fit"},eT={__name:"MobileSheet",props:{open:Boolean,tab:{type:String,default:"tree"}},emits:["update:open","update:tab"],setup(e){return(t,n)=>et((G(),se("div",jz,[L("div",Wz,[w(j0,{"model-value":e.tab,dense:"",dark:"","inline-label":"","no-caps":"",class:"col","active-color":"primary","indicator-color":"primary","onUpdate:modelValue":n[0]||(n[0]=o=>t.$emit("update:tab",o))},{default:P(()=>[w(tr,{name:"tree","no-caps":""},{default:P(()=>[L("span",Hz,[w(Q(_v),{size:16}),n[2]||(n[2]=ee("Scene"))])]),_:1}),w(tr,{name:"props","no-caps":""},{default:P(()=>[L("span",Kz,[w(Q(kv),{size:16}),n[3]||(n[3]=ee("Properties"))])]),_:1}),w(tr,{name:"settings","no-caps":""},{default:P(()=>[L("span",Xz,[w(Q(Sv),{size:16}),n[4]||(n[4]=ee("Settings"))])]),_:1})]),_:1},8,["model-value"]),w(We,{flat:"",round:"",dark:"","aria-label":"Close",onClick:n[1]||(n[1]=o=>t.$emit("update:open",!1))},{default:P(()=>[w(Q(cb),{size:20})]),_:1})]),L("div",Yz,[et(L("div",Qz,null,512),[[ma,e.tab==="tree"]]),et(L("div",Zz,null,512),[[ma,e.tab==="props"]]),et(L("div",Jz,[cr(t.$slots,"settings",{},void 0)],512),[[ma,e.tab==="settings"]])])],512)),[[ma,e.open]])}},tT=$t(eT,[["__scopeId","data-v-691dfb00"]]);function nT(e){return l2()?(c2(e),!0):!1}const Nf=new WeakMap,oT=(...e)=>{var t;const n=e[0],o=(t=wt())==null?void 0:t.proxy;if(o==null&&!Ym())throw new Error("injectLocal must be called in setup");return o&&Nf.has(o)&&n in Nf.get(o)?Nf.get(o)[n]:Bt(...e)},aT=typeof window<"u"&&typeof document<"u";typeof WorkerGlobalScope<"u"&&globalThis instanceof WorkerGlobalScope;const sT=Object.prototype.toString,rT=e=>sT.call(e)==="[object Object]";function cm(e){return e.endsWith("rem")?Number.parseFloat(e)*16:Number.parseFloat(e)}function Ff(e){return Array.isArray(e)?e:[e]}function iT(e,t,n){return Ce(e,t,{...n,immediate:!0})}const xh=aT?window:void 0;function lT(e){var t;const n=Qr(e);return(t=n?.$el)!=null?t:n}function Pg(...e){const t=[],n=()=>{t.forEach(i=>i()),t.length=0},o=(i,l,u,c)=>(i.addEventListener(l,u,c),()=>i.removeEventListener(l,u,c)),a=I(()=>{const i=Ff(Qr(e[0])).filter(l=>l!=null);return i.every(l=>typeof l!="string")?i:void 0}),s=iT(()=>{var i,l;return[(l=(i=a.value)==null?void 0:i.map(u=>lT(u)))!=null?l:[xh].filter(u=>u!=null),Ff(Qr(a.value?e[1]:e[0])),Ff(Q(a.value?e[2]:e[1])),Qr(a.value?e[3]:e[2])]},([i,l,u,c])=>{if(n(),!i?.length||!l?.length||!u?.length)return;const d=rT(c)?{...c}:c;t.push(...i.flatMap(h=>l.flatMap(f=>u.map(p=>o(h,f,p,d)))))},{flush:"post"}),r=()=>{s(),n()};return nT(n),r}function cT(){const e=go(!1),t=wt();return t&&no(()=>{e.value=!0},t),e}function $g(e){const t=cT();return I(()=>(t.value,!!e()))}const uT=Symbol("vueuse-ssr-width");function dT(){const e=Ym()?oT(uT,null):null;return typeof e=="number"?e:void 0}function Ig(e,t={}){const{window:n=xh,ssrWidth:o=dT()}=t,a=$g(()=>n&&"matchMedia"in n&&typeof n.matchMedia=="function"),s=go(typeof o=="number"),r=go(),i=go(!1),l=u=>{i.value=u.matches};return u2(()=>{if(s.value){s.value=!a.value;const u=Qr(e).split(",");i.value=u.some(c=>{const d=c.includes("not all"),h=c.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),f=c.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);let p=!!(h||f);return h&&p&&(p=o>=cm(h[1])),f&&p&&(p=o<=cm(f[1])),d?!p:p});return}a.value&&(r.value=n.matchMedia(Qr(e)),i.value=r.value.matches)}),Pg(r,"change",l,{passive:!0}),I(()=>i.value)}function fT(e={}){const{window:t=xh}=e,n=$g(()=>t&&"screen"in t&&"orientation"in t.screen),o=n.value?t.screen.orientation:{},a=ae(o.type),s=go(o.angle||0);return n.value&&Pg(t,"orientationchange",()=>{a.value=o.type,s.value=o.angle},{passive:!0}),{isSupported:n,orientation:a,angle:s,lockOrientation:l=>n.value&&typeof o.lock=="function"?o.lock(l):Promise.reject(new Error("Not supported")),unlockOrientation:()=>{n.value&&typeof o.unlock=="function"&&o.unlock()}}}const hT=["data-example","onClick"],pT=["src","onError"],mT={key:1,class:"blank"},vT={__name:"ExamplesGallery",props:{dense:Boolean},emits:["pick"],setup(e,{emit:t}){const n=t,o=Ks(new Set);return(a,s)=>(G(),se("div",{class:Rt(["gallery",{dense:e.dense}]),"data-examples":""},[(G(!0),se(Xe,null,ht(Q(b2),r=>(G(),se("button",{key:r.key,class:"example","data-example":r.key,onClick:i=>n("pick",r.key)},[o.has(r.key)?(G(),se("span",mT,[w(Q(i0),{size:28})])):(G(),se("img",{key:0,src:r.picture,alt:"",loading:"lazy",onError:i=>o.add(r.key)},null,40,pT)),L("span",null,we(r.title),1)],8,hT))),128))],2))}},_h=$t(vT,[["__scopeId","data-v-ce60b9b2"]]);function fs(e){if(!e)return"never";const t=new Date(e);return new Date().toDateString()===t.toDateString()?t.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):t.toLocaleString([],{dateStyle:"medium",timeStyle:"short"})}const gT=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],yT=new Intl.RelativeTimeFormat([],{numeric:"auto"});function fu(e){if(!e)return"never";const t=Date.now()-e,[n,o]=gT.find(([,a])=>t>=a)??[];return n?yT.format(-Math.floor(t/o),n):"just now"}const wh={"in-sync":{icon:ub,color:"var(--q-positive)",text:"Synced"},syncing:{icon:up,color:"var(--q-primary)",text:"Syncing",spin:!0},behind:{icon:up,color:"#9aa0a6",text:"Waiting to sync"},conflict:{icon:Gb,color:"var(--q-warning)",text:"Conflict"},"needs-permission":{icon:wb,color:"var(--q-warning)",text:"Needs permission"},unavailable:{icon:kb,color:"var(--q-negative)",text:"Unavailable"}},S0={browser:{icon:xv,label:"Browser storage"},folder:{icon:eh,label:"Folder on disk"},memory:{icon:Ab,label:"Memory only"}},bT={saved:"Saved",unsaved:"Unsaved",saving:"Saving",error:"Not saved"},xT={__name:"FileMenu",setup(e){const t=Ig("(max-width: 900px)"),n=ae(null),o=I(()=>[...ze.value.projects].sort((i,l)=>(l.saved??0)-(i.saved??0)).slice(0,10)),a=i=>Object.assign(Vt,{dialog:!0,tab:i}),s=i=>i().catch(()=>{});async function r(i){const l=i.target.files?.[0];i.target.value="";const u=l&&await Zm(l);u&&await s(()=>Jr(u,l.name.replace(/(\.project)?\.json$/i,"")))}return(i,l)=>(G(),Se(nr,{dense:"",class:"file-menu","data-file-menu":""},{default:P(()=>[et((G(),Se(At,{clickable:"",onClick:l[0]||(l[0]=u=>s(()=>Q(Jr)()))},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(gb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[10]||(l[10]=[ee("New")])),_:1})]),_:1})),[[bt]]),Q(t)?et((G(),Se(At,{key:0,clickable:"","data-new-from-example":"",onClick:l[1]||(l[1]=u=>Q(Vt).examples=!0)},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(cp),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[11]||(l[11]=[ee("New from Example…")])),_:1})]),_:1})),[[bt]]):(G(),Se(At,{key:1,clickable:"","data-new-from-example":""},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(cp),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[12]||(l[12]=[ee("New from Example")])),_:1}),w(Ue,{side:""},{default:P(()=>[w(Q(r0),{size:16})]),_:1}),w(Zo,{anchor:"top end",self:"top start",fit:!1},{default:P(()=>[et(w(_h,{dense:"",onPick:l[2]||(l[2]=u=>s(()=>Q(Jr)(u)))},null,512),[[bt]])]),_:1})]),_:1})),et((G(),Se(At,{clickable:"",onClick:l[3]||(l[3]=u=>n.value.click())},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(Sb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[13]||(l[13]=[ee("Open File…")])),_:1})]),_:1})),[[bt]]),w(At,{clickable:"",disable:!Q(ze).projects.length},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(Mb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[14]||(l[14]=[ee("Open Project")])),_:1}),w(Ue,{side:""},{default:P(()=>[w(Q(r0),{size:16})]),_:1}),w(Zo,{anchor:"top end",self:"top start"},{default:P(()=>[w(nr,{dense:"",style:{"min-width":"200px"}},{default:P(()=>[(G(!0),se(Xe,null,ht(o.value,u=>et((G(),Se(At,{key:u.id,clickable:"",active:u.id===Q(ze).project?.id,onClick:c=>s(()=>Q(I0)(u.id))},{default:P(()=>[w(Ue,null,{default:P(()=>[ee(we(u.name),1)]),_:2},1024),w(Ue,{side:"",class:"text-caption"},{default:P(()=>[ee(we(Q(fs)(u.saved)),1)]),_:2},1024)]),_:2},1032,["active","onClick"])),[[bt]])),128))]),_:1})]),_:1})]),_:1},8,["disable"]),w(Ga),et((G(),Se(At,{clickable:"",disable:Q(ze).readOnly,onClick:l[4]||(l[4]=u=>s(Q(D0)))},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(Fb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[15]||(l[15]=[ee("Save")])),_:1}),w(Ue,{side:"",class:"text-caption"},{default:P(()=>l[16]||(l[16]=[ee("Ctrl S")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"",onClick:l[5]||(l[5]=u=>Q(Vt).saveAs=!0)},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(Nb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[17]||(l[17]=[ee("Save As…")])),_:1}),w(Ue,{side:"",class:"text-caption"},{default:P(()=>l[18]||(l[18]=[ee("Shift Ctrl S")])),_:1})]),_:1})),[[bt]]),et((G(),Se(At,{clickable:"",disable:Q(ze).untitled||Q(ze).save!=="unsaved",onClick:l[6]||(l[6]=u=>s(Q(x2)))},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(Bb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[19]||(l[19]=[ee("Revert")])),_:1})]),_:1},8,["disable"])),[[bt]]),et((G(),Se(At,{clickable:"","data-export":"",onClick:l[7]||(l[7]=u=>Q(Vt).exporting=!0)},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(fb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[20]||(l[20]=[ee("Export Code…")])),_:1})]),_:1})),[[bt]]),w(Ga),et((G(),Se(At,{clickable:"",onClick:l[8]||(l[8]=u=>a("projects"))},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(xb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[21]||(l[21]=[ee("Projects…")])),_:1})]),_:1})),[[bt]]),et((G(),Se(At,{clickable:"",onClick:l[9]||(l[9]=u=>a("storage"))},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(Q(pb),{size:16})]),_:1}),w(Ue,null,{default:P(()=>l[22]||(l[22]=[ee("Storage…")])),_:1})]),_:1})),[[bt]]),cr(i.$slots,"default",{},void 0,!0),L("input",{ref_key:"picker",ref:n,type:"file",accept:".json,application/json",hidden:"",onChange:r},null,544)]),_:3}))}},_T=$t(xT,[["__scopeId","data-v-2a46e9a6"]]),wT={key:0,class:"label"},ST={__name:"ShadingSwitch",props:{labelled:Boolean},setup(e){const t=Bt("global_settings"),n=I(()=>t.value.display),o=[{value:"wireframe",label:"Wireframe",hint:"contours",icon:Z0},{value:"solid",label:"Solid",hint:"shapes on a neutral grid",icon:J0},{value:"rendered",label:"Rendered",hint:"lit by the World",icon:th}];return(a,s)=>(G(),Se(lg,{flat:"",class:Rt(["shading",{labelled:e.labelled}]),"data-shading":""},{default:P(()=>[(G(),se(Xe,null,ht(o,r=>w(We,{key:r.value,flat:"",dense:"","no-caps":"",class:Rt({on:(n.value.shading??"solid")===r.value}),"aria-label":r.label,"data-shading-mode":r.value,onClick:i=>n.value.shading=r.value},{default:P(()=>[(G(),Se(Ao(r.icon),{size:18})),e.labelled?(G(),se("span",wT,we(r.label),1)):Ne("",!0),e.labelled?Ne("",!0):(G(),Se(Ge,{key:1,delay:400},{default:P(()=>[ee(we(r.label)+": "+we(r.hint)+" (Z for the pie)",1)]),_:2},1024))]),_:2},1032,["class","aria-label","data-shading-mode","onClick"])),64))]),_:1},8,["class"]))}},kT=$t(ST,[["__scopeId","data-v-667c1fb3"]]),zT={class:"toolbar-room"},TT={class:"viewport-toolbar","data-viewport-toolbar":""},MT={class:"group",role:"radiogroup","aria-label":"Tool"},CT={class:"group"},RT={class:"group"},AT={__name:"ViewportToolbar",setup(e){const t=Bt("viewport"),n=Bt("state"),o=()=>t.frame(n.value.selected_shape_id),a=Bt("global_settings"),s=I(()=>({wireframe:Z0,rendered:th})[a.value.display.shading]??J0),r=[{value:"move",label:"Move",does:"moves it",icon:qb},{value:"rotate",label:"Rotate",does:"turns it",icon:Db},{value:"scale",label:"Scale",does:"scales it",icon:Vb}];return(i,l)=>(G(),se("div",zT,[L("div",TT,[L("div",MT,[(G(),se(Xe,null,ht(r,u=>w(We,{key:u.value,flat:"",class:Rt({on:Q(t).tool===u.value}),role:"radio","aria-checked":Q(t).tool===u.value,"aria-label":u.label,"data-tool":u.value,onClick:c=>Q(t).tool=u.value},{default:P(()=>[(G(),Se(Ao(u.icon),{size:20})),w(Ge,{delay:400},{default:P(()=>[ee(we(u.label)+": a drag on the selection "+we(u.does),1)]),_:2},1024)]),_:2},1032,["class","aria-checked","aria-label","data-tool","onClick"])),64))]),L("div",CT,[w(We,{flat:"","aria-label":"Frame","data-frame":"",onClick:o},{default:P(()=>[w(Q(_b),{size:20})]),_:1}),w(We,{flat:"","aria-label":"Undo","data-undo":"",onClick:l[0]||(l[0]=u=>Q(t).undo())},{default:P(()=>[w(Q(Tv),{size:20})]),_:1}),w(We,{flat:"","aria-label":"Redo","data-redo":"",onClick:l[1]||(l[1]=u=>Q(t).redo())},{default:P(()=>[w(Q(wv),{size:20})]),_:1})]),L("div",RT,[w(We,{flat:"","aria-label":"Shading","data-shading-menu":""},{default:P(()=>[(G(),Se(Ao(s.value),{size:20})),w(Zo,{anchor:"top right",self:"bottom right",offset:[0,8]},{default:P(()=>[et(w(kT,{labelled:""},null,512),[[bt]])]),_:1})]),_:1})])])]))}},OT=$t(AT,[["__scopeId","data-v-44b3a5b8"]]),ET={class:"text-subtitle2"},qT={class:"text-caption dim"},PT={key:0,class:"text-warning"},$T={key:1},IT={key:2,class:"text-warning q-mt-xs"},DT={key:3,class:"text-negative q-mt-xs"},BT={__name:"StorageDetails",setup(e){const t=I(()=>{const{backend:r,folder:i,untitled:l}=ze.value;return l?"Not saved yet: edits are kept for recovery until Save asks where":r==="folder"?`In this browser's storage, synced with the folder "${i.name}"`:r==="memory"?"In memory only: lost when the tab closes":"In this browser's storage"}),n=I(()=>{const{save:r,savedAt:i,keptAt:l}=ze.value;return ze.value.untitled?l?`Recovery kept at ${fs(l)}`:"No edits yet":r==="unsaved"?l?`Unsaved edits, kept for recovery at ${fs(l)}`:"Unsaved edits":r==="saving"?"Saving":r==="error"?"The last save failed":`Saved at ${fs(i)}`}),o=I(()=>{const{sync:r,syncedAt:i,folder:l}=ze.value;return r==="needs-permission"?`The browser asks again before using "${l.name}"`:r==="conflict"?"Changed in both places: Storage shows the choices":`${wh[r]?.text??r}, last at ${fs(i)}`}),a=r=>Object.assign(Vt,{dialog:!0,tab:r}),s=r=>r().catch(()=>{});return(r,i)=>(G(),Se(Co,{class:"storage-details","data-storage-details":""},{default:P(()=>[w(cn,{class:"q-pb-sm"},{default:P(()=>[L("div",ET,we(Q(ze).project?.name??(Q(ze).untitled?"Untitled":"No project open")),1),L("div",qT,we(t.value),1)]),_:1}),w(cn,{class:"q-py-none text-body2"},{default:P(()=>[Q(ze).readOnly?(G(),se("div",PT,"Open in another tab: changes here are not kept.")):Ne("",!0),L("div",null,we(n.value),1),Q(ze).folder?(G(),se("div",$T,we(o.value),1)):Ne("",!0),Q(ze).warning?(G(),se("div",IT,we(Q(ze).warning),1)):Ne("",!0),Q(ze).error?(G(),se("div",DT,we(Q(ze).error),1)):Ne("",!0)]),_:1}),w(va,{align:"right"},{default:P(()=>[Q(ze).sync==="needs-permission"?(G(),Se(We,{key:0,flat:"",dense:"","no-caps":"",color:"warning",label:"Allow folder",onClick:i[0]||(i[0]=l=>s(Q(gt).allowFolder))})):Ne("",!0),Q(ze).folder&&Q(ze).sync!=="needs-permission"?(G(),Se(We,{key:1,flat:"",dense:"","no-caps":"",label:"Sync now",onClick:i[1]||(i[1]=l=>s(Q(gt).syncNow))})):Ne("",!0),w(We,{flat:"",dense:"","no-caps":"",label:"Save",disable:Q(ze).save==="saved"&&!Q(ze).untitled||Q(ze).readOnly,onClick:i[2]||(i[2]=l=>s(Q(D0)))},{default:P(()=>[w(Ge,null,{default:P(()=>i[5]||(i[5]=[ee("Ctrl+S")])),_:1})]),_:1},8,["disable"]),et(w(We,{flat:"",dense:"","no-caps":"",label:"Projects",onClick:i[3]||(i[3]=l=>a("projects"))},null,512),[[bt]]),et(w(We,{flat:"",dense:"","no-caps":"",label:"Storage",onClick:i[4]||(i[4]=l=>a("storage"))},null,512),[[bt]])]),_:1})]),_:1}))}},um=$t(BT,[["__scopeId","data-v-0d8f4963"]]);function kl(e,t=new WeakMap){if(Object(e)!==e)return e;if(t.has(e))return t.get(e);const n=e instanceof Date?new Date(e):e instanceof RegExp?new RegExp(e.source,e.flags):e instanceof Set?new Set:e instanceof Map?new Map:typeof e.constructor!="function"?Object.create(null):e.prototype!==void 0&&typeof e.prototype.constructor=="function"?e:new e.constructor;if(typeof e.constructor=="function"&&typeof e.valueOf=="function"){const o=e.valueOf();if(Object(o)!==o){const a=new e.constructor(o);return t.set(e,a),a}}return t.set(e,n),e instanceof Set?e.forEach(o=>{n.add(kl(o,t))}):e instanceof Map&&e.forEach((o,a)=>{n.set(a,kl(o,t))}),Object.assign(n,...Object.keys(e).map(o=>({[o]:kl(e[o],t)})))}const NT=Pt({name:"QPopupEdit",props:{modelValue:{required:!0},title:String,buttons:Boolean,labelSet:String,labelCancel:String,color:{type:String,default:"primary"},validate:{type:Function,default:()=>!0},autoSave:Boolean,cover:{type:Boolean,default:!0},disable:Boolean},emits:["update:modelValue","save","cancel","beforeShow","show","beforeHide","hide"],setup(e,{slots:t,emit:n}){const{proxy:o}=wt(),{$q:a}=o,s=ae(null),r=ae(""),i=ae("");let l=!1;const u=I(()=>yu({initialValue:r.value,validate:e.validate,set:c,cancel:d,updatePosition:h},"value",()=>i.value,k=>{i.value=k}));function c(){e.validate(i.value)!==!1&&(f()===!0&&(n("save",i.value,r.value),n("update:modelValue",i.value)),p())}function d(){f()===!0&&n("cancel",i.value,r.value),p()}function h(){Kt(()=>{s.value.updatePosition()})}function f(){return Gr(i.value,r.value)===!1}function p(){l=!0,s.value.hide()}function v(){l=!1,r.value=kl(e.modelValue),i.value=kl(e.modelValue),n("beforeShow")}function m(){n("show")}function g(){l===!1&&f()===!0&&(e.autoSave===!0&&e.validate(i.value)===!0?(n("save",i.value,r.value),n("update:modelValue",i.value)):n("cancel",i.value,r.value)),n("beforeHide")}function x(){n("hide")}function _(){const k=t.default!==void 0?[].concat(t.default(u.value)):[];return e.title&&k.unshift(oe("div",{class:"q-dialog__title q-mt-sm q-mb-sm"},e.title)),e.buttons===!0&&k.push(oe("div",{class:"q-popup-edit__buttons row justify-center no-wrap"},[oe(We,{flat:!0,color:e.color,label:e.labelCancel||a.lang.label.cancel,onClick:d}),oe(We,{flat:!0,color:e.color,label:e.labelSet||a.lang.label.set,onClick:c})])),k}return Object.assign(o,{set:c,cancel:d,show(k){s.value?.show(k)},hide(k){s.value?.hide(k)},updatePosition:h}),()=>{if(e.disable!==!0)return oe(Zo,{ref:s,class:"q-popup-edit",cover:e.cover,onBeforeShow:v,onShow:m,onBeforeHide:g,onHide:x,onEscapeKey:d},_)}}}),FT=()=>oe("svg",{key:"svg",class:"q-radio__bg absolute non-selectable",viewBox:"0 0 24 24"},[oe("path",{d:"M12,22a10,10 0 0 1 -10,-10a10,10 0 0 1 10,-10a10,10 0 0 1 10,10a10,10 0 0 1 -10,10m0,-22a12,12 0 0 0 -12,12a12,12 0 0 0 12,12a12,12 0 0 0 12,-12a12,12 0 0 0 -12,-12"}),oe("path",{class:"q-radio__check",d:"M12,6a6,6 0 0 0 -6,6a6,6 0 0 0 6,6a6,6 0 0 0 6,-6a6,6 0 0 0 -6,-6"})]),VT=Pt({name:"QRadio",props:{...oo,...O0,...mi,modelValue:{required:!0},val:{required:!0},label:String,leftLabel:Boolean,checkedIcon:String,uncheckedIcon:String,color:String,keepColor:Boolean,dense:Boolean,disable:Boolean,tabindex:[String,Number]},emits:["update:modelValue"],setup(e,{slots:t,emit:n}){const{proxy:o}=wt(),a=ao(e,o.$q),s=E0(e,ug),r=ae(null),{refocusTargetEl:i,refocusTarget:l}=cg(e,r),u=I(()=>us(e.modelValue)===us(e.val)),c=I(()=>"q-radio cursor-pointer no-outline row inline no-wrap items-center"+(e.disable===!0?" disabled":"")+(a.value===!0?" q-radio--dark":"")+(e.dense===!0?" q-radio--dense":"")+(e.leftLabel===!0?" reverse":"")),d=I(()=>{const k=e.color!==void 0&&(e.keepColor===!0||u.value===!0)?` text-${e.color}`:"";return`q-radio__inner relative-position q-radio__inner--${u.value===!0?"truthy":"falsy"}${k}`}),h=I(()=>(u.value===!0?e.checkedIcon:e.uncheckedIcon)||null),f=I(()=>e.disable===!0?-1:e.tabindex||0),p=I(()=>{const k={type:"radio"};return e.name!==void 0&&Object.assign(k,{".checked":u.value===!0,"^checked":u.value===!0?"checked":void 0,name:e.name,value:e.val}),k}),v=_u(p);function m(k){k!==void 0&&(un(k),l(k)),e.disable!==!0&&u.value!==!0&&n("update:modelValue",e.val,k)}function g(k){(k.keyCode===13||k.keyCode===32)&&un(k)}function x(k){(k.keyCode===13||k.keyCode===32)&&m(k)}Object.assign(o,{set:m});const _=FT();return()=>{const k=h.value!==null?[oe("div",{key:"icon",class:"q-radio__icon-container absolute-full flex flex-center no-wrap"},[oe(Bn,{class:"q-radio__icon",name:h.value})])]:[_];e.disable!==!0&&v(k,"unshift"," q-radio__native q-ma-none q-pa-none");const b=[oe("div",{class:d.value,style:s.value,"aria-hidden":"true"},k)];i.value!==null&&b.push(i.value);const z=e.label!==void 0?mr(t.default,[e.label]):Yt(t.default);return z!==void 0&&b.push(oe("div",{class:"q-radio__label q-anchor--skip"},z)),oe("div",{ref:r,class:c.value,tabindex:f.value,role:"radio","aria-label":e.label,"aria-checked":u.value===!0?"true":"false","aria-disabled":e.disable===!0?"true":void 0,onClick:m,onKeydown:g,onKeyup:x},b)}}}),LT=()=>oe("div",{key:"svg",class:"q-checkbox__bg absolute"},[oe("svg",{class:"q-checkbox__svg fit absolute-full",viewBox:"0 0 24 24"},[oe("path",{class:"q-checkbox__truthy",fill:"none",d:"M1.73,12.91 8.1,19.28 22.79,4.59"}),oe("path",{class:"q-checkbox__indet",d:"M4,14H20V10H4"})])]),Sh=Pt({name:"QCheckbox",props:dg,emits:fg,setup(e){const t=LT();function n(o,a){const s=I(()=>(o.value===!0?e.checkedIcon:a.value===!0?e.indeterminateIcon:e.uncheckedIcon)||null);return()=>s.value!==null?[oe("div",{key:"icon",class:"q-checkbox__icon-container absolute-full flex flex-center no-wrap"},[oe(Bn,{class:"q-checkbox__icon",name:s.value})])]:[t]}return hg("checkbox",n)}}),Dg={radio:VT,checkbox:Sh,toggle:Ht},GT=Object.keys(Dg);function Vf(e,t){if(typeof e=="function")return e;const n=e!==void 0?e:t;return o=>o[n]}const UT=Pt({name:"QOptionGroup",props:{...oo,modelValue:{required:!0},options:{type:Array,validator:e=>e.every(Ec),default:()=>[]},optionValue:[Function,String],optionLabel:[Function,String],optionDisable:[Function,String],name:String,type:{type:String,default:"radio",validator:e=>GT.includes(e)},color:String,keepColor:Boolean,dense:Boolean,size:String,leftLabel:Boolean,inline:Boolean,disable:Boolean},emits:["update:modelValue"],setup(e,{emit:t,slots:n}){const{proxy:{$q:o}}=wt(),a=Array.isArray(e.modelValue);e.type==="radio"?a===!0&&console.error("q-option-group: model should not be array"):a===!1&&console.error("q-option-group: model should be array in your case");const s=ao(e,o),r=I(()=>Dg[e.type]),i=I(()=>Vf(e.optionValue,"value")),l=I(()=>Vf(e.optionLabel,"label")),u=I(()=>Vf(e.optionDisable,"disable")),c=I(()=>e.options.map(p=>({val:i.value(p),name:p.name===void 0?e.name:p.name,disable:e.disable||u.value(p),leftLabel:p.leftLabel===void 0?e.leftLabel:p.leftLabel,color:p.color===void 0?e.color:p.color,checkedIcon:p.checkedIcon,uncheckedIcon:p.uncheckedIcon,dark:p.dark===void 0?s.value:p.dark,size:p.size===void 0?e.size:p.size,dense:e.dense,keepColor:p.keepColor===void 0?e.keepColor:p.keepColor}))),d=I(()=>"q-option-group q-gutter-x-sm"+(e.inline===!0?" q-option-group--inline":"")),h=I(()=>{const p={role:"group"};return e.type==="radio"&&(p.role="radiogroup",e.disable===!0&&(p["aria-disabled"]="true")),p});function f(p){t("update:modelValue",p)}return()=>oe("div",{class:d.value,...h.value},e.options.map((p,v)=>{const m=n["label-"+v]!==void 0?()=>n["label-"+v](p):n.label!==void 0?()=>n.label(p):void 0;return oe("div",[oe(r.value,{label:m===void 0?l.value(p):null,modelValue:e.modelValue,"onUpdate:modelValue":f,...c.value[v]},m)])}))}}),jT=Pt({name:"QBanner",props:{...oo,inlineActions:Boolean,dense:Boolean,rounded:Boolean},setup(e,{slots:t}){const{proxy:{$q:n}}=wt(),o=ao(e,n),a=I(()=>"q-banner row items-center"+(e.dense===!0?" q-banner--dense":"")+(o.value===!0?" q-banner--dark q-dark":"")+(e.rounded===!0?" rounded-borders":"")),s=I(()=>`q-banner__actions row items-center justify-end col-${e.inlineActions===!0?"auto":"all"}`);return()=>{const r=[oe("div",{class:"q-banner__avatar col-auto row items-center self-start"},Yt(t.avatar)),oe("div",{class:"q-banner__content col text-body2"},Yt(t.default))],i=Yt(t.action);return i!==void 0&&r.push(oe("div",{class:s.value},i)),oe("div",{class:a.value+(e.inlineActions===!1&&i!==void 0?" q-banner--top-padding":""),role:"alert"},r)}}}),WT={key:0,class:"text-caption dim q-mt-xs"},HT={class:"row no-wrap"},KT={class:"text-caption dim"},XT={key:0,class:"text-caption dim q-mt-sm"},YT=["src"],QT={key:0,class:"text-caption dim q-ml-lg"},ZT={key:1,class:"text-caption text-warning q-mt-sm"},JT={class:"q-ml-sm col"},eM={class:"text-body2"},tM={class:"text-caption dim"},nM={class:"col"},oM={key:3,class:"text-caption text-negative q-mt-sm"},aM={class:"row items-center"},sM={class:"q-my-sm"},rM={key:0},iM={__name:"ProjectsDialog",setup(e){const t=ae(null),n=ae(!1),o=c=>c().catch(()=>{}),a=[{label:`${S0.browser.label}: kept in this browser, offline`,value:"browser"},{label:`${S0.folder.label}: synced with a folder you pick`,value:"folder",disable:!ze.value.folderSupported}],s=c=>o(c==="folder"?gt.linkFolder:gt.unlinkFolder),r=c=>{Vt.dialog=!1,o(()=>Jr(c))},i=ae([]);Ce(()=>Vt.dialog&&Vt.tab==="snapshots",async c=>c&&(i.value=await gt.snapshots().catch(()=>null)??[]));const l=c=>{Vt.dialog=!1,o(()=>S2(c))},u=c=>{Vt.dialog=!1,c!==ze.value.project?.id&&o(()=>I0(c))};return(c,d)=>(G(),se(Xe,null,[w(Ro,{modelValue:Q(Vt).dialog,"onUpdate:modelValue":d[8]||(d[8]=h=>Q(Vt).dialog=h)},{default:P(()=>[w(Co,{style:{width:"560px","max-width":"95vw"},"data-projects-dialog":""},{default:P(()=>[w(j0,{modelValue:Q(Vt).tab,"onUpdate:modelValue":d[0]||(d[0]=h=>Q(Vt).tab=h),dense:"",align:"left","active-color":"primary","indicator-color":"primary"},{default:P(()=>[w(tr,{name:"projects","no-caps":"",label:"Projects"}),w(tr,{name:"snapshots","no-caps":"",label:"Snapshots"}),w(tr,{name:"storage","no-caps":"",label:"Storage"})]),_:1},8,["modelValue"]),w(Ga),w(gv,{modelValue:Q(Vt).tab,"onUpdate:modelValue":d[7]||(d[7]=h=>Q(Vt).tab=h),animated:""},{default:P(()=>[w(oi,{name:"projects"},{default:P(()=>[d[16]||(d[16]=L("div",{class:"text-subtitle2 q-mb-xs"},"New from an example",-1)),w(_h,{class:"examples",onPick:r}),d[17]||(d[17]=L("div",{class:"text-subtitle2 q-mt-md"},"Saved projects",-1)),Q(ze).projects.length?Ne("",!0):(G(),se("div",WT,"None yet: Save (Ctrl S) keeps the scene as a project.")),w(nr,{separator:"",class:"q-mt-xs project-list"},{default:P(()=>[(G(!0),se(Xe,null,ht(Q(ze).projects,h=>(G(),Se(At,{key:h.id,clickable:"",active:h.id===Q(ze).project?.id,onClick:f=>u(h.id)},{default:P(()=>[w(Ue,null,{default:P(()=>[w(Ac,null,{default:P(()=>[ee(we(h.name),1)]),_:2},1024),w(Ac,{caption:""},{default:P(()=>[ee("Saved "+we(Q(fu)(h.saved)),1),w(Ge,null,{default:P(()=>[ee(we(Q(fs)(h.saved)),1)]),_:2},1024)]),_:2},1024)]),_:2},1024),w(Ue,{side:""},{default:P(()=>[L("div",HT,[w(We,{flat:"",dense:"",round:"",size:"sm",onClick:d[1]||(d[1]=Dn(()=>{},["stop"]))},{default:P(()=>[w(Q(Ib),{size:15}),w(Ge,null,{default:P(()=>d[13]||(d[13]=[ee("Rename")])),_:1}),w(NT,{"model-value":h.name,"auto-save":"",onSave:f=>o(()=>Q(gt).rename(h.id,f))},{default:P(f=>[w(fr,{modelValue:f.value,"onUpdate:modelValue":p=>f.value=p,dense:"",autofocus:"",label:"Name",onKeyup:Qs(f.set,["enter"])},null,8,["modelValue","onUpdate:modelValue","onKeyup"])]),_:2},1032,["model-value","onSave"])]),_:2},1024),w(We,{flat:"",dense:"",round:"",size:"sm",onClick:Dn(f=>o(()=>Q(gt).duplicate(h.id)),["stop"])},{default:P(()=>[w(Q(hb),{size:15}),w(Ge,null,{default:P(()=>d[14]||(d[14]=[ee("Duplicate")])),_:1})]),_:2},1032,["onClick"]),w(We,{flat:"",dense:"",round:"",size:"sm",onClick:Dn(f=>t.value=h,["stop"])},{default:P(()=>[w(Q(zv),{size:15}),w(Ge,null,{default:P(()=>d[15]||(d[15]=[ee("Delete")])),_:1})]),_:2},1032,["onClick"])])]),_:2},1024)]),_:2},1032,["active","onClick"]))),128))]),_:1})]),_:1}),w(oi,{name:"snapshots"},{default:P(()=>[L("div",KT," Unsaved work on "+we(Q(ze).untitled?"the untitled scene":`"${Q(ze).project?.name}"`)+" is kept here each time it is let go, until Reset or the browser clears its storage"+we(Q(ze).persisted?"":" when space runs low")+". ",1),i.value.length?Ne("",!0):(G(),se("div",XT,"None yet.")),w(nr,{separator:"",class:"q-mt-xs project-list"},{default:P(()=>[(G(!0),se(Xe,null,ht(i.value,h=>(G(),Se(At,{key:h.time,clickable:"",onClick:f=>l(h.time)},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[h.thumbnail?(G(),se("img",{key:0,src:h.thumbnail,class:"thumbnail",alt:""},null,8,YT)):Ne("",!0)]),_:2},1024),w(Ue,null,{default:P(()=>[w(Ac,null,{default:P(()=>[ee(we(Q(fu)(h.time)),1)]),_:2},1024),w(Ge,null,{default:P(()=>[ee(we(Q(fs)(h.time)),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["onClick"]))),128))]),_:1})]),_:1}),w(oi,{name:"storage"},{default:P(()=>[d[20]||(d[20]=L("div",{class:"text-subtitle2"},"Where projects are kept",-1)),w(UT,{"model-value":Q(ze).backend==="folder"?"folder":"browser",options:a,"onUpdate:modelValue":s},null,8,["model-value"]),Q(ze).folderSupported?Ne("",!0):(G(),se("div",QT,"This browser cannot link folders: use Chrome or Edge.")),Q(ze).warning?(G(),se("div",ZT,we(Q(ze).warning),1)):Ne("",!0),Q(ze).folder?(G(),Se(Co,{key:2,flat:"",bordered:"",class:"q-mt-md"},{default:P(()=>[w(cn,{class:"row items-center no-wrap"},{default:P(()=>[w(Q(eh),{size:22}),L("div",JT,[L("div",eM,'"'+we(Q(ze).folder.name)+'"',1),L("div",tM,we(Q(wh)[Q(ze).sync]?.text??Q(ze).sync)+", last synced "+we(Q(fs)(Q(ze).syncedAt)),1)])]),_:1}),Q(ze).sync==="needs-permission"?(G(),Se(cn,{key:0,class:"q-pt-none"},{default:P(()=>[w(jT,{dense:"",class:"warn"},{action:P(()=>[w(We,{unelevated:"","no-caps":"",color:"warning",label:"Allow folder",onClick:d[2]||(d[2]=h=>o(Q(gt).allowFolder))})]),default:P(()=>[ee(' The browser asks again before this page may use "'+we(Q(ze).folder.name)+'". Work goes on in browser storage meanwhile. ',1)]),_:1})]),_:1})):Ne("",!0),Q(ze).conflicts.length?(G(),Se(cn,{key:1,class:"q-pt-none"},{default:P(()=>[d[18]||(d[18]=L("div",{class:"text-body2 text-warning"},"Changed both here and in the folder:",-1)),(G(!0),se(Xe,null,ht(Q(ze).conflicts,h=>(G(),se("div",{key:h.id,class:"row items-center q-mt-xs"},[L("div",nM,we(h.name),1),w(We,{flat:"",dense:"",size:"sm",label:"Keep browser's",onClick:f=>o(()=>Q(gt).resolve(h.id,"browser"))},null,8,["onClick"]),w(We,{flat:"",dense:"",size:"sm",label:"Keep folder's",onClick:f=>o(()=>Q(gt).resolve(h.id,"folder"))},null,8,["onClick"]),w(We,{flat:"",dense:"",size:"sm",label:"Keep both",onClick:f=>o(()=>Q(gt).resolve(h.id,"both"))},null,8,["onClick"])]))),128))]),_:1})):Ne("",!0),w(va,null,{default:P(()=>[w(We,{flat:"",dense:"","no-caps":"",label:"Sync now",disable:Q(ze).sync==="needs-permission",onClick:d[3]||(d[3]=h=>o(Q(gt).syncNow))},null,8,["disable"]),w(We,{flat:"",dense:"","no-caps":"",label:"Link another folder",onClick:d[4]||(d[4]=h=>o(Q(gt).linkFolder))}),w(We,{flat:"",dense:"","no-caps":"",label:"Unlink",onClick:d[5]||(d[5]=h=>o(Q(gt).unlinkFolder))})]),_:1})]),_:1})):Ne("",!0),Q(ze).error?(G(),se("div",oM,we(Q(ze).error),1)):Ne("",!0),w(Ga,{class:"q-my-md"}),L("div",aM,[d[19]||(d[19]=L("div",{class:"col text-caption dim"},"Clears this app's projects and settings in this browser. Other apps on this site are not touched.",-1)),w(We,{outline:"","no-caps":"",color:"negative",label:"Reset this app's data",onClick:d[6]||(d[6]=h=>n.value=!0)})])]),_:1})]),_:1},8,["modelValue"])]),_:1})]),_:1},8,["modelValue"]),w(Ro,{"model-value":!!t.value,"onUpdate:modelValue":d[10]||(d[10]=h=>t.value=null)},{default:P(()=>[w(Co,{style:{width:"380px"}},{default:P(()=>[w(cn,{class:"text-body1"},{default:P(()=>[ee('Delete "'+we(t.value?.name)+'"?',1)]),_:1}),w(cn,{class:"q-pt-none text-body2"},{default:P(()=>[ee(" It is removed from this browser"+we(Q(ze).folder?` and, at the next sync, from "${Q(ze).folder.name}"`:"")+". ",1)]),_:1}),w(va,{align:"right"},{default:P(()=>[et(w(We,{flat:"","no-caps":"",label:"Cancel"},null,512),[[bt]]),et(w(We,{unelevated:"","no-caps":"",color:"negative",label:"Delete",onClick:d[9]||(d[9]=h=>o(()=>Q(_2)(t.value.id)))},null,512),[[bt]])]),_:1})]),_:1})]),_:1},8,["model-value"]),w(Ro,{modelValue:n.value,"onUpdate:modelValue":d[12]||(d[12]=h=>n.value=h)},{default:P(()=>[w(Co,{style:{width:"460px"},"data-reset-confirm":""},{default:P(()=>[w(cn,{class:"text-h6"},{default:P(()=>d[21]||(d[21]=[ee("Reset SDF Editor's data?")])),_:1}),w(cn,{class:"q-pt-none text-body2"},{default:P(()=>[d[22]||(d[22]=ee(" This clears, in this browser only: ")),L("ul",sM,[(G(!0),se(Xe,null,ht(Q(gt).resetScope(),h=>(G(),se("li",{key:h},we(h),1))),128))]),Q(ze).folder?(G(),se("span",rM,'The folder "'+we(Q(ze).folder.name)+'" on disk keeps its files. ',1)):Ne("",!0),d[23]||(d[23]=ee(" Other apps on this site keep their data. The page then starts again. "))]),_:1}),w(va,{align:"right"},{default:P(()=>[et(w(We,{flat:"","no-caps":"",label:"Cancel"},null,512),[[bt]]),w(We,{unelevated:"","no-caps":"",color:"negative",label:"Reset",onClick:d[11]||(d[11]=h=>o(Q(w2)))})]),_:1})]),_:1})]),_:1},8,["modelValue"])],64))}},lM=$t(iM,[["__scopeId","data-v-7d657603"]]),cM=["src"],uM={class:"text-body2 q-mt-sm"},dM={__name:"RecoveryPrompt",setup(e){const t=n=>n().catch(()=>{});return(n,o)=>(G(),Se(Ro,{"model-value":!!Q(ze).recovery,persistent:""},{default:P(()=>[w(Co,{style:{width:"420px"},"data-recovery-prompt":""},{default:P(()=>[w(cn,null,{default:P(()=>[o[2]||(o[2]=L("div",{class:"text-h6"},"Pick up where you left off?",-1)),Q(ze).recovery?.thumbnail?(G(),se("img",{key:0,src:Q(ze).recovery.thumbnail,class:"q-mt-sm",style:{width:"128px","border-radius":"4px"},alt:""},null,8,cM)):Ne("",!0),L("div",uM,[Q(ze).untitled?(G(),se(Xe,{key:0},[ee("An untitled scene from "+we(Q(fu)(Q(ze).recovery?.time))+" was never saved.",1)],64)):(G(),se(Xe,{key:1},[ee('Unsaved work on "'+we(Q(ze).project?.name)+'" from '+we(Q(fu)(Q(ze).recovery?.time))+" is newer than the saved project.",1)],64))])]),_:1}),w(va,{align:"right"},{default:P(()=>[w(We,{flat:"","no-caps":"",label:Q(ze).untitled?"Discard":"Open last save",onClick:o[0]||(o[0]=a=>t(Q(gt).discardRecovery))},null,8,["label"]),w(We,{unelevated:"","no-caps":"",color:"primary",label:"Restore",onClick:o[1]||(o[1]=a=>t(Q(k2)))})]),_:1})]),_:1})]),_:1},8,["model-value"]))}},fM={class:"places q-mt-md"},hM=["disabled","data-place","onClick"],pM={class:"title"},mM={class:"caption"},vM={__name:"SaveAsDialog",setup(e){const t=ae(""),n=ae("browser"),o=()=>{t.value=ze.value.project?`${ze.value.project.name} copy`:Vt.suggested,n.value=ze.value.folder?"folder":"browser"},a=I(()=>[{value:"browser",icon:xv,label:"Browser storage",caption:"In this browser, on this device",disable:!!ze.value.folder},{value:"folder",icon:eh,label:"Folder on disk",caption:ze.value.folder?`Synced with "${ze.value.folder.name}"`:ze.value.folderSupported?"Pick a folder to keep projects in":"Needs Chrome or Edge on a computer",disable:!ze.value.folderSupported}]);async function s(){if(t.value.trim())try{await z2(t.value.trim(),n.value),Vt.saveAs=!1}catch{}}return(r,i)=>(G(),Se(Ro,{modelValue:Q(Vt).saveAs,"onUpdate:modelValue":i[1]||(i[1]=l=>Q(Vt).saveAs=l),onShow:o},{default:P(()=>[w(Co,{class:"save-as","data-save-as":""},{default:P(()=>[w(cn,{class:"text-h6"},{default:P(()=>[ee("Save "+we(Q(ze).untitled?"":"a copy ")+"as",1)]),_:1}),w(cn,{class:"q-pt-none"},{default:P(()=>[w(fr,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),dense:"",outlined:"",autofocus:"",label:"Name",onKeyup:Qs(s,["enter"])},null,8,["modelValue"]),L("div",fM,[(G(!0),se(Xe,null,ht(a.value,l=>(G(),se("button",{key:l.value,class:Rt(["place",{on:n.value===l.value}]),disabled:l.disable,"data-place":l.value,onClick:u=>n.value=l.value},[(G(),Se(Ao(l.icon),{size:22})),L("span",pM,we(l.label),1),L("span",mM,we(l.caption),1)],10,hM))),128))])]),_:1}),w(va,{align:"right"},{default:P(()=>[et(w(We,{flat:"","no-caps":"",label:"Cancel"},null,512),[[bt]]),w(We,{unelevated:"","no-caps":"",color:"primary",label:"Save",disable:!t.value.trim(),"data-save-as-confirm":"",onClick:s},null,8,["disable"])]),_:1})]),_:1})]),_:1},8,["modelValue"]))}},gM=$t(vM,[["__scopeId","data-v-8fb67ab5"]]),yM={__name:"DiscardPrompt",setup(e){function t(o){Vt.discard?.resolve(o),Vt.discard=null}function n(){t(!1),Vt.saveAs=!0}return(o,a)=>(G(),Se(Ro,{"model-value":!!Q(Vt).discard,"onUpdate:modelValue":a[2]||(a[2]=s=>s||t(!1))},{default:P(()=>[w(Co,{class:"discard","data-discard-prompt":""},{default:P(()=>[w(cn,null,{default:P(()=>a[3]||(a[3]=[L("div",{class:"text-h6"},"Discard the untitled scene?",-1),L("div",{class:"text-body2 q-mt-sm"},"Its edits were never saved. Save it first to keep them.",-1)])),_:1}),w(va,{align:"right"},{default:P(()=>[w(We,{flat:"","no-caps":"",label:"Cancel",onClick:a[0]||(a[0]=s=>t(!1))}),w(We,{flat:"","no-caps":"",color:"negative",label:"Discard",onClick:a[1]||(a[1]=s=>t(!0))}),w(We,{unelevated:"","no-caps":"",color:"primary",label:"Save…",onClick:n})]),_:1})]),_:1})]),_:1},8,["model-value"]))}},bM=$t(yM,[["__scopeId","data-v-130ea532"]]),xM={class:"row q-gutter-xs"},_M={__name:"StartDialog",setup(e){const t=I(()=>[...ze.value.projects].sort((s,r)=>(r.saved??0)-(s.saved??0)).slice(0,6)),n=ae(gt.prefs.get("examplesAtStart")??!0);Ce(n,s=>gt.prefs.set("examplesAtStart",s));const o=s=>s().catch(()=>{});function a(s){Vt.examples=!1,o(()=>Jr(s))}return(s,r)=>(G(),Se(Ro,{modelValue:Q(Vt).examples,"onUpdate:modelValue":r[1]||(r[1]=i=>Q(Vt).examples=i)},{default:P(()=>[w(Co,{class:"start","data-start":""},{default:P(()=>[w(cn,{class:"row items-center q-pb-sm"},{default:P(()=>[r[2]||(r[2]=L("div",{class:"text-h6 col"},"Start from an example",-1)),et((G(),Se(We,{flat:"",round:"",dense:"","aria-label":"Close"},{default:P(()=>[w(Q(jb),{size:18})]),_:1})),[[bt]])]),_:1}),w(cn,{class:"q-pt-none"},{default:P(()=>[w(_h,{onPick:a})]),_:1}),t.value.length?(G(),Se(cn,{key:0,class:"q-pt-none"},{default:P(()=>[r[3]||(r[3]=L("div",{class:"text-subtitle2 q-mb-xs"},"Recent projects",-1)),L("div",xM,[(G(!0),se(Xe,null,ht(t.value,i=>et((G(),Se(We,{key:i.id,outline:"",dense:"","no-caps":"",label:i.name,onClick:l=>o(()=>Q(I0)(i.id))},null,8,["label","onClick"])),[[bt]])),128))])]),_:1})):Ne("",!0),w(cn,{class:"row items-center q-pt-none text-caption"},{default:P(()=>[r[4]||(r[4]=L("div",{class:"col"},"Or drop a scene file anywhere in the editor.",-1)),w(Sh,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=i=>n.value=i),dense:"",label:"Show at start"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1},8,["modelValue"]))}},wM=$t(_M,[["__scopeId","data-v-f310a2ea"]]),SM={key:0,class:"drop","data-drop-overlay":""},kM={class:"text-h6 q-mt-sm"},zM={__name:"DropOverlay",setup(e){const t=ae(!1),n=ae("");let o=0;const a=p=>[...p.dataTransfer?.types??[]].includes("Files");function s(p){a(p)&&(o++,t.value=!0)}function r(p){a(p)&&(o=Math.max(0,o-1),t.value=o>0)}function i(p){a(p)&&p.preventDefault()}async function l(p){if(!a(p))return;p.preventDefault(),o=0,t.value=!1;const v=p.dataTransfer.files[0];if(v&&T2(v))return d(v);const m=v&&await Zm(v);if(m)return Jr(m,v.name.replace(/(\.project)?\.json$/i,""));n.value=v?.name??"That",setTimeout(()=>n.value="",2500)}const u=ae(null),c=ae(!1);function d(p){const v=gt.prefs.get("droppedModel","ask");if(v!=="ask")return Fh(p,v);c.value=!1,u.value=p}function h(p){c.value&&gt.prefs.set("droppedModel",p),Fh(u.value,p),u.value=null}const f={dragenter:s,dragleave:r,dragover:i,drop:l};return no(()=>Object.entries(f).forEach(([p,v])=>addEventListener(p,v))),It(()=>Object.entries(f).forEach(([p,v])=>removeEventListener(p,v))),(p,v)=>(G(),se(Xe,null,[(G(),Se(zl,{to:"body"},[t.value||n.value?(G(),se("div",SM,[L("div",{class:Rt(["card",{refused:n.value}])},[(G(),Se(Ao(n.value?Q(bb):Q(yb)),{size:40})),L("div",kM,we(n.value?`${n.value} is not a scene or a model`:"Drop to open"),1),v[4]||(v[4]=L("div",{class:"text-body2 q-mt-xs"},"A scene JSON or project.json opens as an untitled scene. A .glb or .gltf model joins this scene or opens as a new one.",-1))],2)])):Ne("",!0)])),w(Ro,{"model-value":!!u.value,dark:"","onUpdate:modelValue":v[3]||(v[3]=m=>m||(u.value=null))},{default:P(()=>[w(Co,{dark:"",class:"q-pa-sm","data-model-drop":""},{default:P(()=>[w(cn,{class:"text-subtitle1"},{default:P(()=>[ee(we(u.value?.name),1)]),_:1}),w(cn,{class:"q-pt-none"},{default:P(()=>v[5]||(v[5]=[ee("Add this model to the scene, or open it as a new scene?")])),_:1}),w(va,{align:"between"},{default:P(()=>[w(Sh,{modelValue:c.value,"onUpdate:modelValue":v[0]||(v[0]=m=>c.value=m),dense:"",dark:"",label:"Remember my choice"},null,8,["modelValue"]),L("div",null,[w(We,{flat:"","no-caps":"",label:"New scene",onClick:v[1]||(v[1]=m=>h("new"))}),w(We,{flat:"","no-caps":"",color:"primary",label:"Add to scene",onClick:v[2]||(v[2]=m=>h("add"))})])]),_:1})]),_:1})]),_:1},8,["model-value"])],64))}},TM=$t(zM,[["__scopeId","data-v-ba2a6215"]]),MM={key:0,class:"q-ml-xs text-caption"},CM={key:0,class:"q-ml-xs text-caption"},RM={__name:"StorageStatus",props:{compact:Boolean},setup(e){const t=ae(!1),n=I(()=>ze.value.readOnly?"Read only":ze.value.untitled&&ze.value.save==="saved"?"New":bT[ze.value.save]),o=I(()=>S0[ze.value.backend]),a=I(()=>ze.value.folder?wh[ze.value.sync]??null:null),s=I(()=>ze.value.sync==="conflict"?`${ze.value.conflicts.length} conflict${ze.value.conflicts.length===1?"":"s"}`:a.value?.text);return(r,i)=>(G(),se(Xe,null,[L("div",{class:"storage-status row items-center no-wrap cursor-pointer q-px-sm","data-storage-status":"",onClick:i[0]||(i[0]=l=>t.value=e.compact)},[(G(),Se(Ao(o.value.icon),{size:15,color:Q(ze).persistent?void 0:"var(--q-warning)"},null,8,["color"])),L("span",{class:Rt(["q-ml-xs ellipsis project-name",{compact:e.compact}])},we(Q(ze).project?.name??(Q(ze).untitled?"Untitled":"No project")),3),L("span",{class:Rt(["save-dot q-ml-sm",`save-${Q(ze).untitled&&Q(ze).save==="saved"?"new":Q(ze).save}`])},null,2),e.compact?Ne("",!0):(G(),se("span",MM,we(n.value),1)),a.value?(G(),se(Xe,{key:1},[(G(),Se(Ao(a.value.icon),{class:Rt(["q-ml-sm",{spin:a.value.spin}]),size:15,color:a.value.color},null,8,["color","class"])),e.compact?Ne("",!0):(G(),se("span",CM,we(s.value),1))],64)):Ne("",!0),e.compact?Ne("",!0):(G(),Se(Ge,{key:2},{default:P(()=>[ee(we(o.value.label)+we(Q(ze).folder?` "${Q(ze).folder.name}"`:"")+": click for details",1)]),_:1})),e.compact?Ne("",!0):(G(),Se(Zo,{key:3,anchor:"bottom right",self:"top right",offset:[0,4]},{default:P(()=>[w(um)]),_:1}))]),e.compact?(G(),Se(Ro,{key:0,modelValue:t.value,"onUpdate:modelValue":i[1]||(i[1]=l=>t.value=l),position:"bottom"},{default:P(()=>[w(um)]),_:1},8,["modelValue"])):Ne("",!0),w(lM),w(gM),w(bM),w(wM),w(TM),w(dM)],64))}},AM=$t(RM,[["__scopeId","data-v-6fa66c0c"]]),OM={class:"node-preview"},EM={key:0,class:"slice-bar row items-center no-wrap q-gutter-x-sm"},qM=300,PM={__name:"NodePreview",setup(e){const t=[{label:"Shaded",value:"shaded"},{label:"Distance",value:"distance"}],n=["x","y","z"].map(y=>({label:y.toUpperCase(),value:y})),o=Bt("engine"),a=Bt("sdf_scene"),s=Bt("state"),r=Bt("global_settings"),i=(y,A)=>{const M=ae(JSON.parse(localStorage.getItem(y)??JSON.stringify(A)));return Ce(M,F=>localStorage.setItem(y,JSON.stringify(F))),M},l=i("preview-open",!matchMedia("(max-width: 900px)").matches),u=i("preview-height",160),c=i("preview-mode","shaded"),d=ae("z"),h=ae(0),f=ae(1),p=ae(null),v=ae(null),m=go(null),g=()=>a.value?.findNodeById(s.value.selected_shape_id)??a.value?.root;function x({reframe:y}){m.value?.setNode(g(),{reframe:y}),f.value=m.value?.reach()??1}function _(y){m.value?.dispose(),m.value=null,!(!y||y.isDisposed||!v.value)&&(m.value=Ak({engine:y,canvas:v.value,march:()=>({...r.value.display.raymarch,resolution_multiplier:1,debug:"none"})}),Object.assign(m.value.view,{mode:c.value,axis:d.value,offset:h.value}),m.value.setVisible(l.value),x({reframe:!0}))}Ce(()=>s.value.selected_shape_id,()=>{h.value=0,x({reframe:!0})});let k=null;const b=()=>{clearTimeout(k),k=setTimeout(()=>x({reframe:!1}),qM)};let z=null;Ce(a,(y,A)=>{A?.onNeedsRedrawObservable.remove(z),z=y?.onNeedsRedrawObservable.add(b),y&&_(o.value)},{immediate:!0,flush:"sync"}),Ce(c,y=>{m.value.view.mode=y,m.value.frame()}),Ce(d,y=>{m.value.view.axis=y,h.value=0,m.value.frame(),f.value=m.value.reach()}),Ce(h,y=>m.value.view.offset=y),Ce(l,y=>m.value?.setVisible(y));const O=new ResizeObserver(([y])=>{const A=Math.min(1.5,devicePixelRatio);v.value.width=Math.max(1,Math.round(y.contentRect.width*A)),v.value.height=Math.max(1,Math.round(y.contentRect.height*A))});function D(y,A){y.target.setPointerCapture(y.pointerId);let M=y;const F=$=>{A($.clientX-M.clientX,$.clientY-M.clientY),M=$};y.target.addEventListener("pointermove",F),y.target.addEventListener("pointerup",()=>y.target.removeEventListener("pointermove",F),{once:!0})}const S=y=>D(y,(A,M)=>m.value?.orbit(A*.01,M*.01)),E=y=>D(y,(A,M)=>u.value=Math.min(600,Math.max(80,u.value+M))),C=y=>m.value?.zoom(Math.pow(1.1,Math.sign(y.deltaY)));return no(()=>{O.observe(v.value),a.value&&_(o.value)}),It(()=>{O.disconnect(),clearTimeout(k),a.value?.onNeedsRedrawObservable.remove(z),m.value?.dispose()}),(y,A)=>(G(),se("div",OM,[L("div",{class:"preview-header row items-center no-wrap",onClick:A[2]||(A[2]=M=>l.value=!Q(l))},[w(Bn,{name:Q(l)?"mdi-chevron-down":"mdi-chevron-right",size:"xs"},null,8,["name"]),A[6]||(A[6]=L("span",{class:"text-caption q-ml-xs"},"Preview",-1)),w(El),et(w(p0,{modelValue:Q(c),"onUpdate:modelValue":A[0]||(A[0]=M=>d2(c)?c.value=M:null),dense:"",flat:"","no-caps":"",size:"sm","toggle-color":"amber",options:t,onClick:A[1]||(A[1]=Dn(()=>{},["stop"]))},null,8,["modelValue"]),[[ma,Q(l)]])]),et(L("div",{ref_key:"stage",ref:p,class:"preview-stage",style:on({height:`${Q(u)}px`})},[L("canvas",{ref_key:"canvas",ref:v,title:"Drag to orbit, wheel to zoom, double-click to frame",onPointerdown:S,onWheel:Dn(C,["prevent"]),onDblclick:A[3]||(A[3]=M=>m.value?.frame())},null,544),L("div",{class:"preview-resize",onPointerdown:E},null,32)],4),[[ma,Q(l)]]),Q(l)&&Q(c)==="distance"?(G(),se("div",EM,[w(p0,{modelValue:d.value,"onUpdate:modelValue":A[4]||(A[4]=M=>d.value=M),dense:"",flat:"",size:"xs","toggle-color":"amber",options:Q(n)},null,8,["modelValue","options"]),w(du,{modelValue:h.value,"onUpdate:modelValue":A[5]||(A[5]=M=>h.value=M),dark:"",dense:"",class:"col",min:-f.value,max:f.value,step:f.value/200},null,8,["modelValue","min","max","step"])])):Ne("",!0)]))}},$M=$t(PM,[["__scopeId","data-v-5b714e1f"]]),IM={class:"material"},DM={class:"colour"},BM=["value"],NM={class:"column"},FM={class:"code"},VM={class:"presets"},LM=["aria-label","onClick"],GM={key:1,class:"swatch"},UM=["value","onInput"],jM={__name:"MaterialPanel",props:{material:{type:Object,required:!0}},setup(e){const t=e,n=["#ffffff","#9e9e9e","#212121","#e53935","#fb8c00","#fdd835","#43a047","#1e88e5","#8e24aa","#f48fb1"],o=h=>Math.round(Math.min(1,Math.max(0,h??0))*255).toString(16).padStart(2,"0"),a=I(()=>d({r:t.material.r??1,g:t.material.g??1,b:t.material.b??1})),s=h=>({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255}),r=h=>Object.assign(t.material,h),i=I(()=>lh({...t.material})),l=Object.fromEntries(Object.entries(Pc).filter(([,h])=>!("default"in h)).map(([h,f])=>{const p=Object.keys(f).find(v=>v.startsWith("is"));return[h,{on:p,rest:Object.keys(f).filter(v=>v!==p)}]})),u=(h,f,p)=>r({[h]:{...t.material[h]??{},[f]:p}}),c=h=>h.replace(/^is|Enabled$/g,"").replace(/([A-Z])/g," $1").replace(/^./,f=>f.toUpperCase()).trim(),d=h=>`#${o(h.r)}${o(h.g)}${o(h.b)}`;return(h,f)=>(G(),se("div",IM,[L("div",DM,[L("label",{class:"pick",style:on({background:a.value})},[L("input",{type:"color",value:a.value,"aria-label":"Colour",onInput:f[0]||(f[0]=p=>r(s(p.target.value)))},null,40,BM)],4),L("div",NM,[f[4]||(f[4]=L("span",null,"Colour",-1)),L("span",FM,we(a.value),1)])]),L("div",VM,[(G(),se(Xe,null,ht(n,p=>L("button",{key:p,type:"button",style:on({background:p}),"aria-label":p,class:Rt({on:p===a.value}),onClick:v=>r(s(p))},null,14,LM)),64))]),w($a,{"model-value":e.material.a??1,label:"Opacity",min:0,max:1,step:.01,"onUpdate:modelValue":f[1]||(f[1]=p=>r({a:p}))},null,8,["model-value"]),w($a,{"model-value":i.value.metallic,label:"Metallic",min:0,max:1,step:.01,"onUpdate:modelValue":f[2]||(f[2]=p=>r({metallic:p}))},null,8,["model-value"]),w($a,{"model-value":i.value.roughness,label:"Roughness",min:0,max:1,step:.01,"onUpdate:modelValue":f[3]||(f[3]=p=>r({roughness:p}))},null,8,["model-value"]),(G(!0),se(Xe,null,ht(Q(l),(p,v)=>(G(),se("section",{key:v,class:"layer"},[w(Ht,{"model-value":i.value[v][p.on],dense:"",dark:"",label:c(v),"onUpdate:modelValue":m=>u(v,p.on,m)},null,8,["model-value","label","onUpdate:modelValue"]),i.value[v][p.on]?(G(!0),se(Xe,{key:0},ht(p.rest,m=>(G(),se(Xe,{key:m},[typeof i.value[v][m]=="boolean"?(G(),Se(Ht,{key:0,"model-value":i.value[v][m],dense:"",dark:"",label:c(m),"onUpdate:modelValue":g=>u(v,m,g)},null,8,["model-value","label","onUpdate:modelValue"])):"r"in Object(i.value[v][m])?(G(),se("label",GM,[L("input",{type:"color",value:d(i.value[v][m]),onInput:g=>u(v,m,s(g.target.value))},null,40,UM),ee(" "+we(c(m)),1)])):"x"in Object(i.value[v][m])?(G(),se(Xe,{key:2},ht(["x","y"],g=>w($a,{key:g,"model-value":i.value[v][m][g],label:`${c(m)} ${g}`,min:-1,max:1,step:.01,"onUpdate:modelValue":x=>u(v,m,{...i.value[v][m],[g]:x})},null,8,["model-value","label","onUpdate:modelValue"])),64)):(G(),Se($a,{key:3,"model-value":i.value[v][m],label:c(m),min:Q(Pc)[v][m].min,max:Q(Pc)[v][m].max,step:.01,"onUpdate:modelValue":g=>u(v,m,g)},null,8,["model-value","label","min","max","onUpdate:modelValue"]))],64))),128)):Ne("",!0)]))),128))]))}},WM=$t(jM,[["__scopeId","data-v-17e06910"]]);function HM(e,t,n=!0){let o;no(()=>{n&&e(),o=setInterval(e,t)}),Gm(()=>{clearInterval(o)})}const KM={name:"EditorOverlay",components:{MobileSheet:tT,FileMenu:_T,ViewportToolbar:OT,Menu:Rb,Settings:Sv,CircleHelp:db,ListTree:_v,SlidersHorizontal:kv,Undo2:Tv,Redo2:wv,GripVertical:Tb,Trash2:zv,StorageStatus:AM,SceneOutliner:s4,PropertyField:k4,CheatSheetOverlay:M4,GlobalSettingsPane:Fz,SidePane:Uz,NodePreview:$M,MaterialPanel:WM,ExportDialog:pg},inject:["sdf_scene","adapter","state","viewport"],setup(){const{orientation:e}=fT(),t=ae(new Date);HM(()=>{t.value=new Date},6e4);const n=I(()=>{const s=t.value,i=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][s.getDay()],l=String(s.getDate()).padStart(2,"0"),u=String(s.getHours()).padStart(2,"0"),c=String(s.getMinutes()).padStart(2,"0");return`${i} ${l}, ${u}:${c}`}),o=Ig("(max-width: 900px)"),a=I(()=>e.value?.startsWith("portrait")??!1);return{time:t,orientation:e,portrait:a,narrow:o,formattedTime:n,ui:Vt}},data(){return{PROPERTY_TABS:[{name:"object",icon:"mdi-cube-outline",label:"Node"},{name:"material",icon:"mdi-palette-outline",label:"Material"},{name:"modifiers",icon:"mdi-wrench-outline",label:"Modifiers"}],splitWidth:70,splitPanelHeight:35,activeTab:"object",draggingId:null,fabPos:[18,18],draggingFab:!1,showSettings:gt.prefs.get("settings-pane-open",localStorage.getItem("settings-pane-open")!=="false"),showSide:gt.prefs.get("side-pane-open",!0),showHeader:gt.prefs.get("header-open",!0),movingModifier:null,dropAt:null,VISIBILITY:[{kind:"viewport",label:"Show in viewport",on:Lo(Eb),off:Lo(Ob)},{kind:"render",label:"Show when Rendered",on:Lo(bv),off:Lo(yv)}],PANE_TOGGLES:[{pane:"left",label:"Settings (T)",icon:Lo(Pb)},{pane:"right",label:"Scene and properties (N)",icon:Lo($b)},{pane:"both",label:"Viewport only (Ctrl Space); Ctrl Alt Space hides this bar too",icon:Lo(Cb)}],showCheatSheet:!1,sheet:{open:!1,tab:"tree"}}},watch:{showSettings(e){gt.prefs.set("settings-pane-open",e)},showSide(e){gt.prefs.set("side-pane-open",e)},showHeader(e){gt.prefs.set("header-open",e)},"sheet.open"(){this.coverViewport()},narrow(){this.coverViewport()},orientation(e,t){debugger}},computed:{selected(){return this.sdf_scene?.findNodeById(this.state.selected_shape_id)??null}},provide(){return{draggingId:()=>this.draggingId,startDrag:this.startDrag,validateDrop:this.validateDrop,doMove:this.doMove,doSelect:this.doSelect}},mounted(){window.addEventListener("keydown",this.paneKey)},beforeUnmount(){window.removeEventListener("keydown",this.paneKey)},methods:{opIcon:uu,dropModifier(e){this.movingModifier!==null&&this.selected.moveModifier(this.movingModifier,e),this.movingModifier=this.dropAt=null},kindColour:e=>Tg[nt[e]?.kind]?.color??"#888",pane(e){return{left:this.showSettings,right:this.showSide,both:!this.showSettings&&!this.showSide}[e]},togglePane(e,t=!1){if(e==="left")this.showSettings=!this.showSettings;else if(e==="right")this.showSide=!this.showSide;else{const n=t?!this.showHeader:this.pane("both");this.showSettings=this.showSide=n,(t||n)&&(this.showHeader=n)}},paneKey(e){if(this.narrow||e.target.closest?.("input, textarea, [contenteditable]"))return;const t=e.key.toLowerCase(),n=e.ctrlKey||e.metaKey,o=n&&t===" "?"both":!n&&!e.altKey&&!e.shiftKey&&{t:"left",n:"right"}[t];o&&(e.preventDefault(),this.togglePane(o,o==="both"&&e.altKey))},showSheet(e){this.sheet={open:!(this.sheet.open&&this.sheet.tab===e),tab:e}},coverViewport(){this.$nextTick(()=>{const e=this.narrow&&this.sheet.open&&document.querySelector("[data-mobile-sheet]");this.viewport.sheet=e?Lo(e):null})},openSettings(){this.narrow?this.showSheet("settings"):this.showSettings=!this.showSettings},findById(e,t=this.sdf_scene.root){if(t.id===e)return t;for(const n of t.children||[]){const o=this.findById(e,n);if(o)return o}return null},isGroupOp(e){return Object.prototype.hasOwnProperty.call(vo.BOOLEAN_OPS,e)},validateDrop(e){const t=this.findById(e);return t&&this.isGroupOp(t.op)},startDrag(e){this.draggingId=e},doMove(e){const t=this.draggingId;if(!t||t===e){this.draggingId=null;return}const n=(r,i,l=null)=>{if(r.id===i)return{node:r,parent:l};for(const u of r.children||[]){const c=n(u,i,r);if(c)return c}},o=n(this.sdf_scene.root,t),a=this.findById(e);if(!o?.parent||!a){this.draggingId=null;return}const s=o.parent.children;s.splice(s.findIndex(r=>r.id===t),1),a.children=a.children||[],a.children.push(o.node),this.draggingId=null},doSelect(e){this.state.selected_shape_id=e.id},addNode(e,t){const n=this.findById(e);if(!n)return console.warn("Parent not found:",e);const o=this.makeConfigFromLib(t);n.children=n.children||[],n.addChild(o)}}},XM={class:"shell-bar"},YM={class:"q-px-sm"},QM={class:"shell-body"},ZM={class:"column no-wrap",style:{height:"100%"}},JM={class:"text-subtitle2 q-mb-sm"},eC={key:1,class:"hint"},tC={key:0},nC={key:1,class:"hint"},oC=["onDragover","onDragleave","onDrop"],aC=["onDragstart"],sC=["aria-label","aria-pressed","onClick"],rC=["onClick"];function iC(e,t,n,o,a,s){const r=nn("Menu"),i=nn("Settings"),l=nn("CircleHelp"),u=nn("FileMenu"),c=nn("StorageStatus"),d=nn("Undo2"),h=nn("Redo2"),f=nn("ListTree"),p=nn("SlidersHorizontal"),v=nn("GlobalSettingsPane"),m=nn("CheatSheetOverlay"),g=nn("ExportDialog"),x=nn("MobileSheet"),_=nn("ViewportToolbar"),k=nn("SidePane"),b=nn("SceneOutliner"),z=nn("NodePreview"),O=nn("property-field"),D=nn("MaterialPanel"),S=nn("GripVertical"),E=nn("Trash2");return G(),se("div",{class:Rt(["shell absolute-full",{narrow:o.narrow,bare:!a.showHeader&&!o.narrow}])},[et(L("header",XM,[o.narrow?(G(),Se(Wh,{key:0,class:"fit narrow-bar","data-narrow-bar":""},{default:P(()=>[w(We,{flat:"","aria-label":"Menu"},{default:P(()=>[w(r,{size:20}),w(Zo,null,{default:P(()=>[w(u,null,{default:P(()=>[w(Ga),et((G(),Se(At,{clickable:"",onClick:s.openSettings},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(i,{size:16})]),_:1}),w(Ue,null,{default:P(()=>t[17]||(t[17]=[ee("Settings")])),_:1})]),_:1},8,["onClick"])),[[bt]]),et((G(),Se(At,{clickable:"",onClick:t[0]||(t[0]=C=>a.showCheatSheet=!0)},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(l,{size:16})]),_:1}),w(Ue,null,{default:P(()=>t[18]||(t[18]=[ee("Help")])),_:1})]),_:1})),[[bt]])]),_:1})]),_:1})]),_:1}),w(c,{compact:""}),w(El),a.sheet.open?(G(),se(Xe,{key:0},[w(We,{flat:"","aria-label":"Undo",onClick:t[1]||(t[1]=C=>s.viewport.undo())},{default:P(()=>[w(d,{size:20})]),_:1}),w(We,{flat:"","aria-label":"Redo",onClick:t[2]||(t[2]=C=>s.viewport.redo())},{default:P(()=>[w(h,{size:20})]),_:1})],64)):Ne("",!0),w(We,{flat:"","aria-label":"Scene",class:Rt({on:a.sheet.open&&a.sheet.tab==="tree"}),onClick:t[3]||(t[3]=C=>s.showSheet("tree"))},{default:P(()=>[w(f,{size:20})]),_:1},8,["class"]),w(We,{flat:"","aria-label":"Properties",class:Rt({on:a.sheet.open&&a.sheet.tab==="props"}),onClick:t[4]||(t[4]=C=>s.showSheet("props"))},{default:P(()=>[w(p,{size:20})]),_:1},8,["class"])]),_:1})):(G(),Se(Wh,{key:1,class:"fit"},{default:P(()=>[t[20]||(t[20]=L("div",{class:"q-px-xs text-weight-medium"},"SDF Editor",-1)),w(We,{flat:"",dense:"","no-caps":"",label:"File",class:"q-ml-sm","data-file":""},{default:P(()=>[w(Zo,null,{default:P(()=>[w(u,null,{default:P(()=>[w(Ga),et((G(),Se(At,{clickable:"",onClick:s.openSettings},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(i,{size:16})]),_:1}),w(Ue,null,{default:P(()=>[ee(we(a.showSettings?"Hide settings":"Settings"),1)]),_:1})]),_:1},8,["onClick"])),[[bt]]),et((G(),Se(At,{clickable:"",onClick:t[5]||(t[5]=C=>a.showCheatSheet=!0)},{default:P(()=>[w(Ue,{avatar:""},{default:P(()=>[w(l,{size:16})]),_:1}),w(Ue,null,{default:P(()=>t[19]||(t[19]=[ee("Help")])),_:1})]),_:1})),[[bt]])]),_:1})]),_:1})]),_:1}),w(El),(G(!0),se(Xe,null,ht(a.PANE_TOGGLES,C=>(G(),Se(We,{key:C.pane,flat:"",dense:"","aria-label":C.label,class:Rt({on:s.pane(C.pane)}),onClick:y=>s.togglePane(C.pane)},{default:P(()=>[(G(),Se(Ao(C.icon),{size:16})),w(Ge,null,{default:P(()=>[ee(we(C.label),1)]),_:2},1024)]),_:2},1032,["aria-label","class","onClick"]))),128)),w(c),L("div",YM,we(o.formattedTime),1)]),_:1}))],512),[[ma,a.showHeader||o.narrow]]),L("div",QM,[w(np,{"before-class":"sdfe-do-not-overflow","after-class":"se_column",class:Rt(["fill",{"sheet-mode":o.narrow,"right-hidden":!a.showSide&&!o.narrow}]),horizontal:o.portrait,modelValue:a.splitWidth,"onUpdate:modelValue":t[16]||(t[16]=C=>a.splitWidth=C)},Bh({before:P(()=>[w(k,{open:a.showSettings&&!o.narrow,"storage-key":"settings-pane-width"},{pane:P(()=>[o.narrow?Ne("",!0):(G(),Se(v,{key:0}))]),default:P(()=>[w(m,{modelValue:a.showCheatSheet,"onUpdate:modelValue":t[6]||(t[6]=C=>a.showCheatSheet=C)},null,8,["modelValue"]),w(g,{node:o.ui.exporting?s.sdf_scene.root:null,onClose:t[7]||(t[7]=C=>o.ui.exporting=!1)},null,8,["node"]),et(L("div",null,[w(x,{open:a.sheet.open,"onUpdate:open":t[8]||(t[8]=C=>a.sheet.open=C),tab:a.sheet.tab,"onUpdate:tab":t[9]||(t[9]=C=>a.sheet.tab=C)},Bh({_:2},[o.narrow?{name:"settings",fn:P(()=>[w(v)]),key:"0"}:void 0]),1032,["open","tab"])],512),[[ma,o.narrow]]),cr(e.$slots,"default",{},void 0,!0),o.narrow&&!a.sheet.open?(G(),Se(_,{key:0})):Ne("",!0)]),_:3},8,["open"])]),_:2},[s.sdf_scene?{name:"after",fn:P(()=>[w(np,{"before-class":"se_panel","after-class":"se_panel",id:"splitter_view",modelValue:a.splitPanelHeight,"onUpdate:modelValue":t[15]||(t[15]=C=>a.splitPanelHeight=C),horizontal:!o.portrait,limits:[20,80]},{before:P(()=>[(G(),Se(zl,{defer:"",to:"#sheet-tree",disabled:!o.narrow},[w(b,{root:s.sdf_scene.root},null,8,["root"])],8,["disabled"]))]),after:P(()=>[(G(),Se(zl,{defer:"",to:"#sheet-props",disabled:!o.narrow},[L("div",ZM,[w(z),L("div",{class:Rt(["prop-container",{stacked:o.narrow}]),style:{"min-height":"0"}},[w(j0,{dark:"",vertical:!o.narrow,dense:"","inline-label":"","no-caps":"",class:"icon-tabs",modelValue:a.activeTab,"onUpdate:modelValue":t[10]||(t[10]=C=>a.activeTab=C)},{default:P(()=>[(G(!0),se(Xe,null,ht(a.PROPERTY_TABS,C=>(G(),Se(tr,{key:C.name,name:C.name,icon:C.icon,label:o.narrow?C.label:void 0},{default:P(()=>[o.narrow?Ne("",!0):(G(),Se(Ge,{key:0,anchor:"center right",self:"center left"},{default:P(()=>[ee(we(C.label),1)]),_:2},1024))]),_:2},1032,["name","icon","label"]))),128))]),_:1},8,["vertical","modelValue"]),w(gv,{dark:"",vertical:"",class:"bg-transparent tab-content",modelValue:a.activeTab,"onUpdate:modelValue":t[14]||(t[14]=C=>a.activeTab=C)},{default:P(()=>[w(oi,{name:"object"},{default:P(()=>[s.selected?(G(),Se(Fy,{key:0,dense:"",dark:""},{default:P(()=>[w(fr,{dense:"",dark:"",modelValue:s.selected.name,"onUpdate:modelValue":t[11]||(t[11]=C=>s.selected.name=C),label:"Name",class:"q-mb-sm"},null,8,["modelValue"]),L("div",JM,we(s.selected.def?.title??s.selected.op),1),(G(!0),se(Xe,null,ht(s.selected.args,(C,y)=>(G(),Se(O,{key:y,modelValue:s.selected.args[y],"onUpdate:modelValue":A=>s.selected.args[y]=A,op:s.selected.op,name:y,type:s.selected.def?.args?.[y]},null,8,["modelValue","onUpdate:modelValue","op","name","type"]))),128))]),_:1})):(G(),se("div",eC,we(o.narrow?"Tap":"Click")+" a shape in the view, or a row in the Scene list, to edit it here.",1))]),_:1}),w(oi,{name:"material"},{default:P(()=>[s.selected?.material?.r!==void 0?(G(),se("div",tC,[w(D,{material:s.selected.material},null,8,["material"])])):(G(),se("div",nC,we(s.selected?"A combine takes its children's colours.":"Select a shape to colour it."),1))]),_:1}),s.selected&&s.selected.modifiers?(G(),Se(oi,{key:"selected.id",name:"modifiers"},{default:P(()=>[w(We,{dense:"",flat:"","no-caps":"",size:"sm",icon:"mdi-plus",label:"Add Modifier",style:{"pointer-events":"auto"},onClick:t[12]||(t[12]=C=>s.state.modify=(s.state.modify??0)+1)}),s.selected?.modifiers?.length?(G(!0),se(Xe,{key:0},ht(s.selected.modifiers,(C,y)=>(G(),se("div",{key:C.id??y,class:Rt(["modifier-item q-mb-sm q-pa-sm bg-grey-8 rounded",{"drop-here":a.dropAt===y}]),style:on({borderLeft:`3px solid ${s.kindColour(C.op)}`}),onDragover:Dn(A=>a.dropAt=y,["prevent"]),onDragleave:A=>a.dropAt===y&&(a.dropAt=null),onDrop:Dn(A=>s.dropModifier(y),["prevent"])},[L("div",{class:"modifier-head",draggable:"true",onDragstart:A=>(a.movingModifier=y,A.dataTransfer.setData("text/plain","")),onDragend:t[13]||(t[13]=A=>a.movingModifier=a.dropAt=null)},[w(S,{size:14,class:"grip"}),L("img",lr({class:"modifier-icon",ref_for:!0},s.opIcon(C.op,!0),{alt:"",draggable:"false"}),null,16),L("span",{class:Rt(["modifier-title",{muted:C.hidden?.viewport}])},we(C.def?.title??C.op),3),(G(!0),se(Xe,null,ht(a.VISIBILITY,A=>(G(),se("button",{key:A.kind,type:"button",class:Rt(["visibility",{off:C.hidden?.[A.kind]}]),"aria-label":A.label,"aria-pressed":!C.hidden?.[A.kind],onClick:Dn(M=>C.setHidden(A.kind,!C.hidden?.[A.kind]),["stop"])},[(G(),Se(Ao(C.hidden?.[A.kind]?A.off:A.on),{size:14})),w(Ge,null,{default:P(()=>[ee(we(A.label),1)]),_:2},1024)],10,sC))),128)),L("button",{type:"button",class:"visibility","aria-label":"Remove",onClick:Dn(A=>s.selected.removeModifier(y),["stop"])},[w(E,{size:14}),w(Ge,null,{default:P(()=>t[21]||(t[21]=[ee("Remove")])),_:1})],8,rC)],40,aC),(G(!0),se(Xe,null,ht(C.args,(A,M)=>(G(),Se(O,{key:M,modelValue:C.args[M],"onUpdate:modelValue":F=>C.args[M]=F,op:C.op,name:M,type:C.def?.args?.[M]},null,8,["modelValue","onUpdate:modelValue","op","name","type"]))),128))],46,oC))),128)):(G(),se(Xe,{key:1},[ee(" No modifiers ")],64))]),_:1})):Ne("",!0)]),_:1},8,["modelValue"])],2)])],8,["disabled"]))]),_:1},8,["modelValue","horizontal"])]),key:"0"}:void 0]),1032,["class","horizontal","modelValue"])])],2)}const lC=$t(KM,[["render",iC],["__scopeId","data-v-1e3640e6"]]);function cC(e,t="wgsl"){const n=t==="glsl"?e.GLSL:e,o=t==="glsl"?Object.entries(n.args).map(([a,s])=>`${s} ${a}`).join(", "):Object.entries(n.args).map(([a,s])=>`${a}: ${s}`).join(", ");return t==="glsl"?`${n.returns} ${e.fn_name}(${o}) {
  ${n.body.replace(/\n/g,`
  `)}
}`:`fn ${n.fn_name}(${o}) -> ${n.returns} {
  ${n.body.replace(/\n/g,`
  `)}
}`}function uC(e,t="wgsl",{include_referenced_fn_defs:n=!0,with_materials:o=!1}={}){const a=new Set(["opUnion","opSubtract","opIntersect","opChamferUnion","opChamferSubtract","opChamferIntersect","opSmoothUnion","opSmoothSubtract","opSmoothIntersect"]),i={wgsl:{header:`// Auto-generated scene (with materials)

struct SdResult {
  dist:    f32,
  blend:   f32,
  normal:  vec3f,
  ao:      f32,
  color:   vec4f,
  shapeID: u32,
};

// Select between two SdResult values
fn selectSdResult(a: SdResult, b: SdResult, cond: bool) -> SdResult {
  if (cond) { return a; } else { return b; }
}

// UNION: pick the nearer
fn opUnionMat(a: SdResult, b: SdResult) -> SdResult {
  let closer = a.dist < b.dist;
  var result: SdResult = selectSdResult(a, b, closer);
  result.blend = select(0.0, 1.0, closer);
  return result;
}

// SUBTRACT: keep a, cut away b
fn opSubtractMat(a: SdResult, b: SdResult) -> SdResult {
  var result: SdResult = a;
  result.dist  = max(a.dist, -b.dist);
  result.blend = 0.0;
  return result;
}

// INTERSECT: pick the farther
fn opIntersectMat(a: SdResult, b: SdResult) -> SdResult {
  let farther = a.dist > b.dist;
  var result: SdResult = selectSdResult(a, b, farther);
  result.blend = select(0.0, 1.0, farther);
  return result;
}

// CHAMFER-UNION
fn opChamferUnionMat(a: SdResult, b: SdResult, r: f32) -> SdResult {
  let baseWin = a.dist < b.dist;
  let chamWin = min(a.dist, b.dist) < (a.dist - r + b.dist) * 0.5;
  let base    = selectSdResult(a, b, baseWin);
  let chamRes = SdResult(
    (a.dist - r + b.dist) * 0.5,
    0.5,
    vec3f(0.0),
    1.0,
    mix(a.color, b.color, 0.5),
    select(a.shapeID, b.shapeID, baseWin)
  );
  var result: SdResult = selectSdResult(base, chamRes, chamWin);
  result.blend        = select(0.0, 1.0, chamWin);
  return result;
}

// CHAMFER-SUBTRACT
fn opChamferSubtractMat(a: SdResult, b: SdResult, r: f32) -> SdResult {
  let baseWin = a.dist < b.dist;
  let chamWin = min(a.dist, b.dist) < (a.dist + r - b.dist) * 0.5;
  let base    = selectSdResult(a, b, baseWin);
  let chamRes = SdResult(
    (a.dist + r - b.dist) * 0.5,
    0.5,
    vec3f(0.0),
    1.0,
    mix(a.color, b.color, 0.5),
    select(a.shapeID, b.shapeID, baseWin)
  );
  var result: SdResult = selectSdResult(base, chamRes, chamWin);
  result.blend        = select(0.0, 1.0, chamWin);
  return result;
}

// CHAMFER-INTERSECT
fn opChamferIntersectMat(a: SdResult, b: SdResult, r: f32) -> SdResult {
  let baseWin = a.dist < b.dist;
  let chamWin = min(a.dist, b.dist) < (a.dist + r + b.dist) * 0.5;
  let base    = selectSdResult(a, b, baseWin);
  let chamRes = SdResult(
    (a.dist + r + b.dist) * 0.5,
    0.5,
    vec3f(0.0),
    1.0,
    mix(a.color, b.color, 0.5),
    select(a.shapeID, b.shapeID, baseWin)
  );
  var result: SdResult = selectSdResult(base, chamRes, chamWin);
  result.blend        = select(0.0, 1.0, chamWin);
  return result;
}

// SMOOTH-UNION
fn opSmoothUnionMat(a: SdResult, b: SdResult, k: f32) -> SdResult {
  let h = clamp(0.5 + 0.5 * (a.dist - b.dist) / k, 0.0, 1.0);
  let dist    = mix(a.dist, b.dist, h) - k * h * (1.0 - h);
  let color   = mix(a.color, b.color, h);
  let shapeID = select(a.shapeID, b.shapeID, a.dist >= b.dist);
  return SdResult(dist, h, vec3f(0.0), 1.0, color, shapeID);
}

// SMOOTH-SUBTRACT
fn opSmoothSubtractMat(a: SdResult, b: SdResult, k: f32) -> SdResult {
  let h = clamp(0.5 - 0.5 * (a.dist + b.dist) / k, 0.0, 1.0);
  let dist    = mix(a.dist, -b.dist, h) + k * h * (1.0 - h);
  let color   = mix(a.color, b.color, h);
  let shapeID = select(a.shapeID, b.shapeID, a.dist <= -b.dist);
  return SdResult(dist, h, vec3f(0.0), 1.0, color, shapeID);
}

// SMOOTH-INTERSECT
fn opSmoothIntersectMat(a: SdResult, b: SdResult, k: f32) -> SdResult {
  let h = clamp(0.5 - 0.5 * (b.dist - a.dist) / k, 0.0, 1.0);
  let dist    = mix(b.dist, a.dist, h) + k * h * (1.0 - h);
  let color   = mix(a.color, b.color, h);
  let shapeID = select(a.shapeID, b.shapeID, b.dist >= a.dist);
  return SdResult(dist, h, vec3f(0.0), 1.0, color, shapeID);
}
`,funcStart:()=>o?"fn sdScene(p: vec3f) -> SdResult {":"fn sdScene(p: vec3f) -> f32 {",varDecl:(m,g,x)=>{switch(m){case"vec3":return`  var ${g}: vec3f = ${x};`;case"vec4":return`  var ${g}: vec4f = ${x};`;case"f32":return`  var ${g}: f32       = ${x};`;case"u32":return`  var ${g}: u32       = ${x};`;case"SdResult":return`  var ${g}: SdResult  = ${x};`;default:throw new Error(`Unknown varDecl type: ${m}`)}},assign:(m,g)=>`  ${m} = ${g};`,ret:m=>`  return ${m};`,ternary:(m,g,x,_)=>_==="SdResult"?`selectSdResult(${x}, ${g}, ${m})`:`select(${x}, ${g}, ${m})`,fmtVal:m=>{if(typeof m=="number"){let g=m.toFixed(6);return g.includes(".")||(g+=".0"),g}if(Array.isArray(m)&&m.length===3)return`vec3f(${m.map(g=>g.toFixed(6)).join(", ")})`;if(Array.isArray(m)&&m.length===4)return`vec4f(${m.map(g=>g.toFixed(6)).join(", ")})`;if(Array.isArray(m)&&m.length===16)return`mat4x4f(${m.map(g=>g.toFixed(6)).join(", ")})`;throw new Error(`WGSL fmtVal can't handle ${JSON.stringify(m)}`)},call:(m,g)=>`${m}(${g.join(", ")})`},glsl:{header:`// Auto-generated scene (with materials)

struct SdResult {
  float dist;
  float blend;
  vec3  normal;
  float ao;
  vec4  color;
  uint  shapeID;
};

// Select between two SdResult values
SdResult selectSdResult(SdResult a, SdResult b, bool cond) {
  if (cond) { return a; } else { return b; }
}

// UNION
SdResult opUnionMat(SdResult a, SdResult b) {
  bool closer = a.dist < b.dist;
  SdResult result = selectSdResult(a, b, closer);
  result.blend = closer ? 1.0 : 0.0;
  return result;
}

// SUBTRACT
SdResult opSubtractMat(SdResult a, SdResult b) {
  SdResult result = a;
  result.dist  = max(a.dist, -b.dist);
  result.blend = 0.0;
  return result;
}

// INTERSECT
SdResult opIntersectMat(SdResult a, SdResult b) {
  bool farther = a.dist > b.dist;
  SdResult result = selectSdResult(a, b, farther);
  result.blend = farther ? 1.0 : 0.0;
  return result;
}

// CHAMFER-UNION
SdResult opChamferUnionMat(SdResult a, SdResult b, float r) {
  bool baseWin = a.dist < b.dist;
  bool chamWin = min(a.dist, b.dist) < (a.dist - r + b.dist) * 0.5;
  SdResult base    = selectSdResult(a, b, baseWin);
  SdResult chamRes;
  chamRes.dist    = (a.dist - r + b.dist) * 0.5;
  chamRes.blend   = 0.5;
  chamRes.normal  = vec3(0.0);
  chamRes.ao      = 1.0;
  chamRes.color   = mix(a.color, b.color, 0.5);
  chamRes.shapeID = baseWin ? a.shapeID : b.shapeID;
  SdResult result = chamWin ? chamRes : base;
  result.blend    = chamWin ? 1.0 : 0.0;
  return result;
}

// CHAMFER-SUBTRACT
SdResult opChamferSubtractMat(SdResult a, SdResult b, float r) {
  bool baseWin = a.dist < b.dist;
  bool chamWin = min(a.dist, b.dist) < (a.dist + r - b.dist) * 0.5;
  SdResult base    = selectSdResult(a, b, baseWin);
  SdResult chamRes;
  chamRes.dist    = (a.dist + r - b.dist) * 0.5;
  chamRes.blend   = 0.5;
  chamRes.normal  = vec3(0.0);
  chamRes.ao      = 1.0;
  chamRes.color   = mix(a.color, b.color, 0.5);
  chamRes.shapeID = baseWin ? a.shapeID : b.shapeID;
  SdResult result = chamWin ? chamRes : base;
  result.blend    = chamWin ? 1.0 : 0.0;
  return result;
}

// CHAMFER-INTERSECT
SdResult opChamferIntersectMat(SdResult a, SdResult b, float r) {
  bool baseWin = a.dist < b.dist;
  bool chamWin = min(a.dist, b.dist) < (a.dist + r + b.dist) * 0.5;
  SdResult base    = selectSdResult(a, b, baseWin);
  SdResult chamRes;
  chamRes.dist    = (a.dist + r + b.dist) * 0.5;
  chamRes.blend   = 0.5;
  chamRes.normal  = vec3(0.0);
  chamRes.ao      = 1.0;
  chamRes.color   = mix(a.color, b.color, 0.5);
  chamRes.shapeID = baseWin ? a.shapeID : b.shapeID;
  SdResult result = chamWin ? chamRes : base;
  result.blend    = chamWin ? 1.0 : 0.0;
  return result;
}

// SMOOTH-UNION
SdResult opSmoothUnionMat(SdResult a, SdResult b, float k) {
  float h      = clamp(0.5 + 0.5 * (a.dist - b.dist) / k, 0.0, 1.0);
  float dist   = mix(a.dist, b.dist, h) - k * h * (1.0 - h);
  vec4  color  = mix(a.color, b.color, h);
  uint  shapeID = a.dist >= b.dist ? a.shapeID : b.shapeID;
  return SdResult(dist, h, vec3(0.0), 1.0, color, shapeID);
}

// SMOOTH-SUBTRACT
SdResult opSmoothSubtractMat(SdResult a, SdResult b, float k) {
  float h      = clamp(0.5 - 0.5 * (a.dist + b.dist) / k, 0.0, 1.0);
  float dist   = mix(a.dist, -b.dist, h) + k * h * (1.0 - h);
  vec4  color  = mix(a.color, b.color, h);
  uint  shapeID = a.dist <= -b.dist ? a.shapeID : b.shapeID;
  return SdResult(dist, h, vec3(0.0), 1.0, color, shapeID);
}

// SMOOTH-INTERSECT
SdResult opSmoothIntersectMat(SdResult a, SdResult b, float k) {
  float h      = clamp(0.5 - 0.5 * (b.dist - a.dist) / k, 0.0, 1.0);
  float dist   = mix(b.dist, a.dist, h) + k * h * (1.0 - h);
  vec4  color  = mix(a.color, b.color, h);
  uint  shapeID = b.dist >= a.dist ? b.shapeID : a.shapeID;
  return SdResult(dist, h, vec3(0.0), 1.0, color, shapeID);
}
`,funcStart:()=>o?"SdResult sdScene(vec3 p) {":"float sdScene(vec3 p) {",varDecl:(m,g,x)=>{switch(m){case"vec3":return`  vec3  ${g} = ${x};`;case"vec4":return`  vec4  ${g} = ${x};`;case"f32":case"float":return`  float ${g} = ${x};`;case"u32":case"uint":return`  uint  ${g} = ${x};`;case"SdResult":return`  SdResult ${g} = ${x};`;default:throw new Error(`Unknown varDecl type: ${m}`)}},assign:(m,g)=>`  ${m} = ${g};`,ret:m=>`  return ${m};`,ternary:(m,g,x,_)=>_==="SdResult"?`selectSdResult(${g}, ${x}, ${m})`:`(${m} ? ${x} : ${g})`,fmtVal:m=>{if(typeof m=="number"){let g=m.toFixed(6);return g.includes(".")||(g+=".0"),g}if(Array.isArray(m)&&m.length===3)return`vec3(${m.map(g=>g.toFixed(6)).join(", ")})`;if(Array.isArray(m)&&m.length===4)return`vec4(${m.map(g=>g.toFixed(6)).join(", ")})`;if(Array.isArray(m)&&m.length===16)return`mat4(${m.map(g=>g.toFixed(6)).join(", ")})`;throw new Error(`GLSL fmtVal can't handle ${JSON.stringify(m)}`)},call:(m,g)=>`${m}(${g.join(", ")})`}},l=i[t]||i.wgsl;let u=0;function c(m){return`${m}_${u++}`}const d=new Set;function h(m){d.add(m.op),(m.modifiers||[]).forEach(g=>d.add(g.op)),(m.children||[]).forEach(h)}h(e);const f=[];if(n)for(let m of d){const g=vo[m];g&&f.push(cC(g,t),"")}f.push(l.header);function p(m,g){f.push(`  // node ${m.name||m.op}`);const x=c("scale_bak");f.push(`  let ${x}: f32 = scale;`);const _=c("p");f.push(l.varDecl("vec3",_,g));for(let b of m.modifiers||[]){const z=vo[b.op],O=ai[z.category]||new Set;if(b.op==="opTranslate")f.push(l.assign(_,`opTranslate(${_}, ${l.fmtVal(b.args.t)})`));else if(b.op==="opScale")f.push(l.assign(_,`opScale(${_}, ${l.fmtVal(b.args.s)})`)),f.push(l.assign("scale",`scale * ${l.fmtVal(b.args.s)}`));else if(b.op==="opTransform"){const D=b.args.transform;f.push(l.assign(_,l.call("opTransform",[_,l.fmtVal(D)])));const S=D[0],E=D[5],C=D[10],y=1e-6;if(Math.abs(S-E)<y&&Math.abs(S-C)<y){const A=1/S;f.push(l.assign("scale",`scale * ${A.toFixed(6)}`))}else console.warn(`Non-uniform inverse matrix on node ${m.op}`)}else{const D=[_];for(let S of Object.keys(z.args))O.has(S)||D.push(l.fmtVal(b.args[S]));f.push(l.assign(_,l.call(b.op,D)))}}if(m.op in vo.DISTANCE_FUNCTIONS){const b=vo[m.op],z=ai[b.category]||new Set,O=[_];for(let A of Object.keys(b.args))z.has(A)||O.push(l.fmtVal(m.args[A]));const D=c("d");if(f.push(l.varDecl("f32",D,l.call(m.op,O))),!o){const A=c("d_scaled");return f.push(l.varDecl("f32",A,`${D} * scale`)),f.push(`  scale = ${x};`),A}const S=c("r"),E=m.material||{r:0,g:0,b:0,a:1},C=l.fmtVal([E.r,E.g,E.b,E.a]),y=m.id!=null?`${m.id}u`:"0u";return f.push(l.varDecl("SdResult",S,`SdResult(${D} * scale, 0.0, ${l.fmtVal([0,0,0])}, 1.0, ${C}, ${y})`)),f.push(`  scale = ${x};`),S}if(a.has(m.op)||vo[m.op].category==="DISPLACEMENT_OPS"){const b=(m.children||[]).map(z=>p(z,_));if(b.length===0)if(o){const z=c("r");return f.push(l.varDecl("SdResult",z,`SdResult(1e6 * scale, 0.0, ${l.fmtVal([0,0,0])}, 1.0, ${l.fmtVal([0,0,0,0])}, 0u)`)),f.push(`  scale = ${x};`),z}else{const z=c("d");return f.push(`  scale = ${x};`),f.push(l.varDecl("f32",z,"0.0")),z}if(o){const z=c("r");f.push(l.varDecl("SdResult",z,b[0]));for(let O=1;O<b.length;O++){const D=b[O];if(["opUnion","opSubtract","opIntersect"].includes(m.op))f.push(l.assign(z,`${m.op}Mat(${z}, ${D})`));else{const S=m.args.k!=null?m.args.k:0,E=`${x} * ${l.fmtVal(S)}`;f.push(l.assign(z,`${m.op}Mat(${z}, ${D}, ${E})`))}}return f.push(`  scale = ${x};`),z}else{if(b.length===1)return f.push(`  scale = ${x};`),b[0];const z=vo[m.op],O=ai[z.category]||new Set,D=Object.keys(z.args).filter(C=>!O.has(C)).map(C=>l.fmtVal(m.args[C])),S=l.call(m.op,[b[0],b[1],...D]),E=c("d");f.push(l.varDecl("f32",E,S));for(let C=2;C<b.length;C++)f.push(l.assign(E,l.call(m.op,[E,b[C],...D])));return f.push(`  scale = ${x};`),E}}throw new Error(`Unsupported op: ${m.op}`)}f.push(i[t].funcStart()),f.push("  var scale: f32 = 1.0;");const v=p(e,"p");return f.push(`  return ${v};`),f.push("}"),f.join(`
`)}const k0={};for(const e in vo)for(const t in vo[e])k0[t]={category:e,def:vo[e][t]};function Bg(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.every((n,o)=>n===t[o]):e===t}const dm={DISTANCE_FUNCTIONS:new Set(["p"]),BOOLEAN_OPS:new Set(["d1","d2"]),DISPLACEMENT_OPS:new Set(["p","d1","d2"]),POSITIONING_OPS:new Set(["p"]),PRIMITIVE_OPS:new Set(["p","d"])};class Ng{constructor({op:t,args:n={},name:o=null,id:a=null},s,r=null){a!=null?(this.id=Number(a),s.registerId(this.id,this)):this.id=s.allocateId(this),this.op=t,this.name=o,this.scene=s,this.parent=r,this.onChange=()=>{this.scene?.onNeedsRedrawObservable.notifyObservers(!0)},this.onChangeDepth=()=>{this.scene?.onNeedsRedrawDepthObservable.notifyObservers(!0)},this.def=vo?.[t]??dr[t],this.args=new Proxy({...n},{set:(i,l,u)=>{const c=i[l];return Bg(c,u)?(i[l]=u,!0):(i[l]=u,this.onChange&&this.onChange(l,u),!0)}})}patch(t,n){}}function dC(e,t){return new Proxy({...e},{set:(n,o,a)=>{const s=n[o];return Bg(s,a)||(n[o]=a,Array.isArray(t)?t.forEach(r=>r(o,a)):t(o,a)),!0}})}class Nl extends Ng{constructor({op:t,args:n={},hidden:o={}},a,s=null){super(...arguments),this.hidden={viewport:!!o.viewport,render:!!o.render}}setHidden(t,n){this.hidden[t]!==n&&(this.hidden={...this.hidden,[t]:n},this.onChange())}config(){return{op:this.op,args:JSON.parse(JSON.stringify(this.args)),...this.hidden.viewport||this.hidden.render?{hidden:{...this.hidden}}:{}}}}class Fl extends Ng{constructor({material:t={},modifiers:n=[],children:o=[],hidden:a={},view:s=null},r,i=null){super(...arguments),this.view=s,this.hidden={viewport:!!a.viewport,render:!!a.render},this.material=dC(t,()=>this.onChange()),this.modifiers=n?.length?n.map(l=>new Nl(l,r,this)):[],this.children=[];for(const l of o)this.children.push(new Fl(l,r,this))}addModifier(t,n={}){const o=this.scene._makeConfigFromLib(t);o.args={...o.args,...n};const a=new Nl(o,this.scene,this);return this.modifiers.push(a),this.scene.updateAdapters(),a}setHidden(t,n){this.hidden[t]!==n&&(this.hidden={...this.hidden,[t]:n},this.onChange())}removeModifier(t){this.modifiers.splice(t,1),this.scene.updateAdapters()}moveModifier(t,n){t===n||!this.modifiers[t]||(this.modifiers.splice(n,0,...this.modifiers.splice(t,1)),this.scene.updateAdapters(),this.onChange())}addChild(t){const n=new Fl(t,this.scene,this);return this.children.push(n),this.scene.updateAdapters(),n}removeChild(t){const n=typeof t=="number"?this.children.find(s=>s.id===t):t;if(!n)return!1;const o=s=>{for(const r of s.children)o(r);this.scene.releaseId(s.id)};o(n);const a=this.children.indexOf(n);return a!==-1&&this.children.splice(a,1),n.parent=null,this.scene.updateAdapters(),!0}snapshot(){return{...this.serialize(!1),id:this.id,modifiers:this.modifiers.map(t=>({...t.config(),id:t.id})),children:this.children.map(t=>t.snapshot())}}serialize(t=!1){let n={op:this.op,args:{...this.args},material:{...this.material},modifiers:this.modifiers.map(o=>o.config()),children:[]};return n=JSON.parse(JSON.stringify(n)),t&&(n.children=this.children.map(o=>o.serialize(!0))),this.name!=null&&(n.name=this.name),(this.hidden?.viewport||this.hidden?.render)&&(n.hidden={...this.hidden}),this.view&&(n.view=JSON.parse(JSON.stringify(this.view))),n}toGLSL(t){return this._generateShader("glsl",t)}toWGSL(t){return this._generateShader("wgsl",t)}_generateShader(t,n){return uC(this,t,n)}_safeName(t){return t.replace(/\W+/g,"_")}_safeTemp(t,n){return`${t}_${Math.random().toString(36).slice(2,5)} = ${n}`}_formatVal(t,n,o=s=>`vec${s}<f32>`,a="mat4x4<f32>"){if(Array.isArray(t))return`${n.startsWith("vec")?o(t.length):a}(${t.map(i=>i.toFixed(8)).join(", ")})`;let s=t.toFixed(8);return s.includes(".")||(s+=".0"),s}_emit(t,{vec:n,mat4:o}){const{category:a,def:s}=k0[this.op];let r=t;for(const u of this.modifiers){const c=k0[u.op],h=Object.keys(c.def.args).filter(f=>!dm[c.category].has(f)).map(f=>{if(u.op==="opTransform"&&f==="transform"){const p=u.args[f].map(v=>this._fmtNum(v)).join(", ");return`${o}(${p})`}return this._lit(u.args[f],c.def.args[f],{vec:n,mat4:o})});r=`${u.op}(${r}${h.length?", "+h.join(", "):""})`}const i=(this.children||[]).map(u=>u._emit("p",{vec:n,mat4:o})),l=Object.keys(s.args).filter(u=>!dm[a].has(u)).map(u=>this._lit(this.args[u],s.args[u],{vec:n,mat4:o}));if(a==="DISTANCE_FUNCTIONS"||a==="PRIMITIVE_OPS"){const u=`${this.op}(${[r,...l].join(", ")})`;let c=1;const d=this.modifiers.find(p=>p.op==="opScale"),h=this.modifiers.find(p=>p.op==="opTransform");if(d)c=d.args.s;else if(h){const p=h.args.transform;c=Math.hypot(p[0],p[1],p[2])}const f=this._fmtNum(c);return`(${u}) * ${f}`}if(a==="BOOLEAN_OPS"||a==="DISPLACEMENT_OPS"){let u=i[0];const c=i.slice(1),d=l.join(", ");for(const h of c)u=d?`${this.op}(${u}, ${h}, ${d})`:`${this.op}(${u}, ${h})`;return u}throw new Error(`Unsupported category "${a}" for "${this.op}"`)}_lit(t,n,{vec:o,mat4:a}){if(Array.isArray(t)&&n.startsWith("mat4")){const s=t.map(r=>this._fmtNum(r)).join(", ");return`${a}(${s})`}if(Array.isArray(t)){const s=(n.match(/^vec(\d+)/)||[])[1]||t.length,r=t.map(i=>this._fmtNum(i)).join(", ");return`${o(s)}(${r})`}return this._fmtNum(t)}_fmtNum(t){let n=t.toString();return!n.includes(".")&&!n.toLowerCase().includes("e")&&(n+=".0"),n}}class fC{constructor(t){if(!t)throw new Error("SDFScene requires a valid scene JSON");this.nextId=1,this.freeIds=[],this.usedIds=new Set,this.nodeMap=new Map,this.modifierMap=new Map,this.adapters=new Set,this._setRoot(t),this.world=ds(t.world),this.meshes=t.meshes??[],this.onWorldChangedObservable=new Mn,this.onNeedsRedrawObservable=new Mn,this.onNeedsRedrawDepthObservable=new Mn,this.selectedNodeId=0,this.onNodeSelectedObservable=new Mn}_setRoot(t){this.root=new Fl(t,this,null)}restore(t){this.nextId=1,this.freeIds=[],this.usedIds=new Set,this.nodeMap=new Map,this.modifierMap=new Map,this._setRoot(t),this.setWorld(t.world,!1),this.meshes=t.meshes??[],this.updateAdapters()}snapshot(){return{...this.root.snapshot(),world:JSON.parse(JSON.stringify(this.world)),...this.meshes.length?{meshes:JSON.parse(JSON.stringify(this.meshes))}:{}}}setWorld(t,n=!0){this.world=ds(t),this.onWorldChangedObservable.notifyObservers(this.world),n&&this.onNeedsRedrawObservable.notifyObservers(!0)}registerAdapter(t){this.adapters.add(t)}updateAdapters(){for(let t of this.adapters)t.sync();this.onNeedsRedrawObservable.notifyObservers(!0)}_reserveId(t,n){const o=Number(t);if(!Number.isInteger(o)||o<1)throw new Error(`Invalid ID: ${t}`);if(this.usedIds.has(o))throw new Error(`Duplicate ID: ${o}`);this.usedIds.add(o),o>=this.nextId&&(this.nextId=o+1),n instanceof Nl?this.modifierMap.set(o,n):this.nodeMap.set(o,n)}_allocateId(t){let n;return this.freeIds.length?(this.freeIds.sort((o,a)=>o-a),n=this.freeIds.shift()):n=this.nextId++,this.usedIds.add(n),t instanceof Nl?this.modifierMap.set(n,t):this.nodeMap.set(n,t),n}_freeId(t){const n=Number(t);this.usedIds.delete(n)&&(this.freeIds.push(n),this.nodeMap.delete(n),this.modifierMap.delete(n))}registerId(t,n){this._reserveId(t,n)}allocateId(t){return this._allocateId(t)}releaseId(t){this._freeId(t)}findNodeById(t){return this.nodeMap.get(Number(t))||null}findModifierById(t){return this.modifierMap.get(Number(t))||null}getDescendentById(t){const n=Number(t);return this.nodeMap.get(n)??this.modifierMap.get(n)??null}traverse(t){function n(o){t(o);for(let a of o.children)n(a)}n(this.root)}removeNodeById(t){const n=this.findNodeById(t);if(!n)throw new Error(`Node ${t} not found`);if(!n.parent)throw new Error("Cannot remove the root node");const o=n.parent.removeChild(n);if(o){const a=s=>{for(let r of s.children)a(r);for(let r of s.modifiers)this.releaseId(r.id);this.releaseId(s.id)};a(n)}return o}addNode(t,n){const o=typeof t=="number"?this.findNodeById(t):t;if(!o)throw new Error(`Parent node ${t} not found`);const a=this._makeConfigFromLib(n);return o.addChild(a)}duplicateNode(t,n=!1){const o=typeof t=="number"?this.findNodeById(t):t;if(!o)throw new Error(`Node ${t} not found`);if(!o.parent)throw new Error("Cannot duplicate the root node");const a=o.serialize(n);return o.parent.addChild(a)}moveNode(t,n,o){const a=this.findNodeById(t),s=this.findNodeById(n);if(!a?.parent||!s)return!1;for(let i=s;i;i=i.parent)if(i===a)return!1;const r=a.parent.children;return r.splice(r.indexOf(a),1),s.children.splice(Math.max(0,Math.min(o,s.children.length)),0,a),a.parent=s,this.updateAdapters(),!0}_makeConfigFromLib(t){let n=null;for(const o of Object.values(vo))if(o[t]){n=o[t];break}if(n??=dr[t],!n)throw new Error(`Unknown SD_LIB op "${t}"`);return n.getInstance()}_defaultValueForType(t){if(t==="f32")return 0;const n=t.match(/^vec(\d+)f$/);return n?Array(parseInt(n[1],10)).fill(0):null}}const hC=["opTranslate","opRotateX","opRotateY","opRotateZ","opScale"],fm=(e,t)=>e.modifiers.filter(n=>!t.includes(n.op)||void e.scene.releaseId(n.id));class pC{constructor(t,n){this.sdfScene=t,this.babylonScene=n,this.nodeMap=new Map,this.sync()}sync(){this.sdfScene.traverse(t=>{this.nodeMap.has(t)||this.nodeMap.set(t,this._createMeshFromNode(t))});for(let[t,n]of this.nodeMap)this._nodeStillInScene(t)||(n.dispose(),this.nodeMap.delete(t))}_nodeStillInScene(t){let n=!1;return this.sdfScene.traverse(o=>{o===t&&(n=!0)}),n}_getNodeById(t){let n=null;return this.sdfScene.traverse(o=>{(o.id===t||o.name===t)&&(n=o)}),n}_createMeshFromNode(t){const n=Cl.CreateBox(t.id||t.name||"bbox",{size:1},this.babylonScene);n.isVisible=!1,n.isPickable=!1,n.name=`node_${t.id}`,this._applyModifiersToMesh(t,n);for(let o of t.modifiers)o.onChange=()=>this._applyModifiersToMesh(t,n);return n.registerAfterWorldMatrixUpdate(()=>{if(this._applying||n.getWorldMatrix().equals(n.metadata.placed))return;const o=new pe,a=new pn,s=new pe;n.getWorldMatrix().decompose(o,a,s);const{x:r,y:i,z:l}=s,{x:u,y:c,z:d}=a.toEulerAngles(),{x:h}=o;function f(g,x,_=1e-5){return Math.abs(x-g)<_}const p={opTranslate:!f(r,0)||!f(i,0)||!f(l,0),opRotateX:!f(u,0),opRotateY:!f(c,0),opRotateZ:!f(d,0),opScale:!f(h,1)},v=g=>t.modifiers.some(x=>x.op===g);if(Object.entries(p).some(([g,x])=>x&&!v(g))||v("opTransform")){t.modifiers=fm(t,hC);const _=[...n.getWorldMatrix().clone().invert().m];let k=t.modifiers.find(b=>b.op==="opTransform");k?k.args.transform=_:t.modifiers.push(new Nl({op:"opTransform",args:{transform:_}},t.scene,t))}else this._writeBackModifier(t,"opTranslate",[r,i,l]),this._writeBackModifier(t,"opRotateX",u),this._writeBackModifier(t,"opRotateY",c),this._writeBackModifier(t,"opRotateZ",d),this._writeBackModifier(t,"opScale",h),v("opTransform")&&(t.modifiers=fm(t,["opTransform"]))}),n}_applyModifiersToMesh(t,n){if(n.parent)return;const o=t.modifiers.find(d=>d.op==="opTransform");if(o){const h=yn.FromArray(o.args.transform).clone().invert(),f=new pe,p=new pn,v=new pe;return h.decompose(f,p,v),n.position.copyFrom(v),n.scaling.copyFrom(f),n.rotationQuaternion=p,this._follow(n)}const a=d=>t.modifiers.find(h=>h.op===d)?.args,s=a("opTranslate")?.t??[0,0,0],r=a("opRotateX")?.a??0,i=a("opRotateY")?.a??0,l=a("opRotateZ")?.a??0,u=a("opScale")?.s??1,c=u!=null?[u,u,u]:[1,1,1];n.position.set(...s),n.rotation.set(r,i,l),n.scaling.set(...c),this._follow(n)}_follow(t){this._applying=!0;try{t.metadata={...t.metadata,placed:t.computeWorldMatrix(!0).clone()}}finally{this._applying=!1}}_writeBackModifier(t,n,o){const a=t.modifiers.find(i=>i.op===n);if(!a)return;const s=(i,l)=>Array.isArray(i)?i.length===l.length&&i.every((u,c)=>u===l[c]):i===l;let r=n==="opTranslate"?a.args.t:n==="opScale"?a.args.s:a.args.a;s(r,o)||(n==="opTranslate"?a.args.t=o:n==="opScale"?a.args.s=o:a.args.a=o)}}function mC(e,t){const n=new pC(e,t);return{sdf:e,adapter:n}}const hm={x:pe.Right(),y:pe.Up(),z:pe.Forward()},Fg=(e,t)=>e.getMeshByName("node_"+t.id);function Vg(e,t){let n=yn.Identity();for(let o=t.parent;o;o=o.parent){const a=Fg(e,o);a&&(n=n.multiply(a.computeWorldMatrix(!0)))}return n}const pm=(e,t)=>yn.Translation(-e.x,-e.y,-e.z).multiply(t).multiply(yn.Translation(e.x,e.y,e.z));function vC(e,t){const n=t-1;return yn.FromValues(1+n*e.x*e.x,n*e.x*e.y,n*e.x*e.z,0,n*e.y*e.x,1+n*e.y*e.y,n*e.y*e.z,0,n*e.z*e.x,n*e.z*e.y,1+n*e.z*e.z,0,0,0,0,1)}function gC({scene:e,camera:t,nodes:n}){const o=e.getEngine(),a=n.map(v=>{const m=Fg(e,v);if(!m)return null;const g=m.computeWorldMatrix(!0).clone(),x=Vg(e,v);return{mesh:m,local:g,parentInverse:x.clone().invert(),world:g.multiply(x)}}).filter(Boolean),s=a.reduce((v,m)=>v.addInPlace(m.world.getTranslation()),pe.Zero()).scaleInPlace(1/Math.max(1,a.length)),r=()=>t.viewport.toGlobal(o.getRenderWidth(),o.getRenderHeight()),i=v=>{const m=pe.Project(v,yn.Identity(),e.getTransformMatrix(),r());return new pe(m.x,m.y,m.z)},l=(v,m,g)=>pe.Unproject(new pe(v,m,g),o.getRenderWidth(),o.getRenderHeight(),yn.Identity(),t.getViewMatrix(),t.getProjectionMatrix()),u=i(s),c=v=>new jc(v.x,v.y),d=(v,m,g)=>m?g?pe.TransformNormal(hm[m],v.world).normalize():hm[m].clone():s.subtract(t.globalPosition).normalize();function h(v){const m=pe.Cross(v,Math.abs(v.y)<.9?pe.Up():pe.Right()).normalize(),g=c(i(s.add(m))).subtract(c(u)),x=c(i(s.add(pe.TransformNormal(m,yn.RotationAxis(v,.01))))).subtract(c(u)),_=g.x*x.y-g.y*x.x;return Math.abs(_)<1e-9?1:Math.sign(_)}function f(v){for(const m of a){const g=m.world.multiply(v(m)).multiply(m.parentInverse),x=new pe,_=new pn,k=new pe;g.decompose(x,_,k),m.mesh.scaling.copyFrom(x),m.mesh.rotationQuaternion=_,m.mesh.position.copyFrom(k)}}function p({mode:v,axis:m,local:g,amount:x,from:_,to:k}){const b=a[0];if(!b)return 0;const z=x!==void 0;if(v==="translate"){if(!m&&!z){const y=l(k.x,k.y,u.z).subtract(l(_.x,_.y,u.z));return f(()=>yn.Translation(y.x,y.y,y.z)),y.asArray()}const D=m??"x",S=d(b,D,g),E=c(i(s.add(S))).subtract(c(u)),C=z?x:jc.Dot(k.subtract(_),E)/Math.max(E.lengthSquared(),1e-9);return f(y=>{const A=d(y,D,g).scale(C);return yn.Translation(A.x,A.y,A.z)}),C}if(v==="rotate"){const D=h(d(b,m,g)),S=z?x*Math.PI/180:Math.atan2(k.y-u.y,k.x-u.x)-Math.atan2(_.y-u.y,_.x-u.x);return f(E=>pm(s,yn.RotationAxis(d(E,m,g),D*S))),S*180/Math.PI}const O=z?x:k.subtract(c(u)).length()/Math.max(_.subtract(c(u)).length(),1);return f(D=>pm(s,m?vC(d(D,m,g),O):yn.Scaling(O,O,O))),O}return{pivot:c(u),set:p,cancel:()=>f(()=>yn.Identity())}}function yC(e,t,n,o,a,s,r,i){const l=e.getEngine();var u=null;const c=K=>`${K.toFixed(4)} m`;function d({mode:K,axis:le,local:me,shown:_e,inputStr:He}){const Pe=le?` along ${me?"local":"global"} ${le.toUpperCase()}`:"",he=He?`[${He}|] = `:"";return Array.isArray(_e)?`D: ${_e.map(c).join(" | ")} (${c(Math.hypot(..._e))})`:K==="translate"?`D: ${he}${c(_e)} (${c(Math.abs(_e))})${Pe}`:K==="rotate"?`Rot: ${he}${_e.toFixed(2)}°${Pe}`:le?`Scale: ${he}${_e.toFixed(4)}${Pe}`:`Scale X: ${he}${_e.toFixed(4)}  Y: ${_e.toFixed(4)}  Z: ${_e.toFixed(4)}`}function h(){return r?.release(),o.transforming=!1,o.transform_header="",{mode:null,axis:null,amount:0,inputStr:"",local:!1,tool:null,from:null,current:null}}var f=h();const p=()=>o.trigger_redraw=Math.max(o.trigger_redraw,3);function v(K){f=h(),u=e.getMeshByName("node_"+K),p()}function m(){const K=f;if(!K.mode||!K.tool)return;const le=K.inputStr!=="";(le||K.current)&&(K.shown=K.tool.set({mode:K.mode,axis:K.axis,local:K.local,amount:le?K.amount:void 0,from:K.from,to:K.current})),o.transform_header=d({...K,shown:K.shown??(K.mode==="scale"?1:0)}),!(!le&&!K.current)&&a.onNeedsRedrawObservable.notifyObservers(!0)}let g=null;e.actionManager=new ec(e),e.actionManager.registerAction(new Jd(ec.OnKeyDownTrigger,function(K){var le=K.sourceEvent.key,me=le.toLowerCase();if(me==="delete"){f=h();for(const _e of Wr(o,a))a.removeNodeById(_e.id);l0(o);return}if(me==="g"&&(K.sourceEvent.ctrlKey||K.sourceEvent.metaKey)&&!f.mode){K.sourceEvent.preventDefault(),o.group=(o.group??0)+1;return}if((me==="b"||me==="c")&&!f.mode&&!K.sourceEvent.ctrlKey&&!K.sourceEvent.metaKey&&!K.sourceEvent.altKey){i?.[me==="b"?"box":"circle"]();return}if(me==="h"&&!f.mode&&!K.sourceEvent.ctrlKey&&!K.sourceEvent.metaKey){x(K.sourceEvent);return}if(me==="a"&&K.sourceEvent.shiftKey&&!f.mode&&!K.sourceEvent.ctrlKey&&!K.sourceEvent.metaKey){K.sourceEvent.preventDefault(),o.add=(o.add??0)+1;return}if(!(!f.mode&&Av(K.sourceEvent,o,a))){if(me==="z"&&!f.mode&&!K.sourceEvent.ctrlKey&&!K.sourceEvent.metaKey&&!K.sourceEvent.repeat){const _e=n.display;if(K.sourceEvent.altKey)_e.wireframe.xray=_e.wireframe.xray===!1;else if(K.sourceEvent.shiftKey){const He=_e.shading==="wireframe"?g??"solid":"wireframe";g=_e.shading==="wireframe"?null:_e.shading,_e.shading=He}else o.pie=(o.pie??0)+1;K.sourceEvent.preventDefault();return}if(me==="i"&&K.sourceEvent.ctrlKey&&K.sourceEvent.altKey&&(e.debugLayer.isVisible()?e.debugLayer.hide():f2(()=>import("./babylon.inspector.bundle.max-DFVcli-I.js").then(_e=>_e.b),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])).then(()=>e.debugLayer.show())),me==="d"&&K.sourceEvent.shiftKey){const _e=Wr(o,a).map(He=>a.duplicateNode(He.id,!0));_e.length&&(f=h(),o.selection=_e.map(He=>He.id),o.selected_shape_id=_e.at(-1).id,Kt(()=>k("g")))}}}));function x(K){if(K.altKey){const _e=[];a.traverse(He=>He.hidden?.viewport&&(He.setHidden("viewport",!1),_e.push(He.id))),_e.length&&(o.selection=_e,o.selected_shape_id=_e.at(-1));return}const le=Wr(o,a),me=K.shiftKey?_(le):le;for(const _e of me)_e.setHidden("viewport",!0);K.shiftKey||l0(o)}function _(K){const le=new Set(K),me=new Set;for(const He of K)for(let Pe=He.parent;Pe;Pe=Pe.parent)me.add(Pe);const _e=[];for(const He of me)for(const Pe of He.children)!me.has(Pe)&&!le.has(Pe)&&_e.push(Pe);return _e}function k(K,le){var me=K.toLowerCase();if(["r","s","g"].includes(me)&&!le?.ctrlKey&&!le?.metaKey&&!le?.altKey&&!le?.shiftKey){f=h();const _e=Wr(o,a,!0);if(!_e.length)return;f.mode=me==="r"?"rotate":me==="s"?"scale":"translate",f.tool=gC({scene:e,camera:t,nodes:_e}),o.transforming=!0,f.from=C??f.tool.pivot,m()}else if(["x","y","z"].includes(me)){const _e=f;_e.axis!==me?Object.assign(_e,{axis:me,local:!1}):_e.local?Object.assign(_e,{axis:null,local:!1}):_e.local=!0,m()}else me==="backspace"?(f.inputStr.length>0&&(f.inputStr=f.inputStr.slice(0,-1)),f.amount=f.inputStr===""?void 0:parseFloat(f.inputStr),m()):me==="enter"?f=h():me==="-"&&f.mode?(f.inputStr=f.inputStr.startsWith("-")?f.inputStr.slice(1):"-"+f.inputStr,f.amount=parseFloat(f.inputStr)||void 0,m()):me==="escape"?b():(!isNaN(parseInt(K))||me===".")&&(f.inputStr+=K,f.amount=parseFloat(f.inputStr),m())}function b(){f.tool&&(f.tool.cancel(),a.onNeedsRedrawObservable.notifyObservers(!0)),f=h()}e.actionManager.registerAction(new Jd(ec.OnKeyDownTrigger,function(K){var le=K.sourceEvent.key;k(le,K.sourceEvent)})),Ce(Zr(o,"selected_shape_id"),(K,le)=>{a.onNodeSelectedObservable.notifyObservers([K,le]),v(K)},{immediate:!0});const z=l.getRenderingCanvas();let O=null;const D=K=>O=[K.clientX,K.clientY];async function S(K){const le=O&&Math.hypot(K.clientX-O[0],K.clientY-O[1])>4;if(!f.mode&&!le){const me=await s(K.offsetX,K.offsetY);me!==void 0&&(K.shiftKey?nh:vi)(o,me)}f.mode&&(f=new h),p()}z.addEventListener("click",S),z.addEventListener("pointerdown",D);const E=()=>document.activeElement?.closest?.("input, textarea, [contenteditable]")||z.focus({preventScroll:!0});z.addEventListener("pointerenter",E),e.onDisposeObservable.add(()=>{z.removeEventListener("click",S),z.removeEventListener("pointerdown",D),z.removeEventListener("pointerenter",E)}),z.tabIndex=0;let C=null;e.onPointerMove=function(K){const le=z.getBoundingClientRect();C=new jc((K.clientX-le.left)*l.getRenderWidth()/le.width,(K.clientY-le.top)*l.getRenderHeight()/le.height),f.mode&&(f.current=C,f.inputStr===""&&m())};const y={initial:{alpha:t.alpha,beta:t.beta,radius:t.radius,target:t.getTarget().clone(),mode:t.mode},backup:null,lastView:null};function A(){y.backup={alpha:t.alpha,beta:t.beta,radius:t.radius,target:t.getTarget().clone(),mode:t.mode}}function M(){y.backup&&(t.alpha=y.backup.alpha,t.beta=y.backup.beta,t.radius=y.backup.radius,t.setTarget(y.backup.target),$(y.backup.mode))}const F=()=>Math.min(Math.max(t.radius*.005,1e-4),1),$=K=>{t.mode=K,t.minZ=K===Uo.ORTHOGRAPHIC_CAMERA?-t.maxZ/2:F()};function W(K){y.lastView===K?(M(),y.lastView=null):(A(),B(K),y.lastView=K)}function B(K){switch(K){case"front":t.alpha=0,t.beta=Math.PI/2;break;case"back":t.alpha=Math.PI,t.beta=Math.PI/2;break;case"right":t.alpha=Math.PI/2,t.beta=Math.PI/2;break;case"left":t.alpha=-Math.PI/2,t.beta=Math.PI/2;break;case"top":t.alpha=0,t.beta=0;break;case"bottom":t.alpha=0,t.beta=Math.PI;break;case"camera":t.alpha=y.initial.alpha,t.beta=y.initial.beta,t.radius=y.initial.radius,t.setTarget(y.initial.target),$(y.initial.mode);break}}function T(){if(t.mode===Uo.PERSPECTIVE_CAMERA){const K=Math.tan(t.fov/2)*t.radius,le=e.getEngine().getAspectRatio(t,!0);$(Uo.ORTHOGRAPHIC_CAMERA),t.orthoLeft=-K*le,t.orthoRight=K*le,t.orthoTop=K,t.orthoBottom=-K}else{const K=t.orthoTop;t.radius=K/Math.tan(t.fov/2),$(Uo.PERSPECTIVE_CAMERA)}}function V(K){const le=On.ToRadians(15);switch(K){case"left":t.alpha-=le;break;case"right":t.alpha+=le;break;case"up":t.beta=Math.max(.01,t.beta-le);break;case"down":t.beta=Math.min(Math.PI-.01,t.beta+le);break}}function q(K){const le=t.radius*.1,me=t.getTarget().clone(),_e=t.upVector.clone(),He=t.position.subtract(me).normalize(),Pe=pe.Cross(He,_e).normalize();switch(K){case"left":me.addInPlace(Pe.scale(-le));break;case"right":me.addInPlace(Pe.scale(le));break;case"up":me.addInPlace(_e.scale(le));break;case"down":me.addInPlace(_e.scale(-le));break}t.setTarget(me)}function N(){if(!u)return;const K=u.getBoundingInfo(),le=K.boundingSphere.centerWorld.clone(),me=K.boundingSphere.radiusWorld;A(),t.setTarget(le),t.radius=me*3,y.lastView=null}function H(){y.initial={alpha:t.alpha,beta:t.beta,radius:t.radius,target:t.getTarget().clone(),mode:t.mode}}e.actionManager.registerAction(new Jd(ec.OnKeyUpTrigger,function(K){const le=K.sourceEvent.key.toLowerCase(),me=K.sourceEvent.ctrlKey,_e=K.sourceEvent.altKey;if(!f.mode)switch(t.inertialAlphaOffset=0,t.inertialBetaOffset=0,le){case"1":W(me?"back":"front");break;case"3":W(me?"right":"left");break;case"7":W(me?"bottom":"top");break;case"5":T();break;case"0":me&&_e?H():W("camera");break;case"2":me?q("up"):V("up");break;case"4":me?q("left"):V("left");break;case"6":me?q("right"):V("right");break;case"8":me?q("down"):V("down");break;case"/":break;case".":N();break;case"+":t.radius*=.8;break}})),t.inputs.removeByType("ArcRotateCameraMouseWheelInput");const J=120,re=50,Z=1.2,ue=.1,ie=40;let te=0;const de=(K,le)=>le===1?K/3:le===2?K*10:Math.abs(K)<re?K/J:Math.sign(K)*Math.max(1,Math.round(Math.abs(K)/J)),ke=K=>K.ctrlKey&&K.deltaMode===0&&Math.abs(K.deltaY)<re,Ie=()=>t.mode===Uo.ORTHOGRAPHIC_CAMERA?(t.orthoTop-t.orthoBottom)/2:t.radius*Math.tan(t.fov/2);function $e(K){if(t.mode!==Uo.ORTHOGRAPHIC_CAMERA)return t.radius=Math.max(t.lowerRadiusLimit??0,t.radius*K);t.orthoLeft*=K,t.orthoRight*=K,t.orthoTop*=K,t.orthoBottom*=K}t.panningInertia=0,e.onBeforeRenderObservable.add(()=>{t.panningSensibility=z.clientHeight/(2*Ie()),t.mode!==Uo.ORTHOGRAPHIC_CAMERA&&(t.minZ=F())});function De(K,le){const me=Ie()*ue,_e=t.getDirection(pe.Right()),He=t.getDirection(pe.Up());t.target.addInPlace(_e.scale(K*me).addInPlace(He.scale(le*me)))}z.addEventListener("wheel",K=>{K.preventDefault();const le=de(K.deltaY,K.deltaMode);o.trigger_redraw=Math.max(o.trigger_redraw,3),ke(K)||!(K.ctrlKey||K.shiftKey)?te+=Math.log(Z)*le:K.ctrlKey?De(le,0):De(0,-(K.deltaY?le:de(K.deltaX,K.deltaMode)))},{passive:!1});let Oe=0;e.onBeforeRenderObservable.add(()=>{const K=performance.now(),le=Math.min(K-Oe,100);if(Oe=K,Math.abs(te)<1e-4)return te=0;const me=te*(1-Math.exp(-le/ie));$e(Math.exp(me)),te-=me})}const rr=256,bC=new URL("/sdf-editor/assets/brdf-SgUEGSKO.png",import.meta.url);let xC=null;function Lg(e){if(e.environmentBRDFTexture)return e.environmentBRDFTexture;const t=new Jm(null,rr,rr,lo.TEXTUREFORMAT_RGBA,e,!1,!1,Vh.BILINEAR_SAMPLINGMODE,lo.TEXTURETYPE_HALF_FLOAT);return t.name="EnvironmentBRDFTexture",t.wrapU=t.wrapV=Vh.CLAMP_ADDRESSMODE,t.getInternalTexture().isReady=!1,e.environmentBRDFTexture=t,(xC??=_C()).then(n=>e.isDisposed||t.update(n)),t}async function _C(){const e=await wC(new Uint8Array(await(await fetch(bC)).arrayBuffer())),t=new Float16Array(rr*rr*4);for(let n=0;n<t.length;n+=4){const o=e[n+3]/255;for(let a=0;a<3;a++)t[n+a]=(e[n+a]/255)**2.2/o;t[n+3]=1}return t}async function wC(e){const t=new DataView(e.buffer),n=[];for(let r=8;r<e.length;){const i=t.getUint32(r);String.fromCharCode(...e.subarray(r+4,r+8))==="IDAT"&&n.push(e.subarray(r+8,r+8+i)),r+=12+i}const o=new Uint8Array(await new Response(new Blob(n).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),a=rr*4,s=new Uint8Array(rr*a);for(let r=0;r<rr;r++){const i=o[r*(a+1)],l=o.subarray(r*(a+1)+1,(r+1)*(a+1));for(let u=0;u<a;u++){const c=r*a+u,d=u>=4?s[c-4]:0,h=r?s[c-a]:0,f=u>=4&&r?s[c-a-4]:0;s[c]=l[u]+[0,d,h,d+h>>1,SC(d,h,f)][i]&255}}return s}function SC(e,t,n){const o=e+t-n,a=Math.abs(o-e),s=Math.abs(o-t),r=Math.abs(o-n);return a<=s&&a<=r?e:s<=r?t:n}const Vr=8,Xr=256,hu=32,Lr=12,kC={wgsl:`varying vUV: vec2f;
uniform size: f32;
var sdfDepth: texture_2d<f32>;
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let at = vec2i(fragmentInputs.position.xy) * ${Vr};
  var least = 1e30;
  for (var y = 0; y < ${Vr}; y++) {
    for (var x = 0; x < ${Vr}; x++) {
      least = min(least, textureLoad(sdfDepth, at + vec2i(x, y), 0).r);
    }
  }
  var out: FragmentOutputs;
  out.color = vec4f(least, 0.0, 0.0, 1.0);
  return out;
}`,glsl:`precision highp float;
varying vec2 vUV;
uniform float size;
uniform highp sampler2D sdfDepth;
void main(void) {
  ivec2 at = ivec2(gl_FragCoord.xy) * ${Vr};
  float least = 1e30;
  for (int y = 0; y < ${Vr}; y++) {
    for (int x = 0; x < ${Vr}; x++) {
      least = min(least, texelFetch(sdfDepth, at + ivec2(x, y), 0).r);
    }
  }
  gl_FragColor = vec4(least, 0.0, 0.0, 1.0);
}`},kh=["sdfLeastNear","sdfLeastFar"],zC={"!\\bshadow\\s*=\\s*computeShadowWithPCSS(16|32|64)\\(":"shadow = sdfSoftShadow("},TC={wgsl:`var sdfLeastNear: texture_2d<f32>;
var sdfLeastFar: texture_2d<f32>;
// the least depth in the box of the pyramid's texels around uv that reach holds, at most 4 by 4 of them
fn sdfNearestCaster(uv: vec2f, reach: f32) -> f32 {
  let near = reach * ${Xr}.0 <= 1.5;
  let size = select(${hu}.0, ${Xr}.0, near);
  let low = vec2i(floor(uv * size - min(reach * size, 1.5)));
  var least = 2.0;
  for (var y = 0; y < 4; y++) {
    for (var x = 0; x < 4; x++) {
      let t = clamp(low + vec2i(x, y), vec2i(0), vec2i(i32(size) - 1));
      if (near) { least = min(least, textureLoad(sdfLeastNear, t, 0).r); }
      else { least = min(least, textureLoad(sdfLeastFar, t, 0).r); }
    }
  }
  return least;
}
fn sdfSoftShadow(p: vec4f, depth: f32, depthTexture: texture_2d<f32>, depthSampler: sampler, shadowTexture: texture_depth_2d, shadowSampler: sampler_comparison, inverse: f32, lightSizeUV: f32, darkness: f32, falloff: f32) -> f32 {
  if (depth > 1.0 || depth < 0.0) { return 1.0; }
  let clip = p.xyz / p.w;
  let uv = 0.5 * clip.xy + vec2f(0.5);
#ifdef IS_NDC_HALF_ZRANGE
  let z = clip.z;
#else
  let z = 0.5 * clip.z + 0.5;
#endif
  let ratio = lightSizeUV * inverse;
  let direct = textureLoad(depthTexture, vec2i(uv / inverse), 0).r;
  let caster = select(sdfNearestCaster(uv, depth * ratio), direct, direct < depth);
  if (caster >= depth) { return 1.0; }
  let radius = max(0.5 * (depth - caster) * ratio, 1.5 * inverse);
  let turn = 6.2831853 * fract(52.9829189 * fract(dot(fragmentInputs.position.xy, vec2f(0.06711056, 0.00583715))));
  var lit = 0.0;
  for (var i = 0; i < ${Lr}; i++) {
    let a = f32(i) * 2.3999632 + turn;
    let at = uv + sqrt((f32(i) + 0.5) / ${Lr}.0) * radius * vec2f(cos(a), sin(a));
    lit += textureSampleCompareLevel(shadowTexture, shadowSampler, at, z);
  }
  let shade = mix(darkness, 1.0, lit / ${Lr}.0);
  return mix(shade, 1.0, smoothstep(1.0 - falloff, 1.00000012, clamp(dot(clip.xy, clip.xy), 0.0, 1.0)));
}`,glsl:`uniform highp sampler2D sdfLeastNear;
uniform highp sampler2D sdfLeastFar;
float sdfNearestCaster(vec2 uv, float reach) {
  bool near = reach * ${Xr}.0 <= 1.5;
  float size = near ? ${Xr}.0 : ${hu}.0;
  ivec2 low = ivec2(floor(uv * size - min(reach * size, 1.5)));
  float least = 2.0;
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) {
      ivec2 t = clamp(low + ivec2(x, y), ivec2(0), ivec2(int(size) - 1));
      least = min(least, near ? texelFetch(sdfLeastNear, t, 0).r : texelFetch(sdfLeastFar, t, 0).r);
    }
  }
  return least;
}
float sdfSoftShadow(vec4 p, float depth, sampler2D depthSampler, highp sampler2DShadow shadowSampler, float inverse, float lightSizeUV, float darkness, float falloff) {
  if (depth > 1.0 || depth < 0.0) return 1.0;
  vec3 clip = p.xyz / p.w;
  vec2 uv = 0.5 * clip.xy + vec2(0.5);
#ifdef IS_NDC_HALF_ZRANGE
  float z = clip.z;
#else
  float z = 0.5 * clip.z + 0.5;
#endif
  float ratio = lightSizeUV * inverse;
  float direct = texelFetch(depthSampler, ivec2(uv / inverse), 0).r;
  float caster = direct < depth ? direct : sdfNearestCaster(uv, depth * ratio);
  if (caster >= depth) return 1.0;
  float radius = max(0.5 * (depth - caster) * ratio, 1.5 * inverse);
  float turn = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float lit = 0.0;
  for (int i = 0; i < ${Lr}; i++) {
    float a = float(i) * 2.3999632 + turn;
    vec2 at = uv + sqrt((float(i) + 0.5) / ${Lr}.0) * radius * vec2(cos(a), sin(a));
    lit += texture(shadowSampler, vec3(at, z));
  }
  float shade = mix(darkness, 1.0, lit / ${Lr}.0);
  return mix(shade, 1.0, smoothstep(1.0 - falloff, 1.00000012, clamp(dot(clip.xy, clip.xy), 0.0, 1.0)));
}`},Gc=new WeakMap;function Gg(e){const t=Gc.get(e);if(t)return t.levels;const n=Jm.CreateRTexture(new Float32Array([2]),1,1,e,!1,!1,lo.TEXTURE_NEAREST_SAMPLINGMODE,lo.TEXTURETYPE_FLOAT);return Gc.set(e,{levels:[n,n],none:n}),Gc.get(e).levels}function MC(e,t){const n=e.getEngine(),o=n.isWebGPU?Rl.WGSL:Rl.GLSL,a=new q0(n),s=new P0({engine:n,name:"sdfLeastDepth",fragmentShader:kC[n.isWebGPU?"wgsl":"glsl"],useShaderStore:!1,uniformNames:["size"],samplerNames:["sdfDepth"],shaderLanguage:o}),r=m=>n.createRenderTargetTexture(m,{type:lo.TEXTURETYPE_FLOAT,format:lo.TEXTUREFORMAT_R,samplingMode:lo.TEXTURE_NEAREST_SAMPLINGMODE,generateDepthBuffer:!1,generateMipMaps:!1}),i=r(Xr),l=r(hu),u=[i,l].map(m=>new ev(m.texture));Gg(e);const c=Gc.get(e);let d=null,h=0;s.onApplyObservable.add(()=>{s.effect.setTexture("sdfDepth",d),s.effect.setFloat("size",h)});const f=t.getShadowMap(),p=()=>{s.effect.isReady()&&([[f,i,Xr],[u[0],l,hu]].forEach(([m,g,x])=>{d=m,h=x,a.render(s,g)}),c.levels=u)},v=f.onAfterRenderObservable.add(p);return{dispose(){f.onAfterRenderObservable.remove(v),c.levels=[c.none,c.none],s.dispose(),a.dispose(),i.dispose(),l.dispose()}}}const mm=new WeakMap,Ws=e=>mm.get(e)??mm.set(e,new ev(e)).get(e),CC=[0,1,2,3,4,5,6,7].map(e=>`#if defined(SHADOW${e}) && !defined(SHADOWCSM${e}) && !defined(SHADOWCUBE${e})
#define vPositionFromLight${e} (lightMatrix${e} * vec4(sdfPositionW, 1.0))
#define vDepthMetric${e} sdfDepthMetric(lightMatrix${e} * vec4(sdfPositionW, 1.0), light${e}.depthValues)
#endif`).join(`
`),Ug=`fn sdfShade(light: i32) -> f32 {
  let mine = abs(uniforms.sdfLights - vec4f(f32(light))) < vec4f(0.5);
  let s = select(vec4f(1.0), sdfShares, mine);
  return s.x * s.y * s.z * s.w;
}`,jg=`float sdfShade(int light) {
  vec4 s = mix(vec4(1.0), sdfShares, vec4(lessThan(abs(sdfLights - vec4(float(light))), vec4(0.5))));
  return s.x * s.y * s.z * s.w;
}`,pu={wgsl:{"!var diffuse(\\d+): vec4f=light((\\d+))\\.vLightDiffuse;":"var diffuse$1: vec4f=light$2.vLightDiffuse;sdfLightShare=sdfShade($3);","!\\baggShadow\\+=shadow;":"shadow*=sdfLightShare;aggShadow+=shadow*1.0;"},glsl:{"!vec4 diffuse(\\d+)=light((\\d+))\\.vLightDiffuse;":"vec4 diffuse$1=light$2.vLightDiffuse;sdfLightShare=sdfShade($3);","!\\baggShadow\\+=shadow;":"shadow*=sdfLightShare;aggShadow+=shadow*1.0;"}},RC={CUSTOM_FRAGMENT_DEFINITIONS:`varying sdfNdc: vec2f;
var sdfG0: texture_2d<f32>;
var sdfG1: texture_2d<f32>;
var sdfE0: texture_2d<f32>;
var sdfE1: texture_2d<f32>;
var sdfG2: texture_2d<f32>;
var sdfG3: texture_2d<f32>;
var<private> sdfPositionW: vec3f;
var<private> sdfNormalW: vec3f;
var<private> sdfAlbedo: vec3f;
var<private> sdfMaterial: vec3f;
var<private> sdfShares: vec4f;
var<private> sdfLightShare: f32;
// the light's path through the SDF where its material lets light through, measured by the march (0 elsewhere)
var<private> sdfThickness: f32;
var<private> sdfAxis: vec3f;
var<private> sdfRound: f32 = 1.0;
// the slot and the shape's own up axis (src/sdf/program.js slotWithAxis)
fn sdfSlotOf(w: f32) -> f32 { return w - 64.0 * floor(w / 64.0); }
fn sdfAxisOf(w: f32) -> vec3f {
  let q = floor(w / 64.0);
  let p = vec2f(q - 512.0 * floor(q / 512.0), floor(q / 512.0)) / 511.0 * 2.0 - 1.0;
  var a = vec3f(p.x, 1.0 - abs(p.x) - abs(p.y), p.y);
  if (a.y < 0.0) { a = vec3f((1.0 - abs(p.y)) * select(-1.0, 1.0, p.x >= 0.0), a.y, (1.0 - abs(p.x)) * select(-1.0, 1.0, p.y >= 0.0)); }
  return normalize(a);
}
fn sdfDepthMetric(p: vec4f, d: vec2f) -> f32 {
#ifdef USE_REVERSE_DEPTHBUFFER
  return (-p.z + d.x) / d.y;
#else
  return (p.z + d.x) / d.y;
#endif
}
${Ug}
// a tangent frame from the normal alone, its tangent round the shape's axis, as a sphere's or a torus's run; where the
// normal lies along the axis that way is undefined, so anisotropy fades there (sdfRound)
fn sdfFrame(n: vec3f) -> mat3x3f {
  let round = cross(sdfAxis, n);
  sdfRound = smoothstep(0.05, 0.25, length(round));
  let t = normalize(select(round, cross(sdfAxis.yzx, n), length(round) < 1e-4));
  return mat3x3f(t, cross(n, t), n);
}
fn sdfUnpack8(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn sdfOctahedral(v: f32) -> vec3f {
  let e = vec2f(v % 4096.0, floor(v / 4096.0)) / 4095.0 * 2.0 - 1.0;
  var n = vec3f(e, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) { n = vec3f((1.0 - abs(n.yx)) * select(vec2f(-1.0), vec2f(1.0), n.xy >= vec2f(0.0)), n.z); }
  return normalize(n);
}`,CUSTOM_FRAGMENT_MAIN_BEGIN:`let sdfPixel = vec2i(fragmentInputs.position.xy * uniforms.sdfScale);
var sdfA = textureLoad(sdfG0, sdfPixel, 0);
var sdfB = textureLoad(sdfG1, sdfPixel, 0);
// the light pass's soft shadows and thickness, at the march's size, which an edge's pixel keeps too
sdfShares = textureLoad(sdfG2, sdfPixel, 0);
sdfThickness = textureLoad(sdfG3, sdfPixel, 0).x / 1000.0;
// a pixel by an edge was marched at the view's own size
if (uniforms.sdfEdged > 0.5) {
  let sdfEdge = textureLoad(sdfE0, vec2i(fragmentInputs.position.xy), 0);
  if (sdfEdge.y >= 0.0) {
    sdfA = sdfEdge;
    sdfB = textureLoad(sdfE1, vec2i(fragmentInputs.position.xy), 0);
  }
}
if (sdfA.y < 0.5 || abs(sdfSlotOf(sdfB.z) - uniforms.sdfSlot) > 0.5) { discard; }
sdfAxis = sdfAxisOf(sdfB.z);
let sdfNdc = fragmentInputs.sdfNdc;
var sdfView = uniforms.sdfInvProjection * vec4f(sdfNdc, 0.0, 1.0);
sdfView = sdfView / sdfView.w;
let sdfAt = select(vec3f(sdfView.xy / sdfView.z * sdfA.w, sdfA.w), vec3f(sdfView.xy, sdfA.w), uniforms.sdfOrtho > 0.5);
sdfPositionW = (uniforms.sdfInvView * vec4f(sdfAt, 1.0)).xyz;
sdfNormalW = sdfOctahedral(sdfB.x);
sdfAlbedo = pow(sdfUnpack8(sdfA.x), vec3f(2.2));
sdfMaterial = sdfUnpack8(sdfB.y);
let sdfClip = scene.viewProjection * vec4f(sdfPositionW, 1.0);
fragmentOutputs.fragDepth = clamp(sdfClip.z / sdfClip.w, 0.0, 1.0);`,CUSTOM_FRAGMENT_UPDATE_ALBEDO:"surfaceAlbedo = sdfAlbedo;",CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS:"metallicRoughness = vec2f(sdfMaterial.x, sdfMaterial.y);","!cotangent_frame\\(normalW,(input|fragmentInputs)\\.vPositionW,TBNUV, vec2f\\(1\\.,1\\.\\)\\);":"sdfFrame(normalW);","!\\b(input|fragmentInputs)\\.vPositionW\\b":"sdfPositionW",...pu.wgsl,"!var anisotropy: f32=vAnisotropy\\.b;":"var anisotropy: f32=vAnisotropy.b*sdfRound;","!var thickness: f32=vThicknessParam\\.y;":"var thickness: f32=select(vThicknessParam.y, sdfThickness, sdfThickness > 0.0);","!\\b(input|fragmentInputs)\\.vNormalW\\b":"sdfNormalW","!\\b(input|fragmentInputs)\\.vPositionFromLight(\\d+)\\b":"(uniforms.lightMatrix$2 * vec4f(sdfPositionW, 1.0))","!\\b(input|fragmentInputs)\\.vDepthMetric((\\d+))\\b":"sdfDepthMetric(uniforms.lightMatrix$2 * vec4f(sdfPositionW, 1.0), light$3.depthValues)","!outParams\\.ambientOcclusionColor=ambientOcclusionColor;":"outParams.ambientOcclusionColor=ambientOcclusionColor*sdfMaterial.z;"},AC={CUSTOM_FRAGMENT_DEFINITIONS:`varying vec2 sdfNdcV;
uniform highp usampler2D sdfG0;
uniform highp usampler2D sdfG1;
uniform highp usampler2D sdfE0;
uniform highp usampler2D sdfE1;
uniform highp usampler2D sdfG2;
uniform highp usampler2D sdfG3;
vec3 sdfPositionW;
vec3 sdfNormalW;
// every later use of the mesh's varyings reads the SDF's (a regex key would also rename their declarations)
#define vPositionW sdfPositionW
#define vNormalW sdfNormalW
vec3 sdfAlbedo;
vec3 sdfMaterial;
vec4 sdfShares;
float sdfLightShare;
float sdfThickness;
vec3 sdfAxis;
float sdfRound = 1.0;
// the slot and the shape's own up axis (src/sdf/program.js slotWithAxis)
float sdfSlotOf(float w) { return w - 64.0 * floor(w / 64.0); }
vec3 sdfAxisOf(float w) {
  float q = floor(w / 64.0);
  vec2 p = vec2(q - 512.0 * floor(q / 512.0), floor(q / 512.0)) / 511.0 * 2.0 - 1.0;
  vec3 a = vec3(p.x, 1.0 - abs(p.x) - abs(p.y), p.y);
  if (a.y < 0.0) a = vec3((1.0 - abs(p.y)) * (p.x >= 0.0 ? 1.0 : -1.0), a.y, (1.0 - abs(p.x)) * (p.y >= 0.0 ? 1.0 : -1.0));
  return normalize(a);
}
float sdfDepthMetric(vec4 p, vec2 d) {
#ifdef USE_REVERSE_DEPTHBUFFER
  return (-p.z + d.x) / d.y;
#else
  return (p.z + d.x) / d.y;
#endif
}
${CC}
${jg}
// a tangent frame round the shape's axis (see the WGSL's sdfFrame)
mat3 sdfFrame(vec3 n) {
  vec3 round = cross(sdfAxis, n);
  sdfRound = smoothstep(0.05, 0.25, length(round));
  vec3 t = normalize(length(round) < 1e-4 ? cross(sdfAxis.yzx, n) : round);
  return mat3(t, cross(n, t), n);
}
vec3 sdfUnpack8(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec3 sdfOctahedral(float v) {
  vec2 e = vec2(mod(v, 4096.0), floor(v / 4096.0)) / 4095.0 * 2.0 - 1.0;
  vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return normalize(n);
}`,CUSTOM_FRAGMENT_MAIN_BEGIN:`ivec2 sdfPixel = ivec2(gl_FragCoord.xy * sdfScale);
vec4 sdfA = uintBitsToFloat(texelFetch(sdfG0, sdfPixel, 0));
vec4 sdfB = uintBitsToFloat(texelFetch(sdfG1, sdfPixel, 0));
// the light pass's soft shadows and thickness, at the march's size, which an edge's pixel keeps too
sdfShares = uintBitsToFloat(texelFetch(sdfG2, sdfPixel, 0));
sdfThickness = uintBitsToFloat(texelFetch(sdfG3, sdfPixel, 0)).x / 1000.0;
// a pixel by an edge was marched at the view's own size
if (sdfEdged > 0.5) {
  vec4 sdfEdge = uintBitsToFloat(texelFetch(sdfE0, ivec2(gl_FragCoord.xy), 0));
  if (sdfEdge.y >= 0.0) {
    sdfA = sdfEdge;
    sdfB = uintBitsToFloat(texelFetch(sdfE1, ivec2(gl_FragCoord.xy), 0));
  }
}
if (sdfA.y < 0.5 || abs(sdfSlotOf(sdfB.z) - sdfSlot) > 0.5) discard;
sdfAxis = sdfAxisOf(sdfB.z);
vec4 sdfViewAt = sdfInvProjection * vec4(sdfNdcV, 0.0, 1.0);
sdfViewAt /= sdfViewAt.w;
vec3 sdfAt = sdfOrtho > 0.5 ? vec3(sdfViewAt.xy, sdfA.w) : vec3(sdfViewAt.xy / sdfViewAt.z * sdfA.w, sdfA.w);
sdfPositionW = (sdfInvView * vec4(sdfAt, 1.0)).xyz;
sdfNormalW = sdfOctahedral(sdfB.x);
sdfAlbedo = pow(sdfUnpack8(sdfA.x), vec3(2.2));
sdfMaterial = sdfUnpack8(sdfB.y);
vec4 sdfClip = viewProjection * vec4(sdfPositionW, 1.0);
gl_FragDepth = clamp(sdfClip.z / sdfClip.w * 0.5 + 0.5, 0.0, 1.0);`,CUSTOM_FRAGMENT_UPDATE_ALBEDO:"surfaceAlbedo = sdfAlbedo;",CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS:"metallicRoughness = vec2(sdfMaterial.x, sdfMaterial.y);","!cotangent_frame\\(normalW,\\s*vPositionW,\\s*TBNUV,\\s*vec2\\(1\\.,\\s*1\\.\\)\\);":"sdfFrame(normalW);",...pu.glsl,"!float anisotropy=vAnisotropy\\.b;":"float anisotropy=vAnisotropy.b*sdfRound;","!float thickness=vThicknessParam\\.y;":"float thickness=sdfThickness > 0.0 ? sdfThickness : vThicknessParam.y;","!outParams\\.ambientOcclusionColor=ambientOcclusionColor;":"outParams.ambientOcclusionColor=ambientOcclusionColor*sdfMaterial.z;"},OC={wgsl:{CUSTOM_VERTEX_DEFINITIONS:"varying sdfNdc: vec2f;",CUSTOM_VERTEX_MAIN_END:`vertexOutputs.position = vec4f(vertexInputs.position.xy, 0.5, 1.0);
vertexOutputs.sdfNdc = vertexInputs.position.xy;`},glsl:{CUSTOM_VERTEX_DEFINITIONS:"varying vec2 sdfNdcV;",CUSTOM_VERTEX_MAIN_END:`gl_Position = vec4(position.xy, 0.5, 1.0);
sdfNdcV = position.xy;`}},mu=(e,t,n=zC)=>({...e,CUSTOM_FRAGMENT_DEFINITIONS:`${e.CUSTOM_FRAGMENT_DEFINITIONS}
${TC[t]}`,...n}),Wg=(e,t)=>kh.forEach((n,o)=>e.setTexture(n,Gg(t)[o])),EC={"!\\bshadow\\s*=\\s*computeShadowWithPCSS(16|32|64)\\(\\s*(input|fragmentInputs)\\.vPositionFromLight(\\d+)\\s*,\\s*(input|fragmentInputs)\\.vDepthMetric((\\d+))":"shadow = sdfSoftShadow((uniforms.lightMatrix$3 * vec4f(sdfPositionW, 1.0)), sdfDepthMetric(uniforms.lightMatrix$5 * vec4f(sdfPositionW, 1.0), light$6.depthValues)"},vm={wgsl:mu(RC,"wgsl",EC),glsl:mu(AC,"glsl")};class qC extends nv{constructor(t,n,o){super(t,"SdfSurface",300,{SDF_SURFACE:!1},!0,!0),this.surface=n,this.slot=o,t.forceIrradianceInFragment=!0}getClassName(){return"SdfSurfacePlugin"}isCompatible(){return!0}prepareDefines(t){t.SDF_SURFACE=!0}getUniforms(){return{ubo:[{name:"sdfInvView",size:16,type:"mat4"},{name:"sdfInvProjection",size:16,type:"mat4"},{name:"sdfScale",size:2,type:"vec2"},{name:"sdfView",size:2,type:"vec2"},{name:"sdfSlot",size:1,type:"float"},{name:"sdfOrtho",size:1,type:"float"},{name:"sdfEdged",size:1,type:"float"},{name:"sdfLights",size:4,type:"vec4"}],fragment:`uniform mat4 sdfInvView;
uniform mat4 sdfInvProjection;
uniform vec2 sdfScale;
uniform vec2 sdfView;
uniform float sdfSlot;
uniform float sdfOrtho;
uniform float sdfEdged;
uniform vec4 sdfLights;`}}getSamplers(t){t.push("sdfG0","sdfG1","sdfG2","sdfG3","sdfE0","sdfE1",...kh)}bindForSubMesh(t,n,o,a){const s=n.activeCamera,{march:r,shares:i,edges:l,scale:u,view:c,lights:d}=this.surface(),[h,f]=u,[p,v]=c;t.updateMatrix("sdfInvView",yn.Invert(s.getViewMatrix())),t.updateMatrix("sdfInvProjection",yn.Invert(s.getProjectionMatrix())),t.updateFloat2("sdfScale",h,f),t.updateFloat2("sdfView",p,v),t.updateFloat("sdfSlot",this.slot),t.updateFloat("sdfOrtho",s.mode===1?1:0),t.updateFloat("sdfEdged",l?1:0);const m=a.getMesh().lightSources,[g,x,_,k]=[0,1,2,3].map(b=>d[b]?m.indexOf(d[b]):-1);t.updateFloat4("sdfLights",g,x,_,k),t.setTexture("sdfG0",Ws(r[0])),t.setTexture("sdfG1",Ws(r[1])),t.setTexture("sdfE0",Ws((l??r)[0])),t.setTexture("sdfE1",Ws((l??r)[1])),t.setTexture("sdfG2",Ws((i??r)[0])),t.setTexture("sdfG3",Ws((i??r)[1])),Wg(t,n)}getCustomCode(t,n){const o=n===1;return t==="vertex"?OC[o?"wgsl":"glsl"]:o?vm.wgsl:vm.glsl}}let gm=null;const ym={wgsl:{CUSTOM_FRAGMENT_DEFINITIONS:`var sdfMeshShares: texture_2d<f32>;
var<private> sdfShares: vec4f = vec4f(1.0);
var<private> sdfLightShare: f32 = 1.0;
${Ug}`,CUSTOM_FRAGMENT_MAIN_BEGIN:"if (uniforms.sdfOn > 0.5) { sdfShares = textureLoad(sdfMeshShares, vec2i(fragmentInputs.position.xy * uniforms.sdfScale), 0); }",...pu.wgsl},glsl:{CUSTOM_FRAGMENT_DEFINITIONS:`uniform highp usampler2D sdfMeshShares;
vec4 sdfShares = vec4(1.0);
float sdfLightShare = 1.0;
${jg}`,CUSTOM_FRAGMENT_MAIN_BEGIN:"if (sdfOn > 0.5) sdfShares = uintBitsToFloat(texelFetch(sdfMeshShares, ivec2(gl_FragCoord.xy * sdfScale), 0));",...pu.glsl}};class PC extends nv{constructor(t,n){super(t,"SdfShadow",300,{SDF_SHADOW:!1},!0,!0),this.surface=n}getClassName(){return"SdfShadowPlugin"}isCompatible(){return!0}prepareDefines(t){t.SDF_SHADOW=!0}getUniforms(){return{ubo:[{name:"sdfScale",size:2,type:"vec2"},{name:"sdfOn",size:1,type:"float"},{name:"sdfLights",size:4,type:"vec4"}],fragment:`uniform vec2 sdfScale;
uniform float sdfOn;
uniform vec4 sdfLights;`}}getSamplers(t){t.push("sdfMeshShares",...kh)}bindForSubMesh(t,n,o,a){const{march:s,shares:r,meshes:i,scale:l,lights:u}=this.surface();t.updateFloat2("sdfScale",...l),t.updateFloat("sdfOn",i?1:0);const c=a.getMesh().lightSources;t.updateFloat4("sdfLights",...[0,1,2,3].map(d=>u[d]?c.indexOf(u[d]):-1)),t.setTexture("sdfMeshShares",Ws(i??(r??s)[0])),Wg(t,n)}getCustomCode(t,n){return t!=="fragment"?null:(gm??={wgsl:mu(ym.wgsl,"wgsl"),glsl:mu(ym.glsl,"glsl")},gm[n===1?"wgsl":"glsl"])}}const Hg=({r:e,g:t,b:n})=>new kt(e,t,n).toLinearSpace();function zh(e,t){for(const[n,o]of Object.entries(t))o&&typeof o=="object"&&"r"in o?e[n]=Hg(o):o&&typeof o=="object"&&"x"in o?e[n]=new jc(o.x,o.y):o&&typeof o=="object"?zh(e[n],o):e[n]=o}function Kg(e,t,n){const o=lh(n);Lg(e);const a=new tv(t,e),{r:s,g:r,b:i,a:l,metallic:u,roughness:c,...d}=o;return Object.assign(a,{albedoColor:Hg({r:s,g:r,b:i}),alpha:l,metallic:u,roughness:c}),zh(a,d),a}function $C({scene:e,raymarcher:t,settled:n=()=>!0}){const o=[];let a=0;const s=l=>{const u=new Uc(`sdfSurface${l}`,e),c=new M2;c.positions=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],c.normals=[0,0,-1,0,0,-1,0,0,-1,0,0,-1],c.indices=[0,2,1,0,3,2],c.applyToMesh(u),Object.assign(u,{alwaysSelectAsActiveMesh:!0,isPickable:!1,doNotSerialize:!0,receiveShadows:!0,metadata:{sdfSurface:!0}}),Lg(e);const d=new tv(`sdfSurface${l}`,e);return Object.assign(d,{metallic:0,roughness:.5,backFaceCulling:!1}),new qC(d,t.surface,l),u.material=d,{mesh:u,material:d,key:null}},r=()=>{const{wanted:l,slots:u,march:c}=t.surface();if(a=u.length,l&&c.length)for(const d of e.meshes)d.receiveShadows&&d.material&&!d.metadata?.sdfSurface&&!d.material.pluginManager?.getPlugin("SdfShadow")&&new PC(d.material,t.surface);for(;o.length<u.length;)o.push(s(o.length));o.forEach((d,h)=>{d.mesh.setEnabled(l&&n()&&h<u.length);const f=h<u.length?JSON.stringify(u[h]):null;f&&f!==d.key&&(zh(d.material,u[h]),d.key=f)})},i=e.onBeforeRenderObservable.add(r);return{materials:()=>o.map(l=>l.material),ready:()=>a>0&&o.slice(0,a).every(l=>l.mesh.isEnabled()&&l.material.isReady(l.mesh)),dispose(){e.onBeforeRenderObservable.remove(i);for(const l of o)l.mesh.dispose(!1,!0)}}}const Ea=64,IC=[[[1,0,0],[0,0,-1],[0,-1,0]],[[-1,0,0],[0,0,1],[0,-1,0]],[[0,1,0],[1,0,0],[0,0,1]],[[0,-1,0],[1,0,0],[0,0,-1]],[[0,0,1],[1,0,0],[0,-1,0]],[[0,0,-1],[-1,0,0],[0,-1,0]]];function DC(e){return IC.map(([t,n,o])=>{const a=new Float32Array(Ea*Ea*4);for(let s=0;s<Ea;s++)for(let r=0;r<Ea;r++){const[i,l]=[(r+.5)/Ea*2-1,(s+.5)/Ea*2-1],u=[0,1,2].map(d=>t[d]+n[d]*i+o[d]*l),c=Math.hypot(...u);a.set([...Ov(e,u.map(d=>d/c),{disc:!1}),1],4*(s*Ea+r))}return a})}function BC({scene:e,world:t}){const n=e.getEngine(),o=new C2("sdfWorldSun",new pe(0,-1,0),e);o.radius=.125;let a=null,s=null,r=null;const i=()=>{const p=o.direction.normalizeToNew(),v=pe.Cross(Math.abs(p.y)>.999?pe.Forward():pe.Up(),p).normalize(),m=pe.Cross(p,v),g=[1/0,1/0,1/0],x=[-1/0,-1/0,-1/0];for(const z of a.getShadowMap().renderList)if(z.isEnabled())for(const O of z.getBoundingInfo().boundingBox.vectorsWorld){const D=O.subtract(o.position);[pe.Dot(D,v),pe.Dot(D,m),pe.Dot(D,p)].forEach((S,E)=>{g[E]=Math.min(g[E],S),x[E]=Math.max(x[E],S)})}if(g[2]===1/0)return;const _=Math.max(x[0]-g[0],x[1]-g[1],.01)*(1+2*o.shadowOrthoScale),k=Math.max(g[2]-.5,.1),b=x[2]+_;(o.shadowMinZ!==k||o.shadowMaxZ!==b)&&Object.assign(o,{shadowMinZ:k,shadowMaxZ:b}),a.contactHardeningLightSizeUVRatio=o.radius*(b-k)/_,a.bias=.01/(b-k)},l=()=>{const p=e.meshes.filter(v=>v.metadata?.sdfScene);p.length&&!a&&(a=new R2(2048,o),Object.assign(a,{useContactHardeningShadow:!0,normalBias:.01}),s=MC(e,a),r=e.onBeforeRenderObservable.add(i)),!p.length&&a&&(e.onBeforeRenderObservable.remove(r),s.dispose(),a=void a.dispose()),a&&(a.getShadowMap().renderList=p)};let u=null,c=null,d=0;const h=p=>{const v=$l(p);o.direction=new pe(...v.sunDirection).negate(),o.position=o.direction.scale(-200),o.diffuse=new kt(...v.sunColour),o.specular=o.diffuse,o.intensity=1,e.environmentIntensity=v.ambient,e.fogMode=v.fogDensity>0?ur.FOGMODE_EXP:ur.FOGMODE_NONE,e.fogDensity=v.fogDensity,e.fogColor=new kt(...v.fogColour);const m=DC(v),g=new A2(e,m,Ea,lo.TEXTUREFORMAT_RGBA,lo.TEXTURETYPE_FLOAT,!0,!1,lo.TEXTURE_TRILINEAR_SAMPLINGMODE);g.gammaSpace=!1;const[x,_,k,b,z,O]=m;g.sphericalPolynomial=O2.ConvertCubeMapToSphericalPolynomial({size:Ea,right:x,left:_,up:k,down:b,front:z,back:O,format:lo.TEXTUREFORMAT_RGBA,type:lo.TEXTURETYPE_FLOAT,gammaSpace:!1});const D=++d;new E2(n).prefilter(g).then(()=>{if(D!==d)return g.dispose();c?.dispose(),c=g,e.environmentTexture=g})},f=e.onBeforeRenderObservable.add(()=>{l();const p=JSON.stringify(t());p!==u&&(u=p,h(t()))});return{sun:o,settled:()=>!!c&&e.environmentTexture===c,dispose(){e.onBeforeRenderObservable.remove(f),e.onBeforeRenderObservable.remove(r),s?.dispose(),a?.dispose(),o.dispose(),c?.dispose()}}}const NC={sphere:I2,torus:$2,box:P2,cylinder:t0,capsule:q2};function FC({scene:e,meshes:t,settled:n=()=>!0}){let o=[],a=null;const s=e.onBeforeRenderObservable.add(()=>{for(const l of o)l.setEnabled(n());const r=t()??[],i=JSON.stringify(r);if(i!==a){a=i;for(const l of o)l.dispose(!1,!0);o=r.map((l,u)=>{const c=NC[l.kind](`mesh${u}`,l.options??{},e);return c.position.set(...l.position??[0,0,0]),c.rotation.set(...l.rotation??[0,0,0]),c.material=Kg(e,`mesh${u}`,l.material),Object.assign(c,{isPickable:!1,receiveShadows:!0,metadata:{sdfScene:!0}}),c.setEnabled(n()),c})}});return{dispose(){e.onBeforeRenderObservable.remove(s);for(const r of o)r.dispose(!1,!0)}}}const bm=3,Lf=5,VC=.08,LC=1.0005,Gf=1.15,GC=.08;function UC({engine:e,floor:t,frameTime:n}){let o=null,a=t(),s=a,r=1,i=0,l=-1,u=performance.now();const c=[];let d=!0,h=0,f=null,p=0;const v=[];let m=1e3/60,g=null,x=requestAnimationFrame(function b(z){g!==null&&(v.push(z-g),v.length>120&&v.shift(),m=Math.max(4,[...v].sort((O,D)=>O-D)[Math.floor(v.length/10)])),g=z,x=requestAnimationFrame(b)});function _(b){const z=performance.now();c.push(z-u),c.length>Lf&&c.shift(),u=z,i=b===l?i+1:0,l=b,r=Math.min(1,r*LC);const O=[...c].sort((E,C)=>E-C)[c.length>>1],D=o?.()??O;if(i)return;const S=n(m);if(!(p>0&&--p)){if(f!==null&&(h=Math.max(0,f-D),f=null),d&&D>Gf*S){d=!1,f=D,p=Lf;return}if(!d&&D+h<S/Gf){d=!0,p=Lf;return}D>Gf*S?(r=Math.max(t(),a*.97),a*=Math.sqrt(S/D)):a+=(r-a)*VC,a=Math.min(1,Math.max(t(),a)),(a<s||a-s>=GC||a===1)&&(s=a)}}const k=()=>i>=bm?1:s;return{frame:_,measureBy(b){o=b},dispose:()=>cancelAnimationFrame(x),moving:()=>i<bm,edges:()=>d,share:k,size(){const b=k();return{width:Math.max(1,Math.round(e.getRenderWidth(!0)*b)),height:Math.max(1,Math.round(e.getRenderHeight(!0)*b))}}}}const Uf=new URLSearchParams(location.search),Xg=e=>e.shading==="wireframe"&&e.wireframe?.sdf===!1?"solid":e.shading,Ys={prune:Uf.get("prune")!=="0",own:Uf.get("own")!=="0",share:Number(Uf.get("share"))||null},jC=16,WC=4,Yg=()=>Math.min(devicePixelRatio,2);function vu(e,t,n=null){const o=new Set([t].flat().filter(Boolean)),a=n&&Qg(e.root,n)||(n?Object.create(e.root,{children:{value:[]}}):e.root);if(!o.size)return a;const s=r=>{if(o.has(r.id))return r;const i=(r.children??[]).map(s).filter(Boolean);return i.length?Object.create(r,{op:{value:"opUnion"},children:{value:i}}):null};return s(a)??a}function Qg(e,t){const n=e.children??[],o=n.filter(r=>!r.hidden?.[t]).map(r=>Qg(r,t)).filter(Boolean);if(n.length&&!o.length)return null;const a=e.modifiers?.filter(r=>!r.hidden?.[t]);return o.length===n.length&&o.every((r,i)=>r===n[i])&&a?.length===e.modifiers?.length?e:Object.create(e,{children:{value:o},modifiers:{value:a}})}function gu(e,t=[]){const n=[],o=a=>{n.push(a.id);for(const s of a.children??[])o(s)};for(const a of t){const s=a&&e.findNodeById(a);s&&o(s)}return n}function HC(e,t){const n=gu(e,[e.root.id]),o=t?gu(e,[t]):n,a=o.map(i=>e.findNodeById(i)),s=a.filter(i=>dr[i?.op]).map(i=>i.id);return{target:a.some(i=>i&&!dr[i.op]&&!i.children?.length)?o:n,targetMeshes:t&&s.length?new Set(s):null}}function KC(e,t,n,o,a,s){const r=e.getEngine(),i=UC({engine:r,floor:()=>Math.min(1,1/a.display.resolution_multiplier/Yg()),frameTime:E=>a.display.target_fps==="display"?E:1e3/a.display.target_fps});let l=$l(o.world);o.onWorldChangedObservable?.add(E=>l=$l(E));let u=()=>null,c=null,d="";const h=()=>{const E=a.display.overlay.target,C=`${s.selection}|${s.selected_shape_id}|${E}`;return(!c||C!==d)&&(c={ids:gu(o,s.selection),active:gu(o,[s.selected_shape_id]),...HC(o,E)}),d=C,c},f=()=>a.display.optimise;let p=null;const v=()=>({width:r.getRenderWidth(!0),height:r.getRenderHeight(!0)}),m=lu({size:Ys.share?()=>({width:Math.ceil(r.getRenderWidth(!0)*Ys.share),height:Math.ceil(r.getRenderHeight(!0)*Ys.share)}):()=>f().dynamic?i.size():v(),edges:()=>f().edges&&(Ys.share||i.edges()),temporal:()=>f().temporal,warm:()=>f().warm,volume:()=>f().volume,pbr:()=>f().pbr,pbrReady:()=>!!p?.ready(),scene:e,camera:t,light:n,own:()=>f().own,settings:()=>({...a.display.raymarch,ao_every:f().ao&&f().dynamic&&i.moving()?WC:1,resolution_multiplier:a.display.resolution_multiplier,outline:a.display.outline,rendered_selection:a.display.rendered_selection,overlay:a.display.overlays!==!1?a.display.overlay:null,transforming:!!s.transforming,grid:a.display.overlays!==!1&&a.display.show_world_grid&&(a.display.shading!=="rendered"||a.display.rendered_grid),shading:Xg(a.display),wireframe:a.display.wireframe,world:l,samples:f().refine?jC:0,debug:a.display.debug,selected:s.selected_shape_id,selection:h(),hidden:()=>u()})}),g=()=>a.display.shading==="rendered"?"render":"viewport",x=()=>a.display.shading==="wireframe"&&a.display.wireframe?.xray!==!1&&s.selection?.length>0;let _=null;const k=()=>{const E=lu({size:()=>m.size(),scene:e,camera:t,light:n,own:()=>f().own,refines:!1,settings:()=>({...a.display.raymarch,occluded:!1,selected:0,samples:0,debug:"none",shading:"solid",grid:!1})});return E.setEnabled(!1),E};let b=null;const z=()=>{const E=x()&&s.selection.join();E&&E!==b&&(_??=k(),_.setTree(vu(o,s.selection,g()),{prune:f().prune})),b=E};e.onBeforeRenderObservable.add(()=>{z(),b&&_.march()}),u=()=>b?_.marched():null;const O=()=>{c=null,m.setTree(s.preview_tree??vu(o,s.local_view,g()),{prune:f().prune}),b=null};O(),e.onAfterRenderObservable.add(()=>i.frame(m.changes())),m.adaptive=i,o.onNeedsRedrawObservable.add(O),Ce(Zr(s,"local_view"),O),Ce(()=>[s.preview_tree,g()],O),Ce(()=>f().prune,O),e.onAfterRenderObservable.add(()=>{s.selected_shape_id_buffer=m.hovered()}),Ce(Zr(a.display,"mode"),E=>{m.setEnabled(E!==sr.poly),a.extract.enabled=E!==sr.raymarched},{immediate:!0}),e.onDisposeObservable.add(()=>{m.dispose(),i.dispose(),_?.dispose()});const D=BC({scene:e,world:()=>o.world}),S=()=>D.settled()&&m.compiled();return p=$C({scene:e,raymarcher:m,settled:S}),FC({scene:e,meshes:()=>o.meshes,settled:S}),m}const XC={GLSL:{vertex:`precision highp float;
attribute vec3 position;
uniform mat4 world;
uniform mat4 viewProjection;
varying vec2 vPlane;
void main(void) {
  vPlane = position.xz;
  gl_Position = viewProjection * world * vec4(position, 1.0);
}`,fragment:`precision highp float;
uniform vec3 mainColor;
uniform vec3 lineColor;
uniform float opacity;
varying vec2 vPlane;
float lines(vec2 p) {
  vec2 g = abs(fract(p - 0.5) - 0.5) / fwidth(p);
  return 1.0 - min(min(g.x, g.y), 1.0);
}
void main(void) {
  float grid = max(lines(vPlane * 0.1), lines(vPlane) * 0.33);
  gl_FragColor = vec4(mix(mainColor, lineColor, grid), opacity * mix(0.15, 1.0, grid));
}`},WGSL:{vertex:`attribute position: vec3f;
uniform world: mat4x4f;
uniform viewProjection: mat4x4f;
varying vPlane: vec2f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  vertexOutputs.vPlane = vertexInputs.position.xz;
  vertexOutputs.position = uniforms.viewProjection * uniforms.world * vec4f(vertexInputs.position, 1.0);
}`,fragment:`uniform mainColor: vec3f;
uniform lineColor: vec3f;
uniform opacity: f32;
varying vPlane: vec2f;
fn lines(p: vec2f) -> f32 {
  let g = abs(fract(p - 0.5) - 0.5) / fwidth(p);
  return 1.0 - min(min(g.x, g.y), 1.0);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let grid = max(lines(fragmentInputs.vPlane * 0.1), lines(fragmentInputs.vPlane) * 0.33);
  fragmentOutputs.color = vec4f(mix(uniforms.mainColor, uniforms.lineColor, grid), uniforms.opacity * mix(0.15, 1.0, grid));
}`}};function YC(e,t){const n=t.getEngine().isWebGPU,o=XC[n?"WGSL":"GLSL"],a=n?n0.ShadersStoreWGSL:n0.ShadersStore;a.editorGridVertexShader=o.vertex,a.editorGridFragmentShader=o.fragment;const s=new D2(e,t,"editorGrid",{attributes:["position"],uniforms:["world","viewProjection","mainColor","lineColor","opacity"],needAlphaBlending:!0,shaderLanguage:n?Rl.WGSL:Rl.GLSL});return s.backFaceCulling=!1,s.setColor3("mainColor",new kt(.18,.18,.27)),s.setColor3("lineColor",new kt(.3,.3,.3)),s}function QC(e,{global_settings:t}){const n=e.activeCamera,o=2e4;e.fogMode=ur.FOGMODE_LINEAR,e.fogStart=20,e.fogEnd=o,n.maxZ=o;const a=.25,r=[{name:"grid_Y+",normal:new pe(0,1,0),rotation:pe.Zero()},{name:"grid_Y-",normal:new pe(0,-1,0),rotation:new pe(Math.PI,0,0)},{name:"grid_X+",normal:new pe(1,0,0),rotation:new pe(0,0,-Math.PI/2)},{name:"grid_X-",normal:new pe(-1,0,0),rotation:new pe(0,0,Math.PI/2)},{name:"grid_Z+",normal:new pe(0,0,1),rotation:new pe(Math.PI/2,0,0)},{name:"grid_Z-",normal:new pe(0,0,-1),rotation:new pe(-Math.PI/2,0,0)}].map(d=>{const h=Cl.CreateGround(d.name,{width:o,height:o},e);h.rotation=d.rotation,h.position=pe.Zero();const f=YC(d.name+"Mat",e);return f.setFloat("opacity",a),h.material=f,{normal:d.normal,mesh:h,material:f}}),l=[{name:"axisX",points:[new pe(-2e4/2,0,0),new pe(o/2,0,0)],color:new kt(1,0,0),dir:new pe(1,0,0)},{name:"axisY",points:[new pe(0,-2e4/2,0),new pe(0,o/2,0)],color:new kt(0,1,0),dir:new pe(0,1,0)},{name:"axisZ",points:[new pe(0,0,-2e4/2),new pe(0,0,o/2)],color:new kt(0,0,1),dir:new pe(0,0,1)}].map(d=>{const h=Cl.CreateLines(d.name,{useVertexAlpha:!0,points:d.points},e);return h.color=d.color,h.alpha=a,{dir:d.dir,mesh:h}});function u(d){r.forEach(({mesh:h})=>h.setEnabled(d)),l.forEach(({mesh:h})=>h.setEnabled(d))}const c=()=>t.display.overlays!==!1&&t.display.show_world_grid&&t.display.mode===sr.poly;Ce(c,u,{immediate:!0}),e.onBeforeRenderObservable.add(()=>{if(!c())return;const d=n.getTarget().subtract(n.position).normalize(),h=.99,f=2;r.forEach(({normal:v,material:m})=>{const x=(Math.abs(pe.Dot(d,v))-h)/(1-h),_=Math.max(0,Math.min(1,x));m.setFloat("opacity",a*Math.pow(_,f))});const p=.4;l.forEach(({dir:v,mesh:m})=>{const _=(1-Math.abs(pe.Dot(d,v))-p)/(1-p),k=Math.max(0,Math.min(1,_));m.alpha=.5*Math.pow(k,f)})})}class ZC extends Fl{constructor(t,n,o){super(t,n,o),this.children=Tl(this.children),this.modifiers=Tl(this.modifiers)}addChild(t){const n=super.addChild(t);return this.scene._adoptRecursive(n),n}}class JC extends fC{_setRoot(t){super._setRoot(t),this._adoptRecursive(this.root)}_adoptRecursive(t){Object.setPrototypeOf(t,ZC.prototype),t.children=Tl(t.children),t.modifiers=Tl(t.modifiers);for(const n of t.children)this._adoptRecursive(n)}addNode(t,n){const o=super.addNode(t,n);return this._adoptRecursive(o),o}duplicateNode(t,n=!1){const o=super.duplicateNode(t,n);return this._adoptRecursive(o),o}}function e5(e,{limit:t=200,settle:n=300}={}){const o=()=>JSON.stringify(e.snapshot()),a=[o()],s=[];let r=null,i=!1;function l(){clearTimeout(r),r=null;const d=o();d!==a.at(-1)&&(a.push(d),a.length>t&&a.shift(),s.length=0)}function u(d){i=!0,e.restore(JSON.parse(d)),i=!1}function c(){i||(clearTimeout(r),r=setTimeout(l,n))}return{edited:c,undo(){return l(),a.length<2?!1:(s.push(a.pop()),u(a.at(-1)),!0)},redo(){return s.length?(a.push(s.pop()),u(a.at(-1)),!0):!1},dispose(){clearTimeout(r)}}}const Zg=`
// a x = b for a symmetric positive definite a, by its adjugate
fn solveDirect(a: mat3x3f, b: vec3f) -> vec3f {
  let adjugate = transpose(mat3x3f(cross(a[1], a[2]), cross(a[2], a[0]), cross(a[0], a[1])));
  return adjugate * b / dot(a[0], cross(a[1], a[2]));
}
// the least squares regularised toward the origin by weight (Tikhonov; Trettner and Kobbelt 2020)
fn solveRegularised(a: mat3x3f, b: vec3f, weight: f32) -> vec3f {
  return solveDirect(a + mat3x3f(weight, 0.0, 0.0, 0.0, weight, 0.0, 0.0, 0.0, weight), b);
}

// The least-squares solution of the symmetric system a x = b, by Jacobi rotations; directions the planes barely
// constrain (singular values under a tenth of the largest, so eigenvalues under a hundredth) are left at zero, so the
// solution stays near the reference point. Two directions kept are an edge, three a corner.
struct LeastSquares {
  x: vec3f,
  kept: u32,
}

fn solveSymmetric(a: mat3x3f, b: vec3f) -> LeastSquares {
  var d = a;
  var basis = mat3x3f(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
  let pairs = array<vec2i, 3>(vec2i(0, 1), vec2i(0, 2), vec2i(1, 2));
  for (var sweep = 0; sweep < 4; sweep++) {
    for (var k = 0; k < 3; k++) {
      let p = pairs[k].x;
      let q = pairs[k].y;
      if (abs(d[p][q]) < 1e-12) { continue; }
      let angle = 0.5 * atan2(2.0 * d[p][q], d[q][q] - d[p][p]);
      var rotation = mat3x3f(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
      rotation[p][p] = cos(angle);
      rotation[q][q] = cos(angle);
      rotation[q][p] = sin(angle);
      rotation[p][q] = -sin(angle);
      d = transpose(rotation) * d * rotation;
      basis = basis * rotation;
    }
  }
  let largest = max(abs(d[0][0]), max(abs(d[1][1]), abs(d[2][2])));
  let projected = transpose(basis) * b;
  var x = vec3f(0.0);
  var kept = 0u;
  for (var k = 0; k < 3; k++) {
    if (abs(d[k][k]) > 0.01 * largest) {
      x += basis[k] * (projected[k] / d[k][k]);
      kept++;
    }
  }
  return LeastSquares(x, kept);
}

// The least-squares solution with each axis whose held is 1 held at its value in at, the others free.
fn solveHolding(a: mat3x3f, b: vec3f, held: vec3f, at: vec3f) -> vec3f {
  let free = vec3f(1.0) - held;
  let freeOnly = mat3x3f(a[0] * free * free.x, a[1] * free * free.y, a[2] * free * free.z);
  return solveSymmetric(freeOnly, (b - a * (at * held)) * free).x * free + at * held;
}

fn quadricError(a: mat3x3f, b: vec3f, c: f32, x: vec3f) -> f32 { return dot(x, a * x) - 2.0 * dot(b, x) + c; }

// The quadric's minimum over the box from low to high: its free minimum if that lies inside, else the least error
// over the box's faces, edges and corners (Schaefer and Warren, "Dual Contouring: The Secret Sauce").
// Errors within a thousandth of the box's side squared count as equal, and the one nearer the reference is taken, as
// the free solution is the nearest of its equals.
fn minimumInBox(a: mat3x3f, b: vec3f, c: f32, low: vec3f, high: vec3f, free: vec3f) -> vec3f {
  var best = free;
  if (all(best >= low) && all(best <= high)) { return best; }
  let sameError = 1e-3 * (high.x - low.x) * (high.x - low.x);
  var bestError = 3.4e38;
  // each axis free (0), held at low (1) or held at high (2)
  for (var holding = 1; holding < 27; holding++) {
    let digits = vec3i(holding % 3, (holding / 3) % 3, holding / 9);
    let held = select(vec3f(0.0), vec3f(1.0), digits != vec3i(0));
    let x = clamp(solveHolding(a, b, held, select(low, high, digits == vec3i(2))), low, high);
    let error = quadricError(a, b, c, x);
    if (error < bestError - sameError || (error < bestError + sameError && dot(x, x) < dot(best, best))) {
      best = x;
      bestError = min(error, bestError);
    }
  }
  return best;
}

// A vertex's quadric about the vertex, kept as 3 vec4f: [a00 a01 a02 a11] [a12 a22 b.x b.y] [b.z c planes locked].
// planes counts the planes summed, so error / planes is their mean squared distance; a locked vertex never moves.
struct Quadric {
  a: mat3x3f,
  b: vec3f,
  c: f32,
  planes: f32,
  locked: bool,
}

fn quadricOf(q0: vec4f, q1: vec4f, q2: vec4f) -> Quadric {
  let a = mat3x3f(q0.x, q0.y, q0.z, q0.y, q0.w, q1.x, q0.z, q1.x, q1.y);
  return Quadric(a, vec3f(q1.zw, q2.x), q2.y, q2.z, q2.w > 0.5);
}

fn quadricParts(q: Quadric) -> array<vec4f, 3> {
  return array<vec4f, 3>(
    vec4f(q.a[0][0], q.a[0][1], q.a[0][2], q.a[1][1]),
    vec4f(q.a[1][2], q.a[2][2], q.b.x, q.b.y),
    vec4f(q.b.z, q.c, q.planes, select(0.0, 1.0, q.locked)),
  );
}

// The same quadric about a point moved by from its reference.
fn movedBy(q: Quadric, by: vec3f) -> Quadric {
  return Quadric(q.a, q.b - q.a * by, quadricError(q.a, q.b, q.c, by), q.planes, q.locked);
}
`,Th=`
const DISPATCH_ROW = 256u;
fn dispatchedGroup(group: vec3u) -> u32 { return group.y * DISPATCH_ROW + group.x; }
`,t5=`
struct Grid {
  origin: vec3f,
  spacing: f32,
  // the larger grid's index of this one's point 0
  first: vec3i,
  points: u32,
  generation: u32,
  lipschitz: f32,
  zeroSteps: u32,
  // whether the field picks each quad's diagonal and checks thin features, where geometry alone would
  fieldChecks: u32,
  // where a cell's vertex goes: one of PLACE_*
  placement: u32,
  // PLACE_REGULARISED's weight of the mass point against the planes, per plane
  regularisation: f32,
}

struct DispatchArgs {
  x: atomic<u32>,
  y: atomic<u32>,
  z: u32,
}

// Dispatches over the crossings and over the active cells: one buffer, as no pass both binds it and dispatches by it.
struct ListArgs {
  crossings: DispatchArgs,
  cells: DispatchArgs,
}

// blocks counts the live blocks of each level, 0 being bricks
struct Counts {
  vertices: atomic<u32>,
  triangles: atomic<u32>,
  crossings: atomic<u32>,
  unused: u32,
  blocks: array<atomic<u32>, 8>,
}

// a level of blocks being refined: its index and where its list and its children's start in blocks
struct Level {
  level: u32,
  parents: u32,
  children: u32,
}

@group(0) @binding(0) var<uniform> grid: Grid;
@group(0) @binding(1) var<storage, read_write> counts: Counts;
@group(0) @binding(2) var<storage, read_write> scanArgs: DispatchArgs;
@group(0) @binding(3) var<storage, read_write> listArgs: ListArgs;
@group(0) @binding(4) var<storage, read_write> blocks: array<u32>;
@group(0) @binding(5) var<storage, read_write> cellGeneration: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read_write> vertexOfCell: array<u32>;
@group(0) @binding(7) var<storage, read_write> activeCells: array<u32>;
@group(0) @binding(8) var<storage, read_write> crossings: array<u32>;
@group(0) @binding(9) var<storage, read_write> positions: array<vec4f>;
@group(0) @binding(10) var<storage, read_write> normals: array<vec4f>;
@group(0) @binding(11) var<storage, read_write> indices: array<u32>;
@group(0) @binding(12) var<storage, read_write> crossingSamples: array<vec2f>;
@group(0) @binding(13) var<storage, read_write> crossingPoints: array<vec4f>;
@group(0) @binding(14) var<storage, read_write> crossingNormals: array<vec4f>;
@group(0) @binding(15) var<storage, read_write> quadrics: array<vec4f>;
// each active cell's 12 edges' crossings, plus one so that zero is none; left zero for the next run
@group(0) @binding(16) var<storage, read_write> cellEdgeCrossings: array<u32>;
@group(0) @binding(17) var<uniform> level: Level;

// Where a cell's vertex goes, fastest first:
// - the crossings' mass point (Schaefer and Warren 2002): smooth, the best triangles, sharp features rounded;
// - that moved onto the surface by Newton steps along the field's normal (Ben-Israel 1966, as Iso-Points, Yifan et
//   al. 2021), smooth cells only;
// - the planes' least squares regularised toward the mass point (Trettner and Kobbelt 2020), by a direct solve,
//   clamped to the cell (Lindstrom 2000): one weight from sharp to smooth;
// - the planes' least squares by truncated SVD about the mass point (Ju et al. 2002), minimised within the cell
//   (Schaefer and Warren's box);
// - that, a smooth vertex then moved onto the surface as the second.
const PLACE_MASS = 0u;
const PLACE_PROJECTED = 1u;
const PLACE_REGULARISED = 2u;
const PLACE_QEF = 3u;
const PLACE_SURFACE = 4u;
// Newton steps onto the surface
const SURFACE_STEPS = 2;
// A cell is sharp where two of its crossings' normals part by more than this cosine (the normal cone of Kobbelt et
// al. 2001, "Feature Sensitive Surface Extraction"): its vertex keeps its planes' corner, and is marked sharp.
const SHARP_COSINE = 0.9;
const BRICK = 4;
const WORKGROUP = 64u;
const AXES = array<vec3i, 3>(vec3i(1, 0, 0), vec3i(0, 1, 0), vec3i(0, 0, 1));

fn pointAt(g: vec3i) -> vec3f { return grid.origin + vec3f(grid.first + g) * grid.spacing; }
fn inGrid(g: vec3i, limit: i32) -> bool { return all(g >= vec3i(0)) && all(g < vec3i(limit)); }
fn owns(g: vec3i) -> bool { return all(g >= vec3i(1)) && all(g < vec3i(i32(grid.points) - 1)); }
fn onBorder(cell: vec3i) -> bool { return any(cell == vec3i(0)) || any(cell == vec3i(i32(grid.points) - 2)); }
fn cellIndex(c: vec3i) -> u32 { let n = i32(grid.points); return u32(c.x + n * (c.y + n * c.z)); }
fn cellAt(i: u32) -> vec3i { let n = grid.points; return vec3i(vec3u(i % n, (i / n) % n, i / (n * n))); }
// bricks of points as crossings' low ends, the last row too: a border cell's far face lies there
fn bricksPerAxis() -> u32 { return (grid.points + u32(BRICK) - 1u) / u32(BRICK); }
fn brickAt(i: u32) -> vec3i { let b = bricksPerAxis(); return vec3i(vec3u(i % b, (i / b) % b, i / (b * b))); }
fn brickIndex(b: vec3i) -> u32 { let n = i32(bricksPerAxis()); return u32(b.x + n * (b.y + n * b.z)); }
fn groupsFor(count: u32) -> u32 { return (count + WORKGROUP - 1u) / WORKGROUP; }
${Th}
${Zg}

// A crossing is a grid edge whose ends differ in sign: its low end, its axis, and whether that end is inside.
fn packCrossing(g: vec3i, axis: i32, lowInside: bool) -> u32 {
  return u32(g.x) | (u32(g.y) << 9u) | (u32(g.z) << 18u) | (u32(axis) << 27u) | (select(0u, 1u, lowInside) << 29u);
}
fn crossingStart(packed: u32) -> vec3i {
  return vec3i(vec3u(packed & 511u, (packed >> 9u) & 511u, (packed >> 18u) & 511u));
}
fn crossingAxis(packed: u32) -> i32 { return i32((packed >> 27u) & 3u); }
fn crossingLowInside(packed: u32) -> bool { return (packed >> 29u) == 1u; }

// The 4 cells around a crossing, in order around its axis.
fn cellsAround(g: vec3i, axis: i32) -> array<vec3i, 4> {
  let u = AXES[(axis + 1) % 3];
  let v = AXES[(axis + 2) % 3];
  return array<vec3i, 4>(g, g - u, g - u - v, g - v);
}

// A cell's 12 edges, numbered by axis and then by the corner they start from.
fn cellEdge(axis: i32, start: vec3i) -> u32 {
  let across = select(select(start.xy, start.xz, axis == 1), start.yz, axis == 0);
  return u32(4 * axis + across.x + 2 * across.y);
}

// Slots in a list for a workgroup, taken with one atomic on the list's count: each invocation adds its own count to
// the workgroup's (zero at its start), lane 0 takes them all, and each gets the list's base plus what the lanes
// before it took.
var<workgroup> taken: array<atomic<u32>, 2>;
var<workgroup> takenBase: array<u32, 2>;

// Each workgroup takes a live block of the level and lists those of its 4x4x4 children the surface can reach: the
// child's centre lies within its half-diagonal of the surface, times the field's Lipschitz bound. The children of
// level 1 are bricks of 4x4x4 cells, listed at level 0 for scanBricks. Exact for a distance field, as a block holding
// surface lies in a parent holding it.
@compute @workgroup_size(4, 4, 4)
fn refineBlocks(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_id) local: vec3u) {
  let parent = dispatchedGroup(group);
  if (parent >= atomicLoad(&counts.blocks[level.level])) { return; }
  let side = 1 << (2u * (level.level - 1u));
  let corner = brickAt(blocks[level.parents + parent]) + vec3i(local) * side;
  if (any(corner >= vec3i(i32(bricksPerAxis())))) { return; }
  let span = f32(side * BRICK) * grid.spacing;
  let centre = pointAt(corner * BRICK) + vec3f(0.5 * span);
  if (abs(sdf(centre)) > 0.5 * sqrt(3.0) * span * grid.lipschitz) { return; }
  let slot = atomicAdd(&counts.blocks[level.level - 1u], 1u);
  blocks[level.children + slot] = brickIndex(corner);
  if (level.level == 1u) {
    atomicMax(&scanArgs.x, min(slot + 1u, DISPATCH_ROW));
    atomicMax(&scanArgs.y, slot / DISPATCH_ROW + 1u);
  }
}

var<workgroup> brickSamples: array<f32, 125>;
var<workgroup> liveBrickCount: u32;
fn brickSample(local: vec3i) -> f32 { return brickSamples[local.x + 5 * (local.y + 5 * local.z)]; }

// The first crossing to claim a cell in this run wins it; the generation mark spares clearing marks between runs.
fn claimCell(c: vec3i) -> bool {
  return inGrid(c, i32(grid.points) - 1) && atomicMax(&cellGeneration[cellIndex(c)], grid.generation) != grid.generation;
}

// Each live brick's 5x5x5 samples are taken once into the workgroup; each invocation lists the crossings on its
// point's 3 edges, and the cells its owned crossings claim first.
@compute @workgroup_size(4, 4, 4)
fn scanBricks(
  @builtin(workgroup_id) brick: vec3u,
  @builtin(local_invocation_id) local: vec3u,
  @builtin(local_invocation_index) lane: u32,
) {
  if (lane == 0u) { liveBrickCount = atomicLoad(&counts.blocks[0]); }
  let live = dispatchedGroup(brick);
  if (live >= workgroupUniformLoad(&liveBrickCount)) { return; }
  let origin = brickAt(blocks[live]) * BRICK;
  let n = i32(grid.points);
  for (var t = lane; t < 125u; t += 64u) {
    let g = origin + vec3i(vec3u(t % 5u, (t / 5u) % 5u, t / 25u));
    brickSamples[t] = select(1e30, sdf(pointAt(g)), inGrid(g, n));
  }
  workgroupBarrier();

  let here = vec3i(local);
  let g = origin + here;
  let d = brickSample(here);
  var found = array<i32, 3>(-1, -1, -1);
  var crossingCount = 0u;
  var claimed: array<u32, 12>;
  var claimCount = 0u;
  for (var axis = 0; axis < 3; axis++) {
    let next = brickSample(here + AXES[axis]);
    if (!inGrid(g + AXES[axis], n) || (d < 0.0) == (next < 0.0)) { continue; }
    found[crossingCount] = axis;
    crossingCount++;
    if (!owns(g)) { continue; }
    let around = cellsAround(g, axis);
    for (var k = 0; k < 4; k++) {
      if (claimCell(around[k])) { claimed[claimCount] = cellIndex(around[k]); claimCount++; }
    }
  }
  let crossingAt = atomicAdd(&taken[0], crossingCount);
  let claimAt = atomicAdd(&taken[1], claimCount);
  workgroupBarrier();
  if (lane == 0u) {
    let crossingTotal = atomicLoad(&taken[0]);
    let claimTotal = atomicLoad(&taken[1]);
    takenBase[0] = atomicAdd(&counts.crossings, crossingTotal);
    takenBase[1] = atomicAdd(&counts.vertices, claimTotal);
    let crossingEnd = takenBase[0] + crossingTotal;
    let claimEnd = takenBase[1] + claimTotal;
    atomicMax(&listArgs.crossings.x, min(groupsFor(crossingEnd), DISPATCH_ROW));
    atomicMax(&listArgs.crossings.y, (crossingEnd + WORKGROUP * DISPATCH_ROW - 1u) / (WORKGROUP * DISPATCH_ROW));
    atomicMax(&listArgs.cells.x, min(groupsFor(claimEnd), DISPATCH_ROW));
    atomicMax(&listArgs.cells.y, (claimEnd + WORKGROUP * DISPATCH_ROW - 1u) / (WORKGROUP * DISPATCH_ROW));
  }
  let crossingSlot = workgroupUniformLoad(&takenBase[0]) + crossingAt;
  let claimSlot = workgroupUniformLoad(&takenBase[1]) + claimAt;
  for (var k = 0u; k < crossingCount; k++) {
    let axis = found[k];
    let next = brickSample(here + AXES[axis]);
    crossings[crossingSlot + k] = packCrossing(g, axis, d < 0.0);
    crossingSamples[crossingSlot + k] = vec2f(d, next);
  }
  for (var k = 0u; k < claimCount; k++) {
    activeCells[claimSlot + k] = claimed[k];
    vertexOfCell[claimed[k]] = claimSlot + k;
  }
}

// The zero of the field between a and b, whose samples differ in sign: bisected, then interpolated in the last step.
// It stays on the grid edge, where a step along the normal near a sharp edge would land on the field's rounded side.
fn zeroBetween(a: vec3f, b: vec3f, samples: vec2f) -> vec3f {
  var low = vec2f(0.0, samples.x);
  var high = vec2f(1.0, samples.y);
  for (var step = 0u; step < grid.zeroSteps; step++) {
    let middle = 0.5 * (low.x + high.x);
    let d = sdf(mix(a, b, middle));
    if ((d < 0.0) == (low.y < 0.0)) { low = vec2f(middle, d); } else { high = vec2f(middle, d); }
  }
  return mix(a, b, low.x + (high.x - low.x) * low.y / (low.y - high.y));
}

// Each crossing's point is the field's zero on its edge, its normal the field's there, listed with the cells around
// it that are active.
@compute @workgroup_size(64)
fn placeCrossings(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.crossings)) { return; }
  let crossing = crossings[index];
  let g = crossingStart(crossing);
  let axis = crossingAxis(crossing);
  let p = zeroBetween(pointAt(g), pointAt(g + AXES[axis]), crossingSamples[index]);
  crossingPoints[index] = vec4f(p, 0.0);
  crossingNormals[index] = vec4f(sdfNormal(p, 0.05 * grid.spacing), 0.0);
  let around = cellsAround(g, axis);
  for (var k = 0; k < 4; k++) {
    if (!inGrid(around[k], i32(grid.points) - 1)) { continue; }
    let i = cellIndex(around[k]);
    if (atomicLoad(&cellGeneration[i]) != grid.generation) { continue; }
    cellEdgeCrossings[12u * vertexOfCell[i] + cellEdge(axis, g - around[k])] = index + 1u;
  }
}

// A cell's vertex minimises the squared distance to the tangent planes at its edges' crossings, within the cell.
// Its quadric is kept about it for simplification, locked on the grid's border, which tiles share.
@compute @workgroup_size(64)
fn placeVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.vertices)) { return; }
  let cell = cellAt(activeCells[index]);
  var points: array<vec3f, 12>;
  var planeNormals: array<vec3f, 12>;
  var count = 0;
  var mean = vec3f(0.0);
  var normalSum = vec3f(0.0);
  for (var edge = 0u; edge < 12u; edge++) {
    let listed = cellEdgeCrossings[12u * index + edge];
    if (listed == 0u) { continue; }
    cellEdgeCrossings[12u * index + edge] = 0u;
    let p = crossingPoints[listed - 1u].xyz;
    let normal = crossingNormals[listed - 1u].xyz;
    points[count] = p;
    planeNormals[count] = normal;
    mean += p;
    normalSum += normal;
    count++;
  }
  mean /= f32(count);
  var ata = mat3x3f(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  var atb = vec3f(0.0);
  var btb = 0.0;
  for (var k = 0; k < count; k++) {
    let n = planeNormals[k];
    let along = dot(n, points[k] - mean);
    ata += mat3x3f(n * n.x, n * n.y, n * n.z);
    atb += n * along;
    btb += along * along;
  }
  let low = pointAt(cell) - mean;
  let high = low + vec3f(grid.spacing);
  var cone = 1.0;
  for (var i = 0; i < count; i++) {
    for (var j = i + 1; j < count; j++) { cone = min(cone, dot(planeNormals[i], planeNormals[j])); }
  }
  let sharp = cone < SHARP_COSINE;
  var offset = vec3f(0.0);
  if (grid.placement == PLACE_REGULARISED) {
    let weight = max(grid.regularisation, 1e-4) * f32(count);
    offset = clamp(solveRegularised(ata, atb, weight), low, high);
  } else if (grid.placement >= PLACE_QEF) {
    let free = solveSymmetric(ata, atb).x;
    offset = minimumInBox(ata, atb, btb, low, high, free);
    // A ridge or corner thinner than a cell can stand out of it unsampled: the planes' free minimum is taken there,
    // within the neighbouring cells, when the field finds it nearer the surface than the cell's own minimum by more
    // than a thousandth of a cell.
    let reach = vec3f(grid.spacing);
    let outside = any(free < low) || any(free > high);
    if (grid.fieldChecks != 0u && outside && all(free >= low - reach) && all(free <= high + reach)) {
      if (abs(sdf(mean + free)) < abs(sdf(mean + offset)) - 1e-3 * grid.spacing) { offset = free; }
    }
  }
  var normal = normalize(normalSum);
  if ((grid.placement == PLACE_PROJECTED || grid.placement == PLACE_SURFACE) && !sharp) {
    // kept only while it stays within the cells around
    var onSurface = offset;
    var stepNormal = normal;
    for (var step = 0; step < SURFACE_STEPS; step++) {
      stepNormal = sdfNormal(mean + onSurface, 0.05 * grid.spacing);
      onSurface -= sdf(mean + onSurface) * stepNormal;
    }
    if (all(onSurface >= low - vec3f(grid.spacing)) && all(onSurface <= high + vec3f(grid.spacing))) {
      offset = onSurface;
      normal = stepNormal;
    }
  }
  positions[index] = vec4f(mean + offset, 1.0);
  // w marks a sharp edge or corner, where one normal cannot shade both sides
  normals[index] = vec4f(normal, select(0.0, 1.0, sharp));
  let quadric = movedBy(Quadric(ata, atb, btb, f32(count), onBorder(cell)), offset);
  let parts = quadricParts(quadric);
  for (var k = 0u; k < 3u; k++) { quadrics[3u * index + k] = parts[k]; }
}

// Each owned crossing joins the vertices of its 4 cells in a quad facing out, split along the diagonal whose
// midpoint the field finds nearer the surface, or else the shorter.
@compute @workgroup_size(64)
fn joinQuads(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  let crossing = crossings[min(index, arrayLength(&crossings) - 1u)];
  let g = crossingStart(crossing);
  let axis = crossingAxis(crossing);
  let joins = index < atomicLoad(&counts.crossings) && owns(g);
  var triangles: array<u32, 6>;
  if (joins) {
    var cells = cellsAround(g, axis);
    if (!crossingLowInside(crossing)) { cells = array<vec3i, 4>(cells[0], cells[3], cells[2], cells[1]); }
    var corner: array<vec3f, 4>;
    var vertex: array<u32, 4>;
    for (var k = 0; k < 4; k++) {
      vertex[k] = vertexOfCell[cellIndex(cells[k])];
      corner[k] = positions[vertex[k]].xyz;
    }
    var split13: bool;
    if (grid.fieldChecks != 0u) {
      split13 = abs(sdf(0.5 * (corner[1] + corner[3]))) < abs(sdf(0.5 * (corner[0] + corner[2])));
    } else {
      split13 = distance(corner[1], corner[3]) < distance(corner[0], corner[2]);
    }
    triangles = array<u32, 6>(vertex[0], vertex[1], vertex[2], vertex[0], vertex[2], vertex[3]);
    if (split13) { triangles = array<u32, 6>(vertex[0], vertex[1], vertex[3], vertex[1], vertex[2], vertex[3]); }
  }
  let at = atomicAdd(&taken[0], select(0u, 6u, joins));
  workgroupBarrier();
  if (lane == 0u) { takenBase[0] = 3u * atomicAdd(&counts.triangles, atomicLoad(&taken[0]) / 3u); }
  let base = workgroupUniformLoad(&takenBase[0]) + at;
  if (joins) { for (var j = 0u; j < 6u; j++) { indices[base + j] = triangles[j]; } }
}
`,n5=["grid","counts","scanArgs","listArgs","blocks","cellGeneration","vertexOfCell","activeCells","crossings","positions","normals","indices","crossingSamples","crossingPoints","crossingNormals","quadrics","cellEdgeCrossings","level"],xm={refineBlocks:["grid","counts","scanArgs","blocks","level"],scanBricks:["grid","counts","listArgs","blocks","cellGeneration","vertexOfCell","activeCells","crossings","crossingSamples"],placeCrossings:["grid","counts","vertexOfCell","crossings","crossingSamples","crossingPoints","crossingNormals","cellGeneration","cellEdgeCrossings"],placeVertices:["grid","counts","activeCells","positions","normals","quadrics","crossingPoints","crossingNormals","cellEdgeCrossings"],joinQuads:["grid","counts","vertexOfCell","crossings","positions","indices"]},jf={scanBricks:["scanArgs",0],placeCrossings:["listArgs",0],placeVertices:["listArgs",12],joinQuads:["listArgs",0]},_m=512,Wf=["mass","projected","regularised","qef","surface"],wm=256,Cc=140,Sm=392,km=72;function o5(e){const t=[];let n=0;for(let o=0;o<=1||4**(o-1)<e;o++){const a=Math.ceil(e/4**o)**3;t.push({most:a,start:n}),n+=a}return t}async function a5(e,{field:t}){const n=e.createShaderModule({code:`${t}
${t5}`}),o=Object.fromEntries(await Promise.all(Object.keys(xm).map(async h=>[h,await e.createComputePipelineAsync({layout:"auto",compute:{module:n,entryPoint:h}})]))),a={},s=(h,f,p=Cc)=>a[h]?.size>=f?a[h]:(a[h]?.destroy(),a[h]=e.createBuffer({size:Math.max(16,f),usage:p})),r=[];let i=0;function l(h,{origin:f,spacing:p,points:v,first:m=[0,0,0],lipschitz:g=1,zeroSteps:x=4,fieldChecks:_=!0,placement:k="qef",regularisation:b=.05,fieldEntries:z=[],timer:O=()=>{}}){if(v>_m)throw new Error(`a grid of at most ${_m} points a side`);const D=v**3,S=o5(Math.ceil(v/4)),E=Math.min(e.limits.maxBufferSize,e.limits.maxStorageBufferBindingSize);if(4*D>E)throw new Error(`a grid of ${v} points a side needs buffers of ${4*D} bytes, over this device's ${E}`);const C=Math.min(D,8*3*v*v,Math.floor(E/48)),y=a.cellGeneration;s("cellGeneration",4*D),i=a.cellGeneration===y?i+1:1;const A=new ArrayBuffer(64);if(new Float32Array(A,0,4).set([...f,p]),new Int32Array(A,16,3).set(m),new Uint32Array(A,28,2).set([v,i]),new Float32Array(A,36,1).set([g]),!Wf.includes(k))throw new Error(`placement is one of ${Wf.join(", ")}`);new Uint32Array(A,40,3).set([x,_?1:0,Wf.indexOf(k)]),new Float32Array(A,52,1).set([b]),e.queue.writeBuffer(s("grid",64,km),0,A);const M=S.length-1,F=new Uint32Array(12);F[4+M]=1,e.queue.writeBuffer(s("counts",48),0,F);const{start:$,most:W}=S[M];e.queue.writeBuffer(s("blocks",4*($+W)),4*$,new Uint32Array([0])),e.queue.writeBuffer(s("scanArgs",12,Sm),0,new Uint32Array([0,0,1])),e.queue.writeBuffer(s("listArgs",24,Sm),0,new Uint32Array([0,0,1,0,0,1])),s("vertexOfCell",4*D),s("activeCells",4*C),s("crossings",4*C),s("positions",16*C,Cc|GPUBufferUsage.VERTEX),s("normals",16*C,Cc|GPUBufferUsage.VERTEX),s("indices",24*C,Cc|GPUBufferUsage.INDEX),s("quadrics",48*C),s("crossingSamples",8*C),s("crossingPoints",16*C),s("crossingNormals",16*C),s("cellEdgeCrossings",48*C);const B=(T,V)=>{const q=h.beginComputePass({timestampWrites:O(T)}),N=o[T];q.setPipeline(N),q.setBindGroup(0,e.createBindGroup({layout:N.getBindGroupLayout(0),entries:xm[T].map(H=>({binding:n5.indexOf(H),resource:{buffer:a[H]}}))})),z.length&&q.setBindGroup(1,e.createBindGroup({layout:N.getBindGroupLayout(1),entries:z})),V(q),q.end()};for(let T=M;T>0;T--){r[T]??=e.createBuffer({size:16,usage:km}),e.queue.writeBuffer(r[T],0,new Uint32Array([T,S[T].start,S[T-1].start])),a.level=r[T];const V=S[T].most;B("refineBlocks",q=>q.dispatchWorkgroups(Math.min(V,wm),Math.ceil(V/wm)))}for(const T of Object.keys(jf))B(T,V=>V.dispatchWorkgroupsIndirect(a[jf[T][0]],jf[T][1]));return{listed:C}}async function u(h){const f=e.createCommandEncoder(),{listed:p}=l(f,h);e.queue.submit([f.finish()]);const{vertices:v,triangles:m}=await c(p),[g,x,_,k]=await Promise.all([d("positions",16*v,Float32Array),d("normals",16*v,Float32Array),d("indices",12*m,Uint32Array),d("activeCells",4*v,Uint32Array)]);return{positions:g,normals:x,indices:_,cells:k,vertices:v,triangles:m}}async function c(h){const[f,p,v]=await d("counts",12,Uint32Array);if(v>h||f>h)throw new Error("the surface is too detailed for this grid's lists");return{vertices:f,triangles:p}}async function d(h,f,p){const v=Math.max(16,Math.ceil(f/4)*4),m=e.createBuffer({size:v,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),g=e.createCommandEncoder();g.copyBufferToBuffer(a[h],0,m,0,v),e.queue.submit([g.finish()]),await m.mapAsync(GPUMapMode.READ);const x=new p(m.getMappedRange().slice(0,f));return m.destroy(),x}return{encode:l,counted:c,mesh:u,buffers:a,dispose(){for(const h of[...Object.values(a),...r])h?.destroy()}}}const s5=`
${Zg}
${Th}

struct Params {
  // the mean squared error a collapse may reach
  tolerance2: f32,
  // the least cosine between a triangle's normal before and after a collapse
  minCosine: f32,
  // the bits of a lock key holding the edge's index: the rest hold its error's bin
  idBits: u32,
  // one edge in 2^sampleBits is counted in the histogram, enough to find its middle without crowding its atomics
  sampleBits: u32,
  // the triangles to stop at, or 0 to stop only at the tolerance
  stopAt: u32,
}

@group(0) @binding(0) var<uniform> params: Params;
// [vertices, triangles] of the mesh
@group(0) @binding(1) var<storage, read_write> counts: array<atomic<u32>, 2>;
// dispatches over the triangles, then over the vertices
@group(0) @binding(2) var<storage, read_write> args: array<u32, 6>;
@group(0) @binding(3) var<storage, read_write> positions: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> normals: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> indices: array<u32>;
@group(0) @binding(6) var<storage, read_write> quadrics: array<vec4f>;
// each vertex's votes, as atomics where invocations meet at one, else plainly, as an atomic load is a full
// read-modify-write on some backends; an entry point uses one view
@group(0) @binding(7) var<storage, read_write> votes: array<atomic<u32>>;
@group(0) @binding(7) var<storage, read_write> plainVotes: array<u32>;
// a collapse's point, kept by its lower vertex
@group(0) @binding(8) var<storage, read_write> targets: array<vec4f>;
// each vertex's survivor: itself while it lives; after compaction, its new index
@group(0) @binding(9) var<storage, read_write> remap: array<u32>;
@group(0) @binding(10) var<storage, read_write> edgeKeys: array<u32>;
@group(0) @binding(11) var<storage, read_write> outPositions: array<vec4f>;
@group(0) @binding(12) var<storage, read_write> outNormals: array<vec4f>;
@group(0) @binding(13) var<storage, read_write> outIndices: array<u32>;
@group(0) @binding(14) var<storage, read_write> outCounts: array<atomic<u32>, 2>;
// a chosen collapse's upper end's neighbours, listed by its lower end
@group(0) @binding(15) var<storage, read_write> links: array<u32>;
// how many edges fall in each bin of error this round, then the bin past the round's last allowed (0: none), then
// the collapses made since the triangles were last counted
@group(0) @binding(16) var<storage, read_write> histogram: array<atomic<u32>, BINS + 2u>;
const ALLOWED = BINS;
const COLLAPSED = BINS + 1u;

const WORKGROUP = 64u;
const NONE = 0xffffffffu;
// how strongly a collapse's point is pulled toward its edge's middle, a share of its planes: where they leave it free
// (a flat or a ridge) it stays there
const PULL = 1e-3;
// a collapse may not leave a triangle less compact than this (4 sqrt 3 area over its sides squared: 1 equilateral),
// unless it was already
const LEAST_COMPACTNESS = 0.15;
// the error's bins, by its float's bits: 128 an octave over the 32 octaves below the tolerance
const BINS = 4096u;
const BIN_BITS = 12u;
const OCTAVE_BINS = 128;
// a round allows edges up to 1.5 times the error of its cheapest half (log2 1.5 octaves past)
const PAST_HALF = 75u;
// each vertex's votes in a round: the least lock key of its edges, whether that edge lost the lock, whether a
// triangle around it is changed by a chosen collapse, its mate in a chosen collapse, and kept by a collapse's lower end: its veto, how many of the upper end's
// neighbours it listed, and the least and greatest vertex opposite the collapsing edge
const VOTES = 8u;
// and, kept across rounds until the vertex moves, the last two partners whose collapse with it was vetoed, so it
// turns to its next cheapest edge instead of choosing a vetoed one again
const BANNED = 8u;
// and whether the vertex moved, merged or changed its bans since its edges were last ranked
const CHANGED = 10u;
const SLOTS = 11u;
const OFFER = 0u;
const LOST = 1u;
const TAKEN = 2u;
const MATE = 3u;
const VETO = 4u;
const LINKED = 5u;
const OPPOSITE_LOW = 6u;
const OPPOSITE_HIGH = 7u;
// the most neighbours listed for a collapse (each twice, from its two triangles): more vetoes it
const LINKS = 24u;

fn vote(v: u32, slot: u32) -> u32 { return SLOTS * v + slot; }
fn banned(a: u32, b: u32) -> bool {
  return voteOf(a, BANNED) == b || voteOf(a, BANNED + 1u) == b || voteOf(b, BANNED) == a || voteOf(b, BANNED + 1u) == a;
}
fn ban(v: u32, partner: u32) {
  setVote(v, BANNED + 1u, voteOf(v, BANNED));
  setVote(v, BANNED, partner);
}
fn unban(v: u32) {
  setVote(v, BANNED, NONE);
  setVote(v, BANNED + 1u, NONE);
}
fn voteOf(v: u32, slot: u32) -> u32 { return plainVotes[vote(v, slot)]; }
fn setVote(v: u32, slot: u32, value: u32) { plainVotes[vote(v, slot)] = value; }
fn sharedOf(v: u32, slot: u32) -> u32 { return atomicLoad(&votes[vote(v, slot)]); }
fn vetoShared(pair: u32) { atomicStore(&votes[vote(pair, VETO)], 1u); }
fn groupsFor(count: u32) -> u32 { return (count + WORKGROUP - 1u) / WORKGROUP; }
fn quadricAt(v: u32) -> Quadric { return quadricOf(quadrics[3u * v], quadrics[3u * v + 1u], quadrics[3u * v + 2u]); }
fn triangleAt(t: u32) -> vec3u { return vec3u(indices[3u * t], indices[3u * t + 1u], indices[3u * t + 2u]); }
fn degenerate(t: vec3u) -> bool { return t.x == t.y || t.y == t.z || t.z == t.x; }
fn compactness(a: vec3f, b: vec3f, c: vec3f) -> f32 {
  let sides = dot(b - a, b - a) + dot(c - b, c - b) + dot(a - c, a - c);
  return 2.0 * sqrt(3.0) * length(cross(b - a, c - a)) / max(sides, 1e-30);
}
fn veto(pair: u32) { setVote(pair, VETO, 1u); }
fn binOf(rank: u32) -> u32 {
  let low = bitcast<i32>(params.tolerance2) - (32 << 23u);
  return u32(clamp((bitcast<i32>(rank) - low) >> (28u - BIN_BITS), 0, i32(BINS) - 1));
}
fn mixed(x: u32) -> u32 {
  var h = x * 0x9e3779b1u;
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  return h;
}
// an edge, by the triangle corner it starts at, is taken from its lower vertex to its higher once
fn canonical(triangle: vec3u, k: u32) -> bool { return triangle[k] < triangle[(k + 1u) % 3u]; }

struct Collapse {
  at: vec3f,
  // its rank: its mean squared error's bits, NONE where not allowed
  rank: u32,
}

// An edge collapses into the point minimising its ends' summed quadrics, pulled gently toward its middle, where
// that lies within the cube about its middle as wide as the edge is long, or else the best of that point clamped to
// the cube, the edge's ends and its middle (Garland and Heckbert's fallback). It ranks by its error alone: a share of
// the edge's length added to it spent detail on even triangles. None where an end is locked or the error is past
// the tolerance.
fn collapseOf(one: u32, other: u32) -> Collapse {
  let a = min(one, other);
  let b = max(one, other);
  let pa = positions[a].xyz;
  let pb = positions[b].xyz;
  let middle = 0.5 * (pa + pb);
  let qa = movedBy(quadricAt(a), middle - pa);
  let qb = movedBy(quadricAt(b), middle - pb);
  let qa2 = qa.a + qb.a;
  let qb2 = qa.b + qb.b;
  let qc2 = qa.c + qb.c;
  let half = vec3f(0.5 * distance(pa, pb));
  let free = solveRegularised(qa2, qb2, PULL * (qa.planes + qb.planes));
  var x = free;
  var least = quadricError(qa2, qb2, qc2, free);
  if (any(abs(free) > half)) {
    let candidates = array<vec3f, 4>(clamp(free, -half, half), pa - middle, pb - middle, vec3f(0.0));
    least = 3.4e38;
    for (var i = 0; i < 4; i++) {
      let error = quadricError(qa2, qb2, qc2, candidates[i]);
      if (error < least) { least = error; x = candidates[i]; }
    }
  }
  let error = max(least, 0.0) / (qa.planes + qb.planes);
  let allowed = !qa.locked && !qb.locked && error <= params.tolerance2;
  let rank = bitcast<u32>(error);
  return Collapse(middle + x, select(NONE, rank, allowed));
}

// the dispatches for the mesh's counts
@compute @workgroup_size(1)
fn prepare() {
  let triangles = groupsFor(atomicLoad(&counts[1]));
  let vertices = groupsFor(atomicLoad(&counts[0]));
  args = array<u32, 6>(min(triangles, DISPATCH_ROW), (triangles + DISPATCH_ROW - 1u) / DISPATCH_ROW, 1u,
    min(vertices, DISPATCH_ROW), (vertices + DISPATCH_ROW - 1u) / DISPATCH_ROW, 1u);
}

fn clearVotes(v: u32) {
  for (var slot = 0u; slot < VOTES; slot++) {
    let empty = slot == LOST || slot == TAKEN || slot == VETO || slot == LINKED || slot == OPPOSITE_HIGH;
    setVote(v, slot, select(NONE, 0u, empty));
  }
}

@compute @workgroup_size(64)
fn startVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let v = dispatchedGroup(group) * WORKGROUP + lane;
  if (v >= atomicLoad(&counts[0])) { return; }
  clearVotes(v);
  unban(v);
  setVote(v, CHANGED, 1u);
  remap[v] = v;
}

// Each edge's rank, kept by its triangle and found anew only where an end changed, counted in its bin if sampled.
@compute @workgroup_size(64)
fn rankEdges(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  for (var k = 0u; k < 3u; k++) {
    let a = triangle[k];
    let b = triangle[(k + 1u) % 3u];
    var rank = NONE;
    if (!degenerate(triangle) && canonical(triangle, k)) {
      rank = edgeKeys[3u * t + k];
      if (voteOf(a, CHANGED) != 0u || voteOf(b, CHANGED) != 0u) {
        rank = NONE;
        if (!banned(a, b)) { rank = collapseOf(a, b).rank; }
      }
      let sampled = (mixed(3u * t + k) & ((1u << params.sampleBits) - 1u)) == 0u;
      if (rank != NONE && sampled) { atomicAdd(&histogram[binOf(rank)], 1u); }
    }
    edgeKeys[3u * t + k] = rank;
  }
}

// The round's last bin allowed: past the bin where the cheapest half of the edges ends, or of the collapses still
// wanted, found by a prefix sum over the threads' runs of bins (Hillis and Steele). The histogram empties.
const SCAN = 256u;
var<workgroup> sums: array<u32, SCAN>;
@compute @workgroup_size(256)
fn chooseBins(@builtin(local_invocation_index) lane: u32) {
  let per = BINS / SCAN;
  var own = 0u;
  for (var i = 0u; i < per; i++) { own += atomicLoad(&histogram[lane * per + i]); }
  sums[lane] = own;
  workgroupBarrier();
  for (var step = 1u; step < SCAN; step *= 2u) {
    let before = select(0u, sums[max(lane, step) - step], lane >= step);
    workgroupBarrier();
    sums[lane] += before;
    workgroupBarrier();
  }
  var half = (sums[SCAN - 1u] + 1u) / 2u;
  if (params.stopAt > 0u) {
    // a collapse takes two triangles; the histogram counts one edge in 2^sampleBits
    let live = atomicLoad(&counts[1]) - min(atomicLoad(&counts[1]), 2u * atomicLoad(&histogram[COLLAPSED]));
    let wanted = select(0u, (live - params.stopAt) / 2u, live > params.stopAt);
    half = min(half, max(select(0u, 1u, wanted > 0u), (wanted / 2u) >> params.sampleBits));
  }
  let start = select(0u, sums[max(lane, 1u) - 1u], lane > 0u);
  if (start < half && sums[lane] >= half) {
    var seen = start;
    var last = lane * per;
    for (var i = 0u; i < per && seen < half; i++) {
      seen += atomicLoad(&histogram[lane * per + i]);
      last = lane * per + i;
    }
    atomicStore(&histogram[ALLOWED], last + PAST_HALF + 1u);
  }
  if (half == 0u && lane == 0u) { atomicStore(&histogram[ALLOWED], 0u); }
  workgroupBarrier();
  for (var i = 0u; i < per; i++) { atomicStore(&histogram[lane * per + i], 0u); }
}

fn lockKey(t: u32, k: u32) -> u32 {
  let rank = edgeKeys[3u * t + k];
  if (rank == NONE) { return NONE; }
  let bin = binOf(rank);
  if (bin >= atomicLoad(&histogram[ALLOWED])) { return NONE; }
  return (bin << params.idBits) | (3u * t + k);
}

// Each edge allowed, neither end near a collapse already chosen, offers its lock key to its ends.
@compute @workgroup_size(64)
fn offerEdges(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  for (var k = 0u; k < 3u; k++) {
    let key = lockKey(t, k);
    if (key == NONE || sharedOf(triangle[k], TAKEN) != 0u || sharedOf(triangle[(k + 1u) % 3u], TAKEN) != 0u) { continue; }
    atomicMin(&votes[vote(triangle[k], OFFER)], key);
    atomicMin(&votes[vote(triangle[(k + 1u) % 3u], OFFER)], key);
  }
}

// A triangle is locked by the least offer at its vertices, the least key of the edges whose collapse would change
// it; a vertex's offered edge loses where a triangle around the vertex is locked by another.
@compute @workgroup_size(64)
fn claimEdges(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  if (degenerate(triangle)) { return; }
  let offers = vec3u(voteOf(triangle.x, OFFER), voteOf(triangle.y, OFFER), voteOf(triangle.z, OFFER));
  let lock = min(offers.x, min(offers.y, offers.z));
  for (var k = 0u; k < 3u; k++) {
    if (offers[k] != NONE && offers[k] != lock) { setVote(triangle[k], LOST, 1u); }
  }
}

// An edge whose key held at both ends is chosen: each end notes its mate, and the lower keeps the collapse's point.
// The offers then try again where no chosen collapse is near (Luby's rounds), so the chosen set grows toward one no
// other edge can join.
@compute @workgroup_size(64)
fn choosePairs(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let v = dispatchedGroup(group) * WORKGROUP + lane;
  if (v >= atomicLoad(&counts[0])) { return; }
  setVote(v, CHANGED, 0u);
  let key = voteOf(v, OFFER);
  if (key == NONE || voteOf(v, LOST) != 0u) { return; }
  let corner = key & ((1u << params.idBits) - 1u);
  let t = corner / 3u;
  let k = corner % 3u;
  let a = indices[3u * t + k];
  let b = indices[3u * t + (k + 1u) % 3u];
  if (v != a || voteOf(b, OFFER) != key || voteOf(b, LOST) != 0u) { return; }
  setVote(a, MATE, b);
  setVote(b, MATE, a);
  targets[a] = vec4f(collapseOf(a, b).at, 0.0);
}

// Each triangle changed by a chosen collapse marks its vertices taken, and every triangle clears its vertices' offers
// for the next try.
@compute @workgroup_size(64)
fn markTaken(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  if (degenerate(triangle)) { return; }
  let changed = voteOf(triangle.x, MATE) != NONE || voteOf(triangle.y, MATE) != NONE || voteOf(triangle.z, MATE) != NONE;
  for (var k = 0u; k < 3u; k++) {
    if (changed) { setVote(triangle[k], TAKEN, 1u); }
    setVote(triangle[k], OFFER, NONE);
    setVote(triangle[k], LOST, 0u);
  }
}

// Each triangle vetoes a collapse that would fold or thin it, notes the vertex opposite a collapsing edge, and lists
// its other vertices as neighbours of a collapse's upper end.
@compute @workgroup_size(64)
fn checkTriangles(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  if (degenerate(triangle)) { return; }
  var pair: array<u32, 3>;
  for (var k = 0u; k < 3u; k++) {
    let mate = sharedOf(triangle[k], MATE);
    pair[k] = select(NONE, min(triangle[k], mate), mate != NONE);
  }
  for (var k = 0u; k < 3u; k++) {
    if (pair[k] == NONE) { continue; }
    let next = pair[(k + 1u) % 3u];
    let last = pair[(k + 2u) % 3u];
    if (next == pair[k]) {
      let opposite = triangle[(k + 2u) % 3u];
      atomicMin(&votes[vote(pair[k], OPPOSITE_LOW)], opposite);
      atomicMax(&votes[vote(pair[k], OPPOSITE_HIGH)], opposite);
    } else if (last != pair[k]) {
      let p0 = positions[triangle.x].xyz;
      let p1 = positions[triangle.y].xyz;
      let p2 = positions[triangle.z].xyz;
      var moved = array<vec3f, 3>(p0, p1, p2);
      moved[k] = targets[pair[k]].xyz;
      let before = cross(p1 - p0, p2 - p0);
      let after = cross(moved[1] - moved[0], moved[2] - moved[0]);
      let folds = dot(before, after) <= params.minCosine * length(before) * length(after);
      let thinned = compactness(moved[0], moved[1], moved[2]) < min(LEAST_COMPACTNESS, compactness(p0, p1, p2));
      if (folds || thinned) { vetoShared(pair[k]); }
      if (triangle[k] != pair[k]) {
        let at = atomicAdd(&votes[vote(pair[k], LINKED)], 2u);
        if (at + 2u <= LINKS) {
          links[LINKS * pair[k] + at] = triangle[(k + 1u) % 3u];
          links[LINKS * pair[k] + at + 1u] = triangle[(k + 2u) % 3u];
        }
      }
    }
  }
}

// The link condition (Dey et al. 1999): the ends of a collapsing edge may share no neighbour but the vertices
// opposite it, or the surface would pinch. Each triangle around the lower end alone looks for its other vertices
// among the upper end's listed neighbours.
@compute @workgroup_size(64)
fn checkLinks(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  if (degenerate(triangle)) { return; }
  for (var k = 0u; k < 3u; k++) {
    let v = triangle[k];
    let mate = voteOf(v, MATE);
    if (mate == NONE || mate < v || mate == triangle[(k + 1u) % 3u] || mate == triangle[(k + 2u) % 3u]) { continue; }
    let listed = voteOf(v, LINKED);
    if (listed > LINKS) { veto(v); continue; }
    for (var j = 1u; j < 3u; j++) {
      let other = triangle[(k + j) % 3u];
      if (other == voteOf(v, OPPOSITE_LOW) || other == voteOf(v, OPPOSITE_HIGH)) { continue; }
      for (var i = 0u; i < listed; i++) {
        if (links[LINKS * v + i] == other) { veto(v); }
      }
    }
  }
}

// Each collapse left unvetoed moves its lower end to its point, with both ends' quadrics, and retires the upper.
// Every vertex clears its votes for the next round.
@compute @workgroup_size(64)
fn collapsePairs(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let v = dispatchedGroup(group) * WORKGROUP + lane;
  if (v >= atomicLoad(&counts[0])) { return; }
  let p = voteOf(v, MATE);
  if (p != NONE && v < p && voteOf(v, VETO) == 0u) {
    let at = targets[v].xyz;
    let qv = movedBy(quadricAt(v), at - positions[v].xyz);
    let qp = movedBy(quadricAt(p), at - positions[p].xyz);
    let merged = Quadric(qv.a + qp.a, qv.b + qp.b, qv.c + qp.c, qv.planes + qp.planes, false);
    let parts = quadricParts(merged);
    for (var k = 0u; k < 3u; k++) { quadrics[3u * v + k] = parts[k]; }
    let nv = normals[v];
    let np = normals[p];
    positions[v] = vec4f(at, 1.0);
    normals[v] = vec4f(normalize(nv.xyz * qv.planes + np.xyz * qp.planes), max(nv.w, np.w));
    remap[p] = v;
    atomicAdd(&histogram[COLLAPSED], 1u);
    unban(v);
    setVote(v, CHANGED, 1u);
  } else if (p != NONE && v < p) {
    ban(v, p);
    ban(p, v);
    setVote(v, CHANGED, 1u);
    setVote(p, CHANGED, 1u);
  }
  clearVotes(v);
}

@compute @workgroup_size(64)
fn remapTriangles(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  for (var k = 0u; k < 3u; k++) { indices[3u * t + k] = remap[indices[3u * t + k]]; }
}

// Compaction takes a workgroup's slots with one atomic on the list's count, as dual contouring does.
var<workgroup> taken: atomic<u32>;
var<workgroup> takenBase: u32;

// Each living vertex moves to the next free slot of the output, remap keeping where.
@compute @workgroup_size(64)
fn compactVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let v = dispatchedGroup(group) * WORKGROUP + lane;
  let lives = v < atomicLoad(&counts[0]) && remap[min(v, arrayLength(&remap) - 1u)] == v;
  let at = atomicAdd(&taken, select(0u, 1u, lives));
  workgroupBarrier();
  if (lane == 0u) { takenBase = atomicAdd(&outCounts[0], atomicLoad(&taken)); }
  let slot = workgroupUniformLoad(&takenBase) + at;
  if (lives) {
    outPositions[slot] = positions[v];
    outNormals[slot] = normals[v];
    remap[v] = slot;
  }
}

@compute @workgroup_size(64)
fn compactTriangles(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  let triangle = triangleAt(min(t, arrayLength(&indices) / 3u - 1u));
  let kept = t < atomicLoad(&counts[1]) && !degenerate(triangle);
  let at = atomicAdd(&taken, select(0u, 1u, kept));
  workgroupBarrier();
  if (lane == 0u) { takenBase = atomicAdd(&outCounts[1], atomicLoad(&taken)); }
  let slot = workgroupUniformLoad(&takenBase) + at;
  if (kept) { for (var k = 0u; k < 3u; k++) { outIndices[3u * slot + k] = remap[triangle[k]]; } }
}

// Every few rounds the living triangles gather to the front of the output, to be copied back, so later rounds
// dispatch over only them; their vertices rank their edges anew, as the triangles' slots move.
@compute @workgroup_size(64)
fn gatherTriangles(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  let triangle = triangleAt(min(t, arrayLength(&indices) / 3u - 1u));
  let kept = t < atomicLoad(&counts[1]) && !degenerate(triangle);
  let at = atomicAdd(&taken, select(0u, 1u, kept));
  workgroupBarrier();
  if (lane == 0u) { takenBase = atomicAdd(&outCounts[1], atomicLoad(&taken)); }
  let slot = workgroupUniformLoad(&takenBase) + at;
  if (kept) {
    for (var k = 0u; k < 3u; k++) {
      outIndices[3u * slot + k] = triangle[k];
      setVote(triangle[k], CHANGED, 1u);
    }
  }
}

// The gathered triangles become the mesh's, the collapses count from them, and the dispatches follow their count.
@compute @workgroup_size(1)
fn adoptTriangles() {
  atomicStore(&counts[1], atomicLoad(&outCounts[1]));
  atomicStore(&outCounts[1], 0u);
  atomicStore(&histogram[COLLAPSED], 0u);
  let triangles = groupsFor(atomicLoad(&counts[1]));
  args[0] = min(triangles, DISPATCH_ROW);
  args[1] = (triangles + DISPATCH_ROW - 1u) / DISPATCH_ROW;
}

// the mesh's counts become the output's
@compute @workgroup_size(1)
fn finish() {
  atomicStore(&counts[0], atomicLoad(&outCounts[0]));
  atomicStore(&counts[1], atomicLoad(&outCounts[1]));
}
`,r5=["params","counts","args","positions","normals","indices","quadrics","votes","targets","remap","edgeKeys","outPositions","outNormals","outIndices","outCounts","links","histogram"],zm={prepare:["counts","args"],startVertices:["counts","votes","remap"],rankEdges:["params","counts","indices","positions","quadrics","votes","edgeKeys","histogram"],chooseBins:["params","counts","histogram"],offerEdges:["params","counts","indices","edgeKeys","votes","histogram"],claimEdges:["counts","indices","votes"],markTaken:["counts","indices","votes"],choosePairs:["params","counts","indices","votes","positions","quadrics","targets"],checkTriangles:["params","counts","indices","votes","positions","targets","links"],checkLinks:["counts","indices","votes","links"],collapsePairs:["counts","votes","positions","normals","quadrics","targets","remap","histogram"],remapTriangles:["counts","indices","remap"],compactVertices:["counts","remap","positions","normals","outPositions","outNormals","outCounts"],compactTriangles:["counts","indices","remap","outIndices","outCounts"],gatherTriangles:["counts","indices","outIndices","outCounts","votes"],adoptTriangles:["counts","args","outCounts","histogram"],finish:["counts","outCounts"]},i5=new Set(["gatherTriangles","rankEdges","offerEdges","claimEdges","markTaken","checkTriangles","checkLinks","remapTriangles","compactTriangles"]),l5=new Set(["prepare","chooseBins","adoptTriangles","finish"]),Tm=4,Mm="copy",c5=4,u5=["offerEdges","claimEdges","choosePairs","markTaken"],Cm=["rankEdges","chooseBins",...Array.from({length:c5},()=>u5).flat(),"checkTriangles","checkLinks","collapsePairs","remapTriangles"],d5=11,Rm=4096,f5=12,h5=16384,p5=24,ml=140,m5=72;async function v5(e){const t=e.createShaderModule({code:s5}),n=Object.fromEntries(await Promise.all(Object.keys(zm).map(async r=>[r,await e.createComputePipelineAsync({layout:"auto",compute:{module:t,entryPoint:r}})]))),o={},a=(r,i,l=ml)=>o[r]?.size>=i?o[r]:(o[r]?.destroy(),o[r]=e.createBuffer({size:Math.max(16,i),usage:l}));function s(r,{mesh:i,vertices:l,triangles:u,iterations:c=8,tolerance:d,target:h=0,maxTurn:f=Math.PI/3,timer:p,timeEach:v=!0}){const m=Math.max(32-f5,Math.ceil(Math.log2(3*u))),g=Math.max(0,Math.floor(Math.log2(3*u/h5))),x=new ArrayBuffer(32);new Float32Array(x,0,2).set([d*d,Math.cos(f)]),new Uint32Array(x,8,3).set([m,g,h]),e.queue.writeBuffer(a("params",32,m5),0,x),e.queue.writeBuffer(a("outCounts",8),0,new Uint32Array(2)),e.queue.writeBuffer(a("histogram",4*Rm+16),0,new Uint32Array(Rm+4)),a("args",24,ml|GPUBufferUsage.INDIRECT),a("votes",4*d5*l),a("targets",16*l),a("remap",4*l),a("links",4*p5*l),a("edgeKeys",12*u),a("outPositions",16*l,ml|GPUBufferUsage.VERTEX),a("outNormals",16*l,ml|GPUBufferUsage.VERTEX),a("outIndices",12*u,ml|GPUBufferUsage.INDEX);const _={...o,...i},k=Object.fromEntries(Object.entries(zm).map(([S,E])=>[S,e.createBindGroup({layout:n[S].getBindGroupLayout(0),entries:E.map(C=>({binding:r5.indexOf(C),resource:{buffer:_[C]}}))})])),z=["prepare","startVertices",...Array.from({length:c},(S,E)=>E%Tm===Tm-1&&E<c-1?[...Cm,"gatherTriangles",Mm,"adoptTriangles"]:Cm).flat(),"compactVertices","compactTriangles","finish"],O=!!p&&v;let D=O?null:r.beginComputePass({timestampWrites:p?.("simplify")});for(const S of z){if(S===Mm){O||D.end(),r.copyBufferToBuffer(o.outIndices,0,i.indices,0,12*u),O||(D=r.beginComputePass());continue}O&&(D=r.beginComputePass({timestampWrites:p(S)})),D.setPipeline(n[S]),D.setBindGroup(0,k[S]),l5.has(S)?D.dispatchWorkgroups(1):D.dispatchWorkgroupsIndirect(_.args,i5.has(S)?0:12),O&&D.end()}return O||D.end(),{positions:o.outPositions,normals:o.outNormals,indices:o.outIndices}}return{encode:s,dispose(){for(const r of Object.values(o))r.destroy()}}}const g5=2e3,y5=[0,0,0,5],b5="@group(1) @binding(0) var sdfProgram: texture_2d<f32>;",x5=(e,t=!1)=>e.length<=g5?ph(hi,Bl,e,{gradient:t}):hh(hi,Bl,e.ops,{gradient:t}),_5=`fn sdfDifferenceNormal(p: vec3f, h: f32) -> vec3f {
  let a = vec3f(1.0, -1.0, -1.0); let b = vec3f(-1.0, -1.0, 1.0); let c = vec3f(-1.0, 1.0, -1.0); let d = vec3f(1.0, 1.0, 1.0);
  return normalize(a * sdfDistance(p + a * h) + b * sdfDistance(p + b * h) + c * sdfDistance(p + c * h) + d * sdfDistance(p + d * h));
}`,w5={analytic:`fn sdfNormal(p: vec3f, h: f32) -> vec3f {
  let g = sdfNear(p, p, 20.0 * h).near.yzw;
  return select(vec3f(0.0, 1.0, 0.0), normalize(g), dot(g, g) > 0.0);
}`,differences:"fn sdfNormal(p: vec3f, h: f32) -> vec3f { return sdfDifferenceNormal(p, h); }"},S5=(e,t="differences")=>`${b5}
${e}
fn sdfAt(p: vec3f, fine: f32) -> f32 { return sdfDistance(p); }
${v0}
fn sdf(p: vec3f) -> f32 { return sdfDistance(p); }
${_5}
${w5[t]}
`,k5=e=>`${e}
struct Paint {
  normalStep: f32,
}
@group(0) @binding(4) var<storage, read_write> normals: array<vec4f>;
@group(0) @binding(5) var<uniform> paint: Paint;
@group(0) @binding(0) var<storage, read> positions: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> colours: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> ids: array<f32>;
// [vertices, triangles], as dual contouring or simplification counted them
@group(0) @binding(3) var<storage, read> counts: array<u32, 2>;

${Th}
@compute @workgroup_size(64)
fn paintVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let vertex = dispatchedGroup(group) * 64u + lane;
  if (vertex >= counts[0]) { return; }
  let p = positions[vertex].xyz;
  let surface = sdfSurface(p);
  colours[vertex] = surface.colour;
  ids[vertex] = surface.id;
  normals[vertex] = vec4f(sdfDifferenceNormal(p, paint.normalStep), normals[vertex].w);
}
`,Hf=1024;function z5(e){let t=null,n=null,o=null;const a={},s=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});async function r(p,v){const m=S5(x5(p,v==="analytic"),v);if(t?.field===m)return t;t?.contouring.dispose();const[g,x]=await Promise.all([a5(e,{field:m}),e.createComputePipelineAsync({layout:"auto",compute:{module:e.createShaderModule({code:k5(m)}),entryPoint:"paintVertices"}})]);return t={field:m,contouring:g,paint:x}}function i(p){const{width:v,height:m,data:g}=Lv(p);return(!n||n.height<m)&&(n?.destroy(),n=e.createTexture({size:[v,m],format:"rgba32float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})),e.queue.writeTexture({texture:n},g,{bytesPerRow:16*v},[v,m]),n}function l(p,v){return a[p]?.size>=v?a[p]:(a[p]?.destroy(),a[p]=e.createBuffer({size:v,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_SRC}))}const u=e.features.has("timestamp-query")&&{queries:e.createQuerySet({type:"timestamp",count:2*Hf}),resolved:e.createBuffer({size:16*Hf,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC})},c=p=>v=>{if(p.length===Hf)return;const m=p.push(v)-1;return{querySet:u.queries,beginningOfPassWriteIndex:2*m,endOfPassWriteIndex:2*m+1}};async function d(p){const v=await Us(e,u.resolved,BigUint64Array,4*p.length),m={};return p.forEach((g,x)=>m[g]=(m[g]??0)+Number(v[2*x+1]-v[2*x])/1e6),m}async function h(p,{points:v=128,region:m=p.bound??y5,tile:g,lipschitz:x,zeroSteps:_,fieldChecks:k,placement:b,gradient:z="analytic",simplify:O,timed:D=!1}={}){const S=D&&u?[]:null,E=S?c(S):void 0,{contouring:C,paint:y}=await r(p,z);O?.iterations>0&&(o??=await v5(e));const A=[{binding:0,resource:i(p).createView()}],[M,F,$,W]=m,B=2*W/(v-5),T=[M-W-2*B,F-W-2*B,$-W-2*B],V=g?g.at.map(le=>le*g.cells):[0,0,0],q=g?Math.min(g.cells,...V.map(le=>v-2-le))+2:v,N=x??(p.lipschitz<Il?p.lipschitz:1/0),H=e.createCommandEncoder(),{listed:J}=C.encode(H,{origin:T,spacing:B,points:q,first:V,lipschitz:N,zeroSteps:_,fieldChecks:k,placement:b,fieldEntries:A,timer:E});let{positions:re,normals:Z,indices:ue}=C.buffers;const{counts:ie,quadrics:te,listArgs:de}=C.buffers;if(O?.iterations>0){const{iterations:le,tolerance:me=.25,target:_e,maxTurn:He}=O;({positions:re,normals:Z,indices:ue}=o.encode(H,{mesh:{counts:ie,positions:re,normals:Z,indices:ue,quadrics:te},vertices:J,triangles:2*J,iterations:le,tolerance:me*B,target:_e,maxTurn:He,timer:E,timeEach:D!=="whole"}))}e.queue.writeBuffer(s,0,new Float32Array([.25*B]));const ke=l("colours",16*J),Ie=l("ids",4*J),$e=H.beginComputePass({timestampWrites:E?.("paintVertices")});$e.setPipeline(y),$e.setBindGroup(0,e.createBindGroup({layout:y.getBindGroupLayout(0),entries:[re,ke,Ie,ie,Z,s].map((le,me)=>({binding:me,resource:{buffer:le}}))})),$e.setBindGroup(1,e.createBindGroup({layout:y.getBindGroupLayout(1),entries:A})),$e.dispatchWorkgroupsIndirect(de,12),$e.end(),S&&H.resolveQuerySet(u.queries,0,2*S.length,u.resolved,0),e.queue.submit([H.finish()]);const[{vertices:De,triangles:Oe},K]=await Promise.all([C.counted(J),S?d(S):null]);return{passes:K,vertices:De,triangles:Oe,origin:V.map((le,me)=>T[me]+le*B),spacing:B,points:q,first:V,simplified:O?.iterations>0,buffers:{positions:re,normals:Z,colours:ke,ids:Ie,indices:ue}}}async function f(p,v){const m=await h(p,v),{vertices:g,triangles:x,buffers:_}=m,[k,b,z,O,D,S]=await Promise.all([Us(e,_.positions,Float32Array,4*g),Us(e,_.normals,Float32Array,4*g),Us(e,_.colours,Float32Array,4*g),Us(e,_.ids,Float32Array,g),Us(e,_.indices,Uint32Array,3*x),m.simplified?null:Us(e,t.contouring.buffers.activeCells,Uint32Array,g)]);return{...m,positions:k,normals:b,colours:z,ids:O,indices:D,cells:S}}return{update:h,mesh:f,dispose(){t?.contouring.dispose(),o?.dispose(),s.destroy(),n?.destroy();for(const p of Object.values(a))p.destroy()}}}async function Us(e,t,n,o){const a=Math.max(16,4*o),s=e.createBuffer({size:a,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=e.createCommandEncoder();r.copyBufferToBuffer(t,0,s,0,a),e.queue.submit([r.finish()]),await s.mapAsync(GPUMapMode.READ);const i=new n(s.getMappedRange().slice(0,4*o));return s.destroy(),i}const T5=Object.fromEntries(Object.entries(nt).map(([e,t])=>[t.code,e]));function M5({texels:e,length:t}){const n=[];for(let o=0;o<t;){const a=e[4*o];if(a===Fa||a===co||a===to){const s=Array.from(e.subarray(4*o+4,4*o+8));s[3]>0&&s.every(Number.isFinite)&&n.push(s),o+=Qn}else{if(a<0)break;o+=1+vr(T5[a])}}return n}function C5(e,t,{cellsAcross:n=8,least:o=64,most:a=2048}={}){const s=Math.min(e[3],...t.map(i=>i[3]).filter(i=>i>0)),r=Math.ceil(n*e[3]/s)+5;return Math.min(a,Math.max(o,r))}function R5([e,t,n,o],a){const s=2*o/(a-5);return{origin:[e,t,n].map(r=>r-o-2*s),spacing:s}}const Am=e=>Math.hypot(e[0],e[1],e[2]),Om=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],A5=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function O5({points:e,region:t,cells:n,spheres:o=[],view:a=null}){const{origin:s,spacing:r}=R5(t,e),i=Math.ceil((e-2)/n),l=(n+1)*r,u=Math.sqrt(3)/2*l,c=[];for(let d=0;d<i;d++)for(let h=0;h<i;h++)for(let f=0;f<i;f++){const p=[f,h,d],v=p.map((g,x)=>s[x]+(g*n+.5*(n+1))*r);if(o.length&&!o.some(g=>Am(Om(g,v))<=g[3]+u))continue;const m={at:p,centre:v,radius:u,visible:!0,angle:0,distance:0};if(a){const g=Om(v,a.position);m.distance=Am(g);const x=m.distance<=u;m.angle=x?0:Math.acos(Math.min(1,Math.max(-1,A5(g,a.forward)/m.distance))),m.visible=x||m.angle-Math.asin(Math.min(1,u/m.distance))<=a.fov}c.push(m)}return a&&c.sort((d,h)=>h.visible-d.visible||d.angle-h.angle||d.distance-h.distance),c}const Em={size:3,stride:4},E5={positions:[qc.PositionKind,Em],normals:[qc.NormalKind,Em],colours:[qc.ColorKind,{size:4,stride:4}]};function q5(e,t){const n=new Uint32Array(6*t);for(let o=0;o<t;o++){const[a,s,r]=e.subarray(3*o,3*o+3);n.set([a,s,s,r,r,a],6*o)}return n}function P5(e){const t=e.createShaderModule({code:`
@group(0) @binding(0) var<storage, read> triangles: array<u32>;
@group(0) @binding(1) var<storage, read_write> lines: array<u32>;
@group(0) @binding(2) var<uniform> count: u32;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let t = id.x + id.y * 65535u * 64u;
  if (t >= count) { return; }
  let a = triangles[3u * t];
  let b = triangles[3u * t + 1u];
  let c = triangles[3u * t + 2u];
  lines[6u * t] = a; lines[6u * t + 1u] = b; lines[6u * t + 2u] = b;
  lines[6u * t + 3u] = c; lines[6u * t + 4u] = c; lines[6u * t + 5u] = a;
}`}),n=e.createComputePipeline({layout:"auto",compute:{module:t,entryPoint:"main"}});return()=>{const o=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let a=null,s=null;return{of(r,i){const l=Math.max(16,24*i);(!a||a.size<l)&&(a?.destroy(),a=e.createBuffer({size:Math.ceil(l*1.25/4)*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX}),s=new ov(a,a.size)),e.queue.writeBuffer(o,0,new Uint32Array([i]));const u=e.createCommandEncoder(),c=u.beginComputePass();c.setPipeline(n),c.setBindGroup(0,e.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}},{binding:1,resource:{buffer:a}},{binding:2,resource:{buffer:o}}]}));const d=Math.ceil(i/64);return c.dispatchWorkgroups(Math.min(d,65535),Math.ceil(d/65535)),c.end(),e.queue.submit([u.finish()]),s},dispose(){a?.destroy(),o.destroy()}}}}function $5(e){const t={},n=GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST;return{copy({vertices:o,triangles:a,buffers:s}){const r={positions:16*o,normals:16*o,colours:16*o,ids:4*o,indices:12*a},i=e.createCommandEncoder();for(const[l,u]of Object.entries(r)){const c=Math.max(16,Math.ceil(u/4)*4);t[l]?.size>=c||(t[l]?.destroy(),t[l]=e.createBuffer({size:Math.ceil(c*1.25/4)*4,usage:n})),i.copyBufferToBuffer(s[l],0,t[l],0,c)}return e.queue.submit([i.finish()]),{...t}},dispose(){for(const o of Object.values(t))o.destroy()}}}function I5(e){const t=Math.atan(Math.tan(e.fov/2)*Math.max(1,e.getEngine().getAspectRatio(e)));return{position:e.globalPosition.asArray(),forward:e.getDirection(pe.Forward()).normalize().asArray(),fov:t}}function D5(){const e=new Worker(new URL("/sdf-editor/assets/program-mesh.worker-Do0u8Jtb.js",import.meta.url),{type:"module"});return{update:(t,n)=>new Promise(o=>{e.onmessage=({data:a})=>o(a),e.postMessage({program:t,options:n})}),dispose:()=>e.terminate()}}function B5({scene:e,options:t=()=>({points:128}),timed:n=()=>!1,shading:o=()=>({wireframe:!1,xray:!0})}){const a=e.getEngine(),s=a._device,r=s?z5(s):D5(),i=new Qo("sdf-surface",e);i.backFaceCulling=!1,i.metadata={ownWireframe:!0};const l=new Qo("sdf-surface-wires",e);l.fillMode=B2.LineListDrawMode,l.metadata={ownWireframe:!0},l.disableLighting=!0,l.emissiveColor=new kt(.85,.85,.9),l.zOffset=-1;const u=1;e.setRenderingAutoClearDepthStencil(u,!1);const c=s?P5(s):null,d=new Map;let h=!0,f=null,p=!1,v=null;function m(z){if(d.has(z))return d.get(z);const O=new Uc(`sdf-surface ${z}`,e);O.material=i;const D=new Uc(`sdf-surface-wires ${z}`,e);D.material=l,D.isPickable=!1,D.renderingGroupId=u;const S=new Map,E=s?$5(s):null,C=c?.(),y=M=>s?(S.has(M)||S.set(M,new ov(M,M.size)),S.get(M)):M,A={mesh:O,wires:D,lineCount:0,show(M){const{vertices:F,triangles:$,origin:W,spacing:B,points:T}=M,V=E?E.copy(M):M;for(const H of S.keys())Object.values(V).includes(H)||S.delete(H);for(const[H,[J,{size:re,stride:Z}]]of Object.entries(E5)){const ue=y(V[H]);if(O.getVertexBuffer(J)?.getBuffer?.()===ue)continue;const ie=new qc(a,ue,J,{updatable:!1,size:re,stride:Z,takeBufferOwnership:!1});for(const te of[O,D])te.setVerticesBuffer(ie,!1)}A.lineCount=6*$,s?(O.setIndexBuffer(y(V.indices),F,3*$,!0),D.setIndexBuffer(C.of(V.indices,$),F,A.lineCount,!0)):(O.setIndices(V.indices,F),D.setIndices(q5(V.indices,$),F));const q=new pe(...W),N=B*(T??t().points);for(const H of[O,D])H.setBoundingInfo(new N2(q,q.add(new pe(N,N,N))))},dispose(){D.dispose(),O.dispose(),E?.dispose(),C?.dispose(),d.delete(z)}};return d.set(z,A),A}const g=e.onBeforeRenderObservable.add(()=>{const{wireframe:z,xray:O}=o();for(const{mesh:D,wires:S,lineCount:E}of d.values())S.setEnabled(h&&E>0&&z),D.setEnabled(h&&!(z&&O));i.disableColorWrite=z}),x=512,_=128;function k(z,{points:O,fitPoints:D,tileCells:S,radial:E,most:C}){const y=z.bound??[0,0,0,5],A=M5(z),M=D?C5(y,A,{most:C}):O,F=S||(M>x?_:0);if(!s||!F||F>=M-2)return{points:Math.min(M,x),steps:[{key:"whole"}]};const $=e.activeCamera,W=O5({points:M,region:y,cells:F,spheres:A,view:E&&$?I5($):null});return{points:M,steps:W.map(({at:B})=>({key:B.join(","),tile:{at:B,cells:F}}))}}async function b(){for(p=!0;f;){const z=performance.now(),O=hr(f);f=null;const{points:D,fitPoints:S,tileCells:E,radial:C,most:y,...A}=t(),M=k(O,{points:D,fitPoints:S,tileCells:E,radial:C,most:y}),F=new Set(M.steps.map(W=>W.key));for(const[W,B]of d)F.has(W)||B.dispose();const $={vertices:0,triangles:0,passes:{}};for(const{key:W,tile:B}of M.steps){if(f)break;const T=await r.update(O,{...A,points:M.points,tile:B,timed:n()});m(W).show(T),$.vertices+=T.vertices,$.triangles+=T.triangles;for(const[V,q]of Object.entries(T.passes??{}))$.passes[V]=($.passes[V]??0)+q}v={...$,points:M.points,tiles:M.steps.length,ms:performance.now()-z,on:s?"GPU":"CPU worker"}}p=!1}return{stats:()=>v,setEnabled(z){h=z},setTree(z){f=z,p||b()},dispose(){e.onBeforeRenderObservable.remove(g);for(const z of[...d.values()])z.dispose();i.dispose(),l.dispose(),r.dispose()}}}const Rc=e=>e>0?e/1e6:void 0;function N5(e){if(e.isWebGPU){const n=e._adapterInfo??{};return{api:"WebGPU",vendor:n.vendor,device:n.description||n.device||n.architecture,"max buffer":e._adapterSupportedLimits?.maxStorageBufferBindingSize,"GPU timing":e._device.features.has("timestamp-query")?"timestamp queries":"unavailable"}}const t=e.getGlInfo();return{api:`WebGL ${e.webGLVersion}`,vendor:t.vendor,device:t.renderer,"GPU timing":e.getCaps().timerQuery?"timer queries":"unavailable"}}function F5({scene:e,raymarcher:t,surface:n,settings:o}){const a=e.getEngine();a.enableGPUTimingMeasurements=!0;const s=new ey(a);s.captureGPUFrameTime=!0;const r=new ty(e);r.captureFrameTime=!0,r.captureRenderTime=!0;let i={at:performance.now(),count:t.stats().marches,rate:0};function l(c){const d=performance.now();return d-i.at>1e3&&(i={at:d,count:c,rate:(c-i.count)*1e3/(d-i.at)}),i.rate}function u(){const c=o(),d={};if(c.marching){const f=t.stats();d.march={shader:f.shader,"program texels":f.texels,size:`${f.size.width} × ${f.size.height}`,"edge pass":f.edged?"on":"off","temporal upscaling":f.resolved?"on":"off","marches a second":l(f.marches).toFixed(1),"GPU ms":Rc(f.gpu.march)},d["scene depth"]={"GPU ms":Rc(f.gpu.depth)}}const h=c.meshing&&n()?.stats();return h&&(d.mesh={on:h.on,grid:`${h.points}³`,vertices:h.vertices,triangles:h.triangles,"edit to shown ms":h.ms,...Object.fromEntries(Object.entries(h.passes??{}).map(([f,p])=>[`${f} GPU ms`,p]))}),d["main pass"]={"GPU ms":Rc(a.gpuTimeInFrameForMainPass?.counter.lastSecAverage)},d}return{sections:()=>({device:N5(a),engine:{Babylon:F2.Version,canvas:`${a.getRenderingCanvas().width} × ${a.getRenderingCanvas().height}`,"hardware scaling":a.getHardwareScalingLevel()},frame:{fps:a.getFps(),"CPU frame ms":r.frameTimeCounter.lastSecAverage,"CPU render ms":r.renderTimeCounter.lastSecAverage,"GPU frame ms":Rc(s.gpuFrameTimeCounter.lastSecAverage)},steps:u()}),dispose(){s.dispose(),r.dispose(),a.enableGPUTimingMeasurements=!1}}}const V5={class:"stats"},L5={class:"section"},G5={key:0,class:"step"},U5={class:"name"},j5={class:"value"},W5={__name:"StatsOverlay",props:{stats:{type:Object,required:!0}},setup(e){const t=e,n=ae(t.stats.sections()),o=setInterval(()=>n.value=t.stats.sections(),250);It(()=>clearInterval(o));const a=(r,i)=>r==="steps"?i:{"":i},s=r=>r==null?"n/a":typeof r=="number"?Number.isInteger(r)?r.toLocaleString():r.toFixed(2):r;return(r,i)=>(G(),se("div",V5,[(G(!0),se(Xe,null,ht(n.value,(l,u)=>(G(),se(Xe,{key:u},[L("div",L5,we(u),1),(G(!0),se(Xe,null,ht(a(u,l),(c,d)=>(G(),se(Xe,{key:d},[d?(G(),se("div",G5,we(d),1)):Ne("",!0),(G(!0),se(Xe,null,ht(c,(h,f)=>(G(),se("div",{key:f,class:"row"},[L("span",U5,we(f),1),L("span",j5,we(s(h)),1)]))),128))],64))),128))],64))),128))]))}},H5=$t(W5,[["__scopeId","data-v-e81726cc"]]),K5=["data-pie-item"],X5=["data-pie-toggle"],vl=110,Y5=20,Q5=250,Kf=62,Z5=90,J5={__name:"ShadingPie",props:{request:{type:Number,default:0}},setup(e){const t=e,n=Bt("global_settings"),o=I(()=>n.value.display),a={W:Math.PI,E:0,S:Math.PI/2,N:-Math.PI/2,NW:-3*Math.PI/4,NE:-Math.PI/4,SW:3*Math.PI/4,SE:Math.PI/4},s=()=>o.value.overlays!==!1,r=()=>o.value.overlays=!s(),i=()=>o.value.wireframe.xray!==!1,l=T=>o.value.wireframe[T]!==!1,u=[{label:"Wireframe",at:"W",icon:Z0,on:()=>o.value.shading==="wireframe",run:()=>o.value.shading="wireframe"},{label:"Solid",at:"E",icon:J0,on:()=>(o.value.shading??"solid")==="solid",run:()=>o.value.shading="solid"},{label:"Rendered",at:"N",icon:th,on:()=>o.value.shading==="rendered",run:()=>o.value.shading="rendered"},{label:"Toggle X-Ray",at:"NW",icon:Lb,on:i,run:()=>o.value.wireframe.xray=!i()},{label:"SDF Wires",at:"SW",icon:i0,on:()=>l("sdf"),run:()=>o.value.wireframe.sdf=!l("sdf")},{label:"Mesh Wires",at:"SE",icon:ip,on:()=>l("meshes"),run:()=>o.value.wireframe.meshes=!l("meshes")},{label:"Overlays",at:"S",icon:lp,on:s,run:r}],c=u.length-1,d=T=>({on:()=>o.value.overlay.metric===T,run:()=>o.value.overlay.metric=o.value.overlay.metric===T?"none":T}),h=[{label:"All",icon:lp,on:s,run:r},{label:"Grid",at:Math.PI,icon:zb,on:()=>o.value.show_world_grid,run:()=>o.value.show_world_grid=!o.value.show_world_grid},{label:"Gap",at:-2*Math.PI/3,icon:lb,...d("gap")},{label:"SDF Z",at:-Math.PI/3,icon:i0,...d("sdf")},{label:"Mesh Z",at:0,icon:ip,...d("mesh")}],f=vl+112,p=ae(!1),v=ae({x:0,y:0}),m={x:0,y:0},g=ae(0),x=ae(null),_=ae(null),k=I(()=>x.value===c);let b=0,z=!1;const O=T=>({transform:`translate(-50%, -50%) translate(${Math.cos(a[T])*vl}px, ${Math.sin(a[T])*vl}px)`}),D=T=>({x:Math.cos(a.S)*f+(T.at===void 0?0:Math.cos(T.at)*Kf),y:Math.sin(a.S)*f+(T.at===void 0?0:Math.sin(T.at)*Kf)}),S=T=>({transform:`translate(-50%, -50%) translate(${D(T).x}px, ${D(T).y}px)`}),E=(T,V)=>Math.abs(Math.atan2(Math.sin(T-V),Math.cos(T-V)));function C(){const T=m.x-v.value.x,V=m.y-v.value.y;if(g.value=Math.atan2(V,T),Math.hypot(T,V)<Y5)return x.value=_.value=null;let q=null;u.forEach((J,re)=>{(q===null||E(g.value,a[J.at])<E(g.value,a[u[q].at]))&&(q=re)}),x.value=q;const N=h.map(J=>Math.hypot(T-D(J).x,V-D(J).y)),H=N.indexOf(Math.min(...N));_.value=k.value&&N[H]<Z5?H:null}function y(){p.value=!1,x.value=_.value=null}function A(T){T===c&&_.value!==null?h[_.value].run():T!==null&&u[T].run(),y()}function M(T){m.x=T.clientX,m.y=T.clientY,p.value&&C()}function F(T){!p.value||T.key.toLowerCase()!=="z"||!z||(z=!1,performance.now()-b>=Q5&&x.value!==null&&A(x.value))}function $(T){p.value&&((T.key==="Escape"||T.key.toLowerCase()==="z"&&!T.repeat)&&y(),T.stopPropagation(),T.preventDefault())}function W(T){if(!p.value)return;T.stopPropagation(),T.preventDefault();const V=T.target.closest?.("[data-pie-toggle]");if(V&&T.button===0)return h[V.dataset.pieToggle].run();const q=T.target.closest?.("[data-pie-item]");A(T.button!==0?null:q?u.findIndex(N=>N.label===q.dataset.pieItem):x.value)}Ce(()=>t.request,()=>{if(p.value)return y();const T=document.querySelector("#canvas")?.getBoundingClientRect(),q=T&&m.x>=T.left&&m.x<=T.right&&m.y>=T.top&&m.y<=T.bottom?m:{x:T.left+T.width/2,y:T.top+T.height/2},N=vl+70;v.value={x:Math.min(Math.max(q.x,T.left+N),T.right-N),y:Math.min(Math.max(q.y,T.top+vl/2+30),T.bottom-f-Kf-30)},b=performance.now(),z=!0,p.value=!0,C()});const B=[["pointermove",M],["keyup",F],["keydown",$],["pointerdown",W],["contextmenu",T=>p.value&&T.preventDefault()]];for(const[T,V]of B)window.addEventListener(T,V,!0);return It(()=>{for(const[T,V]of B)window.removeEventListener(T,V,!0)}),(T,V)=>p.value?(G(),se("div",{key:0,class:"pie",style:on({left:`${v.value.x}px`,top:`${v.value.y}px`}),"data-shading-pie":""},[L("div",{class:Rt(["hub",{aimed:x.value!==null}]),style:on({transform:`rotate(${g.value}rad)`})},V[0]||(V[0]=[L("div",{class:"pointer"},null,-1)]),6),(G(),se(Xe,null,ht(u,(q,N)=>L("button",{key:q.label,class:Rt(["item",{on:q.on(),hot:x.value===N}]),style:on(O(q.at)),"data-pie-item":q.label},[(G(),Se(Ao(q.icon),{size:16})),L("span",null,we(q.label),1)],14,K5)),64)),k.value?(G(),se(Xe,{key:0},ht(h,(q,N)=>L("button",{key:q.label,class:Rt(["toggle",{on:q.on(),hot:_.value===N,all:!q.at}]),style:on(S(q)),"data-pie-toggle":N},[(G(),Se(Ao(q.icon),{size:16})),L("span",null,we(q.label),1)],14,X5)),64)):Ne("",!0)],4)):Ne("",!0)}},eR=$t(J5,[["__scopeId","data-v-d31ead09"]]);function z0(e,t){const n=new Set(Wr(e,t).map(a=>a.id)),o=[];return t.traverse(a=>n.has(a.id)&&o.push(a)),o}const tR=(e,t)=>({material:{},modifiers:[],...e._makeConfigFromLib(t),children:[]});function nR(e,t,n){const o=new Set(t.map(r=>r.id)),a=t[0].parent.id,s=r=>{if(!r.children?.length)return r;const i=r.children.filter(u=>!o.has(u.id)).map(s);return r.id===a&&i.splice(r.children.slice(0,r.children.findIndex(u=>u.id===t[0].id)).filter(u=>!o.has(u.id)).length,0,{...tR(e,n),children:t}),i.length===r.children.length&&i.every((u,c)=>u===r.children[c])?r:Object.create(r,{children:{value:i}})};return s(e.root)}function oR(e,t,n){const o=t[0].parent,a=o.children.findIndex(r=>r.id===t[0].id),s=e.addNode(o,n);e.moveNode(s.id,o.id,a);for(const r of t)e.moveNode(r.id,s.id,s.children.length);return s}function aR(e,t,n){const o=new Set(t.map(s=>s.id)),a=s=>{const r=(s.children??[]).map(a),i=o.has(s.id)?{modifiers:{value:[...s.modifiers,e._makeConfigFromLib(n)]}}:{};return r.every((u,c)=>u===s.children[c])&&!o.has(s.id)?s:Object.create(s,{children:{value:r},...i})};return a(e.root)}const sR={class:"head"},rR={class:"title"},iR={class:"groups"},lR={key:0,class:"section"},cR={class:"tiles"},uR=["title","data-add-op","onClick","onPointerenter"],dR={key:0,class:"none"},fR=560,hR=480,pR={__name:"AddMenu",props:{request:{type:Number,default:0},grouping:{type:Number,default:0},modifying:{type:Number,default:0}},setup(e){const t=e,n=Bt("sdf_scene"),o=Bt("state"),a=(B,T)=>T.title&&!T.title.includes(":")?T.title:B.replace(/^(sd|op|ud)/,"").replace(/([a-z])([A-Z0-9])/g,"$1 $2"),s=(B,T)=>Object.entries(vo.$categories[B]).filter(([V])=>nt[V]?.kind===T).map(([V,q])=>({value:V,title:a(V,q)})).map((V,q,N)=>N.filter(H=>H.title===V.title).length>1?{...V,title:a(V.value,{})}:V),r=s("DISTANCE_FUNCTIONS","shape"),i=Object.entries(dr).map(([B,T])=>({value:B,title:T.title,babylon:!0})),l=Q0(),u=s("BOOLEAN_OPS","combine"),c=/^op(Translate|9?0?Rotate|Scale$|Transform|Affine)/,d=["POSITIONING_OPS","DISPLACEMENT_OPS","PRIMITIVE_OPS"].flatMap(B=>[...s(B,"warp"),...s(B,"modify")]).filter(B=>!c.test(B.value)),h=ae(!1),f=ae(null),p=ae("add"),v=ae(""),m=ae(null),g=ae({x:0,y:0}),x={x:0,y:0},_=()=>n.value?.findNodeById(o.value.selected_shape_id)??null,k=()=>{const B=_()??n.value?.root;return nt[B?.op]?.kind==="combine"?B:B?.parent??n.value?.root},b=I(()=>{const B=v.value?.toLowerCase()??"";return{add:[...r,...i],group:u,modify:d}[p.value].filter(T=>!B||T.title.toLowerCase().includes(B)||T.value.toLowerCase().includes(B))}),z=B=>B.length===1?B[0].name||"the node":`${B.length} nodes`,O=I(()=>({add:()=>`Add to ${k()?.name||"the scene"}`,group:()=>`Group ${z(f.value)} in`,modify:()=>`Add a modifier to ${z(f.value)}`})[p.value]()),D=I(()=>[{title:p.value==="add"?"SDF":"",ops:b.value.filter(B=>!B.babylon)},{title:"Babylon",ops:b.value.filter(B=>B.babylon)}].filter(B=>B.ops.length)),S=I(()=>v.value?b.value[0]:null),E=I(()=>({left:`${Math.max(8,Math.min(g.value.x-40,innerWidth-fR-8))}px`,top:`${Math.max(8,Math.min(g.value.y-40,innerHeight-hR-8))}px`}));function C(B){const T=f.value,V=p.value;if(A(),V==="modify")return T.forEach(H=>H.addModifier(B.value));const q=k(),N=H=>{const J=V==="group"?oR(n.value,T,B.value):n.value.addNode(q.id,B.value);J&&H&&Object.assign(J.args,H),J&&vi(o.value,J.id)};if(B.value==="bjsGltf")return l.dialog({title:"glTF model",message:"The .glb or .gltf file's URL",prompt:{model:"",type:"url"},cancel:!0,dark:!0}).onOk(H=>H&&N({url:H}));N()}function y(B){const T={group:nR,modify:aR}[p.value];o.value.preview_tree=B&&T?Lo(T(n.value,f.value,B.value)):null}function A(){y(null),h.value=!1,f.value=null,p.value="add",v.value=""}function M(B){B.key==="Escape"?A():B.key==="Enter"&&S.value&&C(S.value)}const F=B=>(x.x=B.clientX,x.y=B.clientY),$=B=>h.value&&!B.target.closest?.("[data-add-menu]")&&A();function W(B,T="add"){g.value={...x},f.value=B,p.value=T,h.value=!0,Kt(()=>m.value?.focus())}return Ce(()=>t.request,()=>W(null)),Ce(()=>t.grouping,()=>{const B=z0(o.value,n.value);B.length&&W(B,"group")}),Ce(()=>t.modifying,()=>{const B=z0(o.value,n.value);B.length&&W(B,"modify")}),window.addEventListener("pointermove",F,!0),window.addEventListener("pointerdown",$,!0),It(()=>{window.removeEventListener("pointermove",F,!0),window.removeEventListener("pointerdown",$,!0)}),(B,T)=>(G(),Se(zl,{to:"body"},[h.value?(G(),se("div",{key:0,class:"add-menu",style:on(E.value),"data-add-menu":"",onPointerdown:T[2]||(T[2]=Dn(()=>{},["stop"])),onKeydown:Dn(M,["stop"])},[L("div",sR,[L("span",rR,we(O.value),1),w(fr,{ref_key:"search",ref:m,modelValue:v.value,"onUpdate:modelValue":T[0]||(T[0]=V=>v.value=V),dense:"",dark:"",borderless:"",placeholder:"Search",class:"search"},{prepend:P(()=>[w(Bn,{name:"mdi-magnify",size:"xs"})]),_:1},8,["modelValue"])]),L("div",iR,[(G(!0),se(Xe,null,ht(D.value,V=>(G(),se(Xe,{key:V.title},[V.title?(G(),se("div",lR,we(V.title),1)):Ne("",!0),L("div",cR,[(G(!0),se(Xe,null,ht(V.ops,q=>(G(),se("button",{key:q.value,class:Rt(["tile",{first:q===S.value}]),title:q.title,"data-add-op":q.value,onClick:N=>C(q),onPointerenter:N=>y(q),onPointerleave:T[1]||(T[1]=N=>y(null))},[L("img",lr({ref_for:!0},Q(uu)(q.value),{alt:"",loading:"lazy",draggable:"false"}),null,16),L("span",null,we(q.title),1)],42,uR))),128))])],64))),128)),b.value.length?Ne("",!0):(G(),se("div",dR,"No results"))])],36)):Ne("",!0)]))}},mR=$t(pR,[["__scopeId","data-v-eed2bec6"]]),fn=go(null),qm=(e,t)=>({x0:Math.min(e.x,t.x),y0:Math.min(e.y,t.y),x1:Math.max(e.x,t.x),y1:Math.max(e.y,t.y)}),Xf=(e,t,n)=>n==="subtract"?e.filter(o=>!t.has(o)):[...new Set([...n==="add"?e:[],...t])];function vR(e,t,n){let o=!1;for(let a=0,s=e.length-1;a<e.length;s=a++){const[r,i]=e[a],[l,u]=e[s];i>n!=u>n&&t<(l-r)*(n-i)/(u-i)+r&&(o=!o)}return o}function gR({canvas:e,state:t,picture:n}){let o={x:0,y:0},a=null;const s=p=>({x:p.clientX,y:p.clientY});function r(p,{x0:v,y0:m,x1:g,y1:x},_){const k=new Set;if(!p)return k;const b=e.getBoundingClientRect(),z=p.width/b.width,O=p.height/b.height,D=Math.max(0,Math.floor((v-b.left)*z)),S=Math.min(p.width,Math.ceil((g-b.left)*z)),E=Math.max(0,Math.floor((m-b.top)*O)),C=Math.min(p.height,Math.ceil((x-b.top)*O));for(let y=E;y<C;y++)for(let A=D;A<S;A++){const M=p.ids[y*p.width+A];M&&!k.has(M)&&_(b.left+(A+.5)/z,b.top+(y+.5)/O)&&k.add(M)}return k}const i=p=>{const v=e.getBoundingClientRect(),m=o.x>=v.left&&o.x<v.right&&o.y>=v.top&&o.y<v.bottom;fn.value=m||p.kind==="box"||p.kind==="lasso"?{...p,area:[v.top,innerWidth-v.right,innerHeight-v.bottom,v.left]}:null},l=p=>{t.selection=p,p.includes(t.selected_shape_id)||(t.selected_shape_id=p.at(-1)??0)};function u(p){const v=_=>k=>{k.preventDefault(),k.stopPropagation(),k.clientX!==void 0&&(o=s(k)),_?.(k)},m={pointermove:v(p.move),pointerdown:v(_=>_.button===2&&!p.right?x(!0):p.down?.(_)),pointerup:v(p.up),wheel:v(p.wheel),contextmenu:v(),click:v(),keydown:_=>{_.key==="Escape"?v(()=>x(!0))(_):_.key==="Enter"&&v(()=>x(!1))(_)}},g={capture:!0,passive:!1};for(const[_,k]of Object.entries(m))window.addEventListener(_,k,g);const x=_=>{for(const[k,b]of Object.entries(m))k==="click"?setTimeout(()=>window.removeEventListener(k,b,g)):window.removeEventListener(k,b,g);fn.value=null,a=null,p.end?.(_)};return a=x,x}function c(){if(a)return;const p=t.selection.slice();let v=null,m="add",g=null,x=null;const _=()=>i(v?{kind:"box",...qm(v,o),subtract:m==="subtract"}:{kind:"cross",...o}),k=()=>v&&l(Xf(p,r(g,qm(v,o),()=>!0),m));u({async down(b){v||(m=b.button===1||b.shiftKey?"subtract":"add",v=o,_(),g=await(x=n()))},move:()=>(_(),k()),async up(){v&&(g=await x,k(),a(!1))},end:b=>b&&l(p)}),_()}function d(){if(a)return;let p=25,v=null,m=null;n().then(_=>m=_);const g=()=>i({kind:"circle",...o,radius:p,subtract:v==="subtract"}),x=()=>{if(g(),!v||!m)return;const{x:_,y:k}=o;l(Xf(t.selection,r(m,{x0:_-p,y0:k-p,x1:_+p,y1:k+p},(b,z)=>Math.hypot(b-_,z-k)<=p),v))};u({down:_=>(v=_.button===1||_.shiftKey?"subtract":"add",x()),move:x,up:()=>v=null,wheel:_=>(p=Math.max(4,p-Math.sign(_.deltaY)*(2+p/10)),g())}),g()}async function h(p){if(a||p.button!==2||!(p.ctrlKey||p.metaKey)||p.target!==e)return;p.preventDefault(),p.stopPropagation(),o=s(p);const v=t.selection.slice(),m=p.shiftKey?"subtract":"add",g=[[o.x,o.y]],x=n();window.addEventListener("contextmenu",k=>k.preventDefault(),{capture:!0,once:!0});const _=()=>i({kind:"lasso",points:g.slice(),subtract:m==="subtract"});u({move:()=>(g.push([o.x,o.y]),_()),async up(){if(a(!1),g.length<3)return;const k=g.map(O=>O[0]),b=g.map(O=>O[1]),z={x0:Math.min(...k),y0:Math.min(...b),x1:Math.max(...k),y1:Math.max(...b)};l(Xf(v,r(await x,z,(O,D)=>vR(g,O,D)),m))},right:!0}),_()}const f=p=>o=s(p);return window.addEventListener("pointerdown",h,{capture:!0}),window.addEventListener("pointermove",f,{passive:!0}),{box:c,circle:d,stop(){a?.(!0),window.removeEventListener("pointerdown",h,{capture:!0}),window.removeEventListener("pointermove",f)}}}const yR=["x","y","width","height"],bR=["cx","cy","r"],xR=["points"],_R={key:3,fill:"none"},wR=["y1","y2"],SR=["x1","x2"],kR={__name:"SelectGesture",setup(e){return(t,n)=>Q(fn)?(G(),se("svg",{key:0,class:Rt(["select-gesture",{subtract:Q(fn).subtract}]),style:on({clipPath:`inset(${Q(fn).area.map(o=>`${o}px`).join(" ")})`})},[Q(fn).kind==="box"?(G(),se("rect",{key:0,x:Q(fn).x0+.5,y:Q(fn).y0+.5,width:Q(fn).x1-Q(fn).x0,height:Q(fn).y1-Q(fn).y0},null,8,yR)):Q(fn).kind==="circle"?(G(),se("circle",{key:1,cx:Q(fn).x,cy:Q(fn).y,r:Q(fn).radius},null,8,bR)):Q(fn).kind==="lasso"?(G(),se("polygon",{key:2,points:Q(fn).points.map(o=>o.join(",")).join(" ")},null,8,xR)):Q(fn).kind==="cross"?(G(),se("g",_R,[L("line",{x1:"0",y1:Q(fn).y+.5,x2:"100%",y2:Q(fn).y+.5},null,8,wR),L("line",{x1:Q(fn).x+.5,y1:"0",x2:Q(fn).x+.5,y2:"100%"},null,8,SR)])):Ne("",!0)],6)):Ne("",!0)}},zR=$t(kR,[["__scopeId","data-v-22f90a53"]]),TR=["onClick"],MR={__name:"SelectGroupedMenu",props:{request:{type:Number,default:0}},setup(e){const t=e,n=Bt("state"),o=Bt("sdf_scene"),a=ae(!1),s=ae({x:0,y:0});let r={x:0,y:0};const i=d=>r={x:d.clientX,y:d.clientY},l=()=>a.value=!1,u=d=>a.value&&d.key==="Escape"&&l();addEventListener("pointermove",i,{passive:!0}),addEventListener("pointerdown",l),addEventListener("keydown",u),It(()=>{removeEventListener("pointermove",i),removeEventListener("pointerdown",l),removeEventListener("keydown",u)}),Ce(()=>t.request,()=>{s.value={x:Math.min(r.x-20,innerWidth-200),y:Math.min(r.y-14,innerHeight-190)},a.value=!0});function c(d){Yb(n.value,o.value,d),l()}return(d,h)=>a.value?(G(),se("div",{key:0,class:"grouped",style:on({left:`${s.value.x}px`,top:`${s.value.y}px`}),"data-select-grouped":"",onPointerdown:h[0]||(h[0]=Dn(()=>{},["stop"]))},[h[1]||(h[1]=L("div",{class:"title"},"Select Grouped",-1)),(G(!0),se(Xe,null,ht(Q(Rv),(f,p)=>(G(),se("button",{key:p,type:"button",onClick:v=>c(p)},we(f.label),9,TR))),128))],36)):Ne("",!0)}},CR=$t(MR,[["__scopeId","data-v-500dd0f0"]]),Yf=new kt(1,.667,.251),Pm=new kt(.945,.345,0),RR=new kt(0,0,0);function AR({scene:e,sdf:t,hiddenIn:n,selected:o,active:a,outline:s,wires:r}){const i=new Map;let l=[];function u(p,v){const g=e.getMeshByName("node_"+p.id)?.computeWorldMatrix(!0).multiply(Vg(e,p)),x=g?.m.join();if(!g||x===v.world)return;v.root.freezeWorldMatrix(g),v.world=x;const _=v.root.getChildMeshes(!0).find(k=>k.metadata?.ground);if(_){const k=g.getTranslation(),b=yn.Invert(g),z=pe.TransformCoordinates(new pe(k.x,Math.min(0,k.y),k.z),b);_.dispose();const O=Cl.CreateDashedLines(v.root.name+"_ground",{points:[pe.Zero(),z],dashNb:24},e);Object.assign(O,{parent:v.root,isPickable:!1,color:_.color,alpha:.5}).metadata={ground:!0}}}function c(){const p=new Set,v=new Set(o());l=[];const m=(g,x,_)=>{x||=!!g.hidden?.[n()],v.has(g.id)&&(_=g.id===a()||_===Yf?Yf:Pm);const k=dr[g.op];if(k){p.add(g.id);const b=JSON.stringify([g.args,g.material]);let z=i.get(g.id);if(z&&z.key!==b&&k.update&&(k.update(z.object,g.args),z.key=b),!z||z.key!==b){z?.root.dispose();const O=new hs("bjs_"+g.id,e);if(O.metadata={sdfNode:g.id},z={key:b,root:O,object:k.create(e,g.args,O),world:null},i.set(g.id,z),g.material?.r!==void 0)for(const D of O.getChildMeshes())D.material=Kg(e,O.name,g.material)}u(g,z),z.root.setEnabled(!x);for(const O of z.root.getChildMeshes()){if(O instanceof o0){O.color=_||RR;continue}Object.assign(O,{renderOutline:!!_&&O.isVisible&&!r(),outlineColor:_||Pm,isPickable:!0}),_&&O.isVisible&&l.push(O)}}for(const b of g.children??[])m(b,x,_)};m(t.root,!1,null);for(const[g,x]of i)p.has(g)||(x.root.dispose(),i.delete(g))}const d=e.onBeforeRenderObservable.add(()=>{const p=e.activeCamera;if(!p)return;const v=2*Math.tan(p.fov/2)/e.getEngine().getRenderHeight();for(const m of i.values())for(const g of m.root.getChildTransformNodes(!0)){if(!g.metadata?.screen)continue;const x=m.root.getWorldMatrix().getRow(0).toVector3().length()||1;g.scaling.setAll(g.metadata.screen*v*pe.Distance(p.globalPosition,m.root.getAbsolutePosition())/x)}for(const m of l){m.renderOutline=!r();const g=m.skeleton?1:m.getWorldMatrix().getRow(0).toVector3().length()||1;m.outlineWidth=s()*v*pe.Distance(p.globalPosition,m.getBoundingInfo().boundingSphere.centerWorld)/g/2}});function h(p){if(!p)return p;const{width:v,height:m,ids:g}=p,x=e.getTransformMatrix(),_={x:0,y:0,width:v,height:m},k=new pe;for(const b of i.values()){if(!b.root.isEnabled())continue;const z=b.root.metadata.sdfNode;for(const O of b.root.getChildMeshes()){const D=O.getVerticesData("position"),S=O.getIndices();if(!D||!S||O instanceof o0)continue;const E=O.computeWorldMatrix(!0),C=[];for(let y=0;y<D.length;y+=3)pe.ProjectToRef(k.set(D[y],D[y+1],D[y+2]),E,x,_,k),C.push(k.x,k.y,k.z);for(let y=0;y<S.length;y+=3)OR(C,S[y],S[y+1],S[y+2],v,m,g,z)}}return p}const f=t.onNeedsRedrawObservable.add(c);return c(),{nodeAt:p=>{for(let v=p;v;v=v.parent)if(v.metadata?.sdfNode)return v.metadata.sdfNode;return 0},paint:h,sync:c,dispose(){t.onNeedsRedrawObservable.remove(f),e.onBeforeRenderObservable.remove(d);for(const p of i.values())p.root.dispose()}}}function OR(e,t,n,o,a,s,r,i){const[l,u,c,d,h,f,p,v,m]=[t,n,o].flatMap(z=>[e[3*z],e[3*z+1],e[3*z+2]]);if([c,f,m].some(z=>z<0||z>1))return;const g=(d-l)*(v-u)-(h-u)*(p-l);if(!g)return;const x=Math.max(0,Math.floor(Math.min(l,d,p))),_=Math.min(a-1,Math.ceil(Math.max(l,d,p))),k=Math.max(0,Math.floor(Math.min(u,h,v))),b=Math.min(s-1,Math.ceil(Math.max(u,h,v)));for(let z=k;z<=b;z++)for(let O=x;O<=_;O++){const D=O+.5,S=z+.5,E=((d-D)*(v-S)-(h-S)*(p-D))/g,C=((p-D)*(u-S)-(v-S)*(l-D))/g;E>=0&&C>=0&&E+C<=1&&(r[z*a+O]=i)}}const ER={class:"diagnostics"},qR={class:"row items-center no-wrap q-mb-xs"},PR={class:"name"},$R={class:"value"},IR={__name:"DiagnosticsOverlay",props:{diagnose:{type:Function,required:!0},testVariants:{type:Function,default:null}},emits:["close"],setup(e,{emit:t}){const n=e,o=t,a=ae({}),s=ae(!1),r=ae(n.diagnose()),i=setInterval(()=>r.value={...n.diagnose(),...a.value},1e3);async function l(){s.value=!0;try{a.value=Object.fromEntries((await n.testVariants()).map(([c,d])=>[`variant ${c}`,d])),r.value={...n.diagnose(),...a.value}}finally{s.value=!1}}It(()=>clearInterval(i));const u=()=>Y0(Object.entries(r.value).map(([c,d])=>`${c}: ${d}`).join(`
`));return(c,d)=>(G(),se("div",ER,[L("div",qR,[d[1]||(d[1]=L("span",{class:"title"},"Diagnostics",-1)),w(El),e.testVariants?(G(),Se(We,{key:0,dense:"",flat:"","no-caps":"",size:"sm",label:"Test shader variants",loading:s.value,onClick:l},null,8,["loading"])):Ne("",!0),w(We,{dense:"",flat:"","no-caps":"",size:"sm",label:"Copy",onClick:u}),w(We,{dense:"",flat:"",round:"",size:"sm",icon:"mdi-close",onClick:d[0]||(d[0]=h=>o("close"))})]),(G(!0),se(Xe,null,ht(r.value,(h,f)=>(G(),se("div",{key:f,class:"entry"},[L("span",PR,we(f),1),L("span",$R,we(h),1)]))),128))]))}},DR=$t(IR,[["__scopeId","data-v-3c739160"]]),BR=["HIGH_FLOAT","MEDIUM_FLOAT","HIGH_INT","MEDIUM_INT"];function NR(e){const t=e.getExtension("WEBGL_debug_renderer_info"),n=o=>BR.map(a=>{const s=e.getShaderPrecisionFormat(e[o],e[a]);return`${a.toLowerCase()} ${s.rangeMin}/${s.rangeMax}/${s.precision}`}).join(", ");return{renderer:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),vendor:t?e.getParameter(t.UNMASKED_VENDOR_WEBGL):e.getParameter(e.VENDOR),version:e.getParameter(e.VERSION),glsl:e.getParameter(e.SHADING_LANGUAGE_VERSION),"max texture":e.getParameter(e.MAX_TEXTURE_SIZE),"fragment precision (min/max/bits)":n("FRAGMENT_SHADER"),"vertex precision (min/max/bits)":n("VERTEX_SHADER"),extensions:e.getSupportedExtensions().join(" ")}}function FR(e){const t=e._adapterInfo??{},n=e._device?.limits??{};return{renderer:[t.vendor,t.architecture,t.device,t.description].filter(Boolean).join(" "),"max texture":n.maxTextureDimension2D,"max storage buffer":n.maxStorageBufferBindingSize,features:[...e._device?.features??[]].join(" ")}}function VR({engine:e,raymarcher:t,paths:n}){const o=e.getCaps()??{},a=t?.stats();return{device:e.isWebGPU?"WebGPU":`WebGL ${e.webGLVersion}`,...e.isWebGPU?FR(e):NR(e._gl),"float render targets":o.textureFloatRender,"half float render targets":o.textureHalfFloatRender,"march target":e.isWebGPU?"rgba32float":"RGBA32UI (float bits)","meshes hide the SDF":t?.occluding?.()??"n/a","canvas (CSS px)":`${e.getRenderingCanvas().clientWidth} x ${e.getRenderingCanvas().clientHeight}, device pixel ratio ${devicePixelRatio}`,"render size":`${e.getRenderWidth()} x ${e.getRenderHeight()}, hardware scaling ${e.getHardwareScalingLevel()}`,"march size":a?`${a.size.width} x ${a.size.height}`:"n/a",shader:a?.shader??"n/a","own shader check":a?.check??"n/a","shader error":a?.error??"none","program texels":a?.texels??"n/a",cells:a?.cells??"n/a",...Object.fromEntries(Object.entries(n).map(([s,r])=>[s,String(r)])),"user agent":navigator.userAgent}}const LR=30,GR=3;function UR(e){const t=e.isWebGPU?null:e._gl;let n=null,o=null,a=0,s=0;const r=[],i=[],l=c=>[...c].sort((d,h)=>d-h)[c.length>>1]??null;function u(c){i.push(performance.now()-n.at),i.length>5&&i.shift(),n=null,c!==null&&(r.push(performance.now()-c),r.length>LR&&r.shift())}return{input(c){o??=c},submitted(){if(n)return;const c=o;if(o=null,t){const d=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),n={sync:d,inputAt:c,at:performance.now()}}else{const d={inputAt:c,at:performance.now()};n=d,e._device.queue.onSubmittedWorkDone().then(()=>n===d&&u(c))}},busy(){return n?!(!!n.sync&&t.getSyncParameter(n.sync,t.SYNC_STATUS)===t.SIGNALED)&&s<GR?(s++,a++,!0):(s=0,n.sync&&t.deleteSync(n.sync),u(n.inputAt),!1):!1},waited:()=>a,latency:()=>l(r),gpuTime:()=>l(i)}}const $m=8,jR=500,WR=300,Im={ms:300,px:30},Qf=.008,Dm=.9,HR=1e-4,KR=Math.PI/12,XR=3*Math.PI/180,YR=.25,QR=.03,Zf=.25,Jf=.02,gl=(e,t,n)=>{const o=Math.round(e/t)*t;return Math.abs(e-o)<n?o:e};function ZR({canvas:e,scene:t,camera:n,pick:o,state:a,holder:s,redraw:r,frame:i,tool:l=()=>"move",onHandle:u=()=>!1}){e.style.touchAction="none";const c=new Map;let d=null,h=null,f=null;const p=T=>{const V=e.getBoundingClientRect();return{x:T.clientX-V.left,y:T.clientY-V.top}},v=()=>{const T=[...c.values()];return{x:T.reduce((V,q)=>V+q.x,0)/T.length,y:T.reduce((V,q)=>V+q.y,0)/T.length}},m=()=>{const[T,V]=[...c.values()];return{length:Math.hypot(V.x-T.x,V.y-T.y),angle:Math.atan2(V.y-T.y,V.x-T.x)}},g=()=>2*n.radius*Math.tan(n.fov/2)/e.clientHeight;function x(T,V){const q=n.getDirection(pe.Right()),N=n.getDirection(pe.Up());n.target.addInPlace(q.scale(-T*g())).addInPlace(N.scale(V*g()))}function _(T,V){n.alpha-=T*Qf,n.beta=Math.min(Math.PI-.01,Math.max(.01,n.beta-V*Qf))}function k(T,V,q){const N=n.getDirection(pe.Right()).scale((V-e.clientWidth/2)*g());N.addInPlace(n.getDirection(pe.Up()).scale(-(q-e.clientHeight/2)*g())),n.target.addInPlace(N.scale(1-1/T)),n.radius=Math.max(n.lowerRadiusLimit??.01,n.radius/T)}function b(){const T=s.handle();if(!T)return null;s.hold();const V=new pe,q=new pn,N=new pe;T.getWorldMatrix().decompose(V,q,N);const H=pe.Project(N,yn.Identity(),t.getTransformMatrix(),n.viewport.toGlobal(e.clientWidth,e.clientHeight));return{mesh:T,scale:V,rotation:q,position:N,screen:H}}function z(T,{dx:V=0,dy:q=0,angle:N=0,factor:H=1}){const{mesh:J}=T,re=T.position.subtract(n.position).length()/n.radius,Z=n.getDirection(pe.Right()).scale(V*g()*re).add(n.getDirection(pe.Up()).scale(-q*g()*re)),ue=T.position.add(Z);(V||q)&&ue.set(gl(ue.x,Zf,Jf),gl(ue.y,Zf,Jf),gl(ue.z,Zf,Jf));const ie=pn.RotationAxis(n.getDirection(pe.Forward()),-gl(N,KR,XR));J.rotationQuaternion??=pn.FromEulerVector(J.rotation),J.rotationQuaternion.copyFrom(ie.multiply(T.rotation)),J.scaling.copyFrom(T.scale.scale(gl(H,YR,QR))),J.position.copyFrom(ue),r()}function O(T){if(T.pointerType!=="touch"||T.target!==e||!c.size&&u(p(T).x,p(T).y))return;T.preventDefault(),T.stopPropagation();try{e.setPointerCapture?.(T.pointerId)}catch{}f=null;const V=p(T);if(c.set(T.pointerId,{...V,start:V,time:T.timeStamp}),c.size===1){const q=o(V.x,V.y),N={kind:"pending",hit:q,hitId:void 0,moved:!1,last:V,velocity:[0,0],pressing:setTimeout(()=>D(V,q),jR)};q.then(H=>N.hitId=H??0),d=N}else if(c.size===2){clearTimeout(d?.pressing);const q=d?.hit??Promise.resolve(0),N={kind:"two",start:m(),centre:v(),last:{...m(),...v()},velocity:[0,0],time:T.timeStamp,travel:0,hit:q};d=N,q.then(H=>{if(d!==N)return;const J=!!H&&a.selection.includes(H);N.kind=J?"transform":"camera",N.held=J?b():null,Object.assign(N,{start:m(),centre:v(),last:{...m(),...v()}})})}}async function D(T,V){if(!d||d.moved)return;const q=await V;d={kind:"done"},nh(a,q),navigator.vibrate?.(10)}const S=(T,V)=>e.dispatchEvent(new CustomEvent("node-menu",{bubbles:!0,detail:{id:T,x:V.x,y:V.y}}));function E(T){if(T.pointerType!=="touch"||!c.has(T.pointerId))return;T.preventDefault(),T.stopPropagation();const V=c.get(T.pointerId);Object.assign(V,p(T)),d&&(c.size===1?C(V):c.size===2&&y())}function C(T){if(d.kind==="pending"){if(Math.hypot(T.x-T.start.x,T.y-T.start.y)<$m||d.hitId===void 0)return;clearTimeout(d.pressing),d.moved=!0,d.hitId&&a.selection.includes(d.hitId)?d={kind:"selection",held:b(),start:T.start,last:T}:d.kind="orbit"}const V=T.x-d.last.x,q=T.y-d.last.y;if(d.kind==="orbit")_(V,q),d.velocity=[V,q];else if(d.kind==="selection"&&d.held){const{held:N,start:H}=d,J={x:H.x-N.screen.x,y:H.y-N.screen.y},re={x:T.x-N.screen.x,y:T.y-N.screen.y},Z=l();Z==="rotate"?z(N,{angle:Math.atan2(re.y,re.x)-Math.atan2(J.y,J.x)}):Z==="scale"?z(N,{factor:Math.hypot(re.x,re.y)/Math.max(1,Math.hypot(J.x,J.y))}):z(N,{dx:T.x-H.x,dy:T.y-H.y})}d.last={x:T.x,y:T.y}}function y(){const T={...m(),...v()};if(d.travel=Math.max(d.travel??0,Math.hypot(T.x-d.centre.x,T.y-d.centre.y),Math.abs(T.length-d.start.length)),d.kind==="transform"&&d.held)z(d.held,{dx:T.x-d.centre.x,dy:T.y-d.centre.y,angle:T.angle-d.start.angle,factor:T.length/Math.max(1,d.start.length)});else if(d.kind==="camera"){const V=T.x-d.last.x,q=T.y-d.last.y;x(V,q),k(T.length/Math.max(1,d.last.length),T.x,T.y),d.velocity=[V,q]}d.last=T}async function A(T){if(T.pointerType!=="touch"||!c.has(T.pointerId))return;T.preventDefault(),T.stopPropagation();const V=c.get(T.pointerId);if(c.delete(T.pointerId),!d)return;if(clearTimeout(d.pressing),c.size===1&&d.hit&&d.travel<$m&&T.timeStamp-d.time<WR){d.held&&s.release(),d.held=null;const J=d.centre;d.hit.then(re=>S(re??0,J)),d={kind:"done"};return}if(c.size===1){const[J]=c.values();J.start={x:J.x,y:J.y},d={kind:d.kind==="camera"?"orbit":"done",last:{...J},velocity:[0,0]};return}if(c.size)return;const q=d;if(d=null,q.held&&s.release(),(q.kind==="orbit"||q.kind==="camera")&&(f={kind:q.kind,velocity:q.velocity}),q.kind!=="pending"||T.type==="pointercancel")return;const N=await q.hit,H=h&&T.timeStamp-h.time<Im.ms&&Math.hypot(V.x-h.x,V.y-h.y)<Im.px;vi(a,N??0),H?(i(N??0),h=null):h={time:T.timeStamp,x:V.x,y:V.y}}const M=t.onBeforeRenderObservable.add(()=>{if(!f)return;const[T,V]=f.velocity;f.kind==="orbit"?_(T,V):x(T,V),f.velocity=[T*Dm,V*Dm],Math.hypot(T,V)*Qf<HR&&(f=null)}),F=e.parentElement,$={pointerdown:O,pointermove:E,pointerup:A,pointercancel:A},W={capture:!0,passive:!1};for(const[T,V]of Object.entries($))F.addEventListener(T,V,W);const B=T=>T.target===e&&T.preventDefault();return F.addEventListener("touchstart",B,W),{dispose(){for(const[T,V]of Object.entries($))F.removeEventListener(T,V,W);F.removeEventListener("touchstart",B,W),t.onBeforeRenderObservable.remove(M)}}}const JR=1.8;function eA({scene:e,holder:t,tool:n,redraw:o}){const a=new J2(e);a.usePointerToAttachGizmos=!1;const s={move:"positionGizmo",rotate:"rotationGizmo",scale:"scaleGizmo"};function r(){a.positionGizmoEnabled=n()==="move",a.rotationGizmoEnabled=n()==="rotate",a.scaleGizmoEnabled=n()==="scale";const i=a.gizmos[s[n()]];i&&!i.__wired&&(i.__wired=!0,i.scaleRatio=JR,i.onDragObservable.add(o),i.onDragStartObservable.add(()=>t.hold()),i.onDragEndObservable.add(()=>t.release())),a.attachToMesh(t.handle())}return{update:r,hit(i,l){return!!a.utilityLayer.utilityLayerScene.pick(i,l,c=>c.isPickable&&c.isEnabled()).hit},dispose:()=>a.dispose()}}const tA=`varying vec2 vUV;
uniform sampler2D frame;
void main(void) {
  gl_FragColor = texture2D(frame, vUV);
}`;function nA(e,t){const n=e.getEngine();let o=null;const a=()=>{const u=n.getRenderWidth(),c=n.getRenderHeight();o?.getSize().width===u&&o.getSize().height===c||(o?.dispose(),o=new V2("present",{width:u,height:c},e,{generateMipMaps:!1,samplingMode:lo.TEXTURE_NEAREST_SAMPLINGMODE}),t.outputRenderTarget=o)};a();const s=new q0(n),r=new P0({engine:n,name:"present",fragmentShader:tA,samplerNames:["frame"]});r.onApplyObservable.add(()=>r.effect.setTexture("frame",o));const i=e.onBeforeRenderObservable.add(a),l=e.onAfterRenderObservable.add(()=>{r.effect.isReady()&&(n.restoreDefaultFramebuffer(),s.render(r))});return{dispose(){e.onBeforeRenderObservable.remove(i),e.onAfterRenderObservable.remove(l),t.outputRenderTarget=null,o?.dispose(),r.dispose(),s.dispose()}}}const Bm=64;function oA(e,{wait:t=500}={}){return new Promise(n=>{const o=e.getRenderingCanvas(),a=i=>{clearTimeout(s),e.onEndFrameObservable.remove(r),n(i)},s=setTimeout(()=>a(null),t),r=e.onEndFrameObservable.add(()=>{if(!o?.width)return a(null);const i=document.createElement("canvas");i.width=Bm,i.height=Math.max(1,Math.round(Bm*o.height/o.width)),i.getContext("2d").drawImage(o,0,0,i.width,i.height),a(i.toDataURL("image/webp",.5))})})}const Nm="sdf-editor/nodes",Fm=e=>e.target?.closest?.("input, textarea, [contenteditable]")||getSelection()?.toString();function aA(e,t){return nt[t?.op]?.kind==="combine"?[t,t.children.length]:t?.parent?[t.parent,t.parent.children.findIndex(n=>n.id===t.id)+1]:[e.root,e.root.children.length]}function sA(e,t){const n=a=>{const s=Fm(a)?[]:z0(e,t());s.length&&(a.clipboardData.setData("text/plain",JSON.stringify({kind:Nm,nodes:s.map(r=>r.serialize(!0))})),a.preventDefault())},o=a=>{if(Fm(a))return;let s=null;try{s=JSON.parse(a.clipboardData.getData("text/plain"))}catch{return}if(s?.kind!==Nm||!Array.isArray(s.nodes)||!s.nodes.length)return;a.preventDefault();const r=t();let[i,l]=aA(r,r.findNodeById(e.selected_shape_id));const u=s.nodes.map(c=>{const d=i.addChild(c);return r.moveNode(d.id,i.id,l++),d});e.selection=u.map(c=>c.id),e.selected_shape_id=u.at(-1).id};return document.addEventListener("copy",n),document.addEventListener("paste",o),()=>{document.removeEventListener("copy",n),document.removeEventListener("paste",o)}}const rA=e=>Math.min(1,Math.max(0,e));function iA(e){const t=Math.min(1,4*e);return[4*e-2,2-Math.abs(4*e-2),2-4*e].map(n=>rA(n)*t)}const lA=(e,t)=>Math.pow(1+t,e)-1,cA={class:"legend"},uA={class:"title"},dA={class:"ticks"},fA={__name:"DebugLegend",props:{view:{type:String,required:!0},scale:{type:Number,required:!0}},setup(e){const t=[0,.25,.5,.75,1],n={steps:"March steps",nodes:"Nodes evaluated"},o=I(()=>{const s=Array.from({length:17},(i,l)=>l/16),r=i=>`rgb(${iA(i).map(l=>Math.round(255*l)).join(",")}) ${100*i}%`;return`linear-gradient(to right, ${s.map(r).join(", ")})`}),a=s=>s>=1e6?`${(s/1e6).toFixed(1)}M`:s>=1e3?`${(s/1e3).toFixed(1)}k`:Math.round(s);return(s,r)=>(G(),se("div",cA,[L("div",uA,we(n[e.view])+" a pixel",1),L("div",{class:"bar",style:on({background:o.value})},null,4),L("div",dA,[(G(),se(Xe,null,ht(t,i=>L("span",{key:i},we(a(Q(lA)(i,e.scale))),1)),64))]),r[0]||(r[0]=L("div",{class:"note"},"log scale",-1))]))}},hA=$t(fA,[["__scopeId","data-v-1202ecdd"]]),pA={key:3,class:"view-notice"},mA={key:4,class:"transform-header","data-transform-header":""},vA=90,gA={__name:"EditorPage",setup(e){const t=ae(null),n=ae(null),o=go(null),a=go(null),s=ae(null),r=ae(null),i=["webgpu","webgl","cpu"],l=new URLSearchParams(location.search).get("engine"),u=Ks({device:i.includes(l)?l:navigator.gpu?"webgpu":"webgl",display:{mode:sr.raymarched,raymarch:{epsilon:.005,adaptive_epsilon:!0,max_steps:70,max_dist:300,relax:1,ao_samples:16},resolution_multiplier:3,target_fps:gt.prefs.get("target-fps")??60,low_latency:gt.prefs.get("low-latency")??!0,outline:4,shading:gt.prefs.get("shading")??"solid",wireframe:{contour:.25,crease:30,xray:!0,outlines:!0,sdf:!0,meshes:!0},overlays:!0,show_world_grid:!0,rendered_grid:!1,rendered_selection:!0,overlay:{metric:"none",target:null,opacity:.8,below:[1,.55,0],above:[0,.8,.75],auto:!0,lo:-.05,hi:.05,band:.0025,scale:[-.15,.15]},disable_animations:!1,render_only_on_change:!1,stats:!1,debug:"none",optimise:{prune:Ys.prune,own:Ys.own,dynamic:!0,temporal:!0,edges:!0,warm:!0,ao:!0,volume:!0,pbr:!0,refine:!0,...gt.prefs.get("optimise")}},extract:{enabled:!1,points:128,fitPoints:!1,most:1024,tileCells:0,radial:!0,placement:"surface",gradient:"analytic",simplify:{iterations:0,tolerance:.25}}}),c=go(null);Ce(()=>u.display.target_fps,ie=>gt.prefs.set("target-fps",ie)),Ce(()=>u.display.low_latency,ie=>gt.prefs.set("low-latency",ie)),Ce(()=>u.display.shading,ie=>gt.prefs.set("shading",ie)),Ce(()=>({...u.display.optimise}),ie=>gt.prefs.set("optimise",ie));const d=ae(new URLSearchParams(location.search).has("diag"));let h=null,f=0,p=0;const v=Ks({tool:"move",frame:()=>{},undo:()=>{},redo:()=>{},sheet:null}),m=()=>window.__editor?.raymarcher?.testVariants()??Promise.resolve([]),g=()=>({...VR({engine:o.value,raymarcher:window.__editor?.raymarcher,paths:Ys}),"input to frame done (ms, median)":h?.latency()?.toFixed(1)??"no input yet","textures made":f,"canvas resizes":p,"frames waiting on the GPU":h?.waited()??0}),x=go(null),_=ae(0),k=Ks({selected_shape_id:0,selected_shape_id_buffer:0,selection:[],local_view:0,pie:0,add:0,trigger_redraw:1});Ce(Zr(k,"selected_shape_id"),ie=>Kb(k,ie)),Ce(Zr(k,"selected_shape_id"),()=>{document.activeElement?.closest("[data-outliner]")||t.value?.focus()});let b=0,z=0;function O(){const ie=t.value?.getBoundingClientRect(),te=v.sheet?.getBoundingClientRect().top;b=te!==void 0&&ie?.height?Math.min(.8,Math.max(0,(ie.bottom-te)/ie.height)):0}Ce(()=>v.sheet,O);function D(ie){z!==b&&(k.trigger_redraw=Math.max(k.trigger_redraw,1),z+=(b-z)*(1-Math.exp(-ie/vA)),Math.abs(b-z)<1e-4&&(z=b))}function S(ie){const te=ie.getProjectionMatrix.bind(ie);ie.getProjectionMatrix=de=>{const ke=te(de),Ie=ke.m,[$e,De]=ie.mode===Uo.PERSPECTIVE_CAMERA?[2,z*Ie[11]]:[3,z];return Ie[$e*4+1]!==De&&ke.setRowFromFloats($e,Ie[$e*4],De,Ie[$e*4+2],Ie[$e*4+3]),ke}}const E=new WeakSet;function C(){O();const ie=o.value,te=ie?.getRenderingCanvas();if(!te||!E.has(ie))return;const de=1/ie.getHardwareScalingLevel();Math.round(te.clientWidth*de)===te.width&&Math.round(te.clientHeight*de)===te.height||(p++,ie.resize())}const y=ae(""),A=ie=>{y.value=ie,setTimeout(()=>y.value===ie&&(y.value=""),5e3)};function M(ie){const te=()=>{ie.isDisposed||ie!==o.value||(A("The graphics device was lost: starting the view again"),N())};ie.isWebGPU?ie._device.lost.then(de=>de.reason!=="destroyed"&&te()):ie.getRenderingCanvas().addEventListener("webglcontextlost",te,{once:!0})}async function F(ie,te){ie?.dispose(),te?.dispose()}async function $(){if(q&&(T={alpha:q.alpha,beta:q.beta,radius:q.radius,target:q.target.clone()}),await F(a.value,o.value),_.value++,await Kt(),u.device!=="webgpu"||!navigator.gpu)o.value=new G2(t.value,!0,{alpha:!1,premultipliedAlpha:!1,desynchronized:u.display.low_latency,doNotHandleContextLost:!0});else if(o.value=new U2(t.value,{antialias:!0,setMaximumLimits:!0,enableAllFeatures:!0,premultipliedAlpha:!1,doNotHandleContextLost:!0}),await(ue=o.value.initAsync()),Z)return;E.add(o.value),M(o.value),a.value=new ur(o.value)}function W(ie,te){const de=new $0("camera1",On.ToRadians(-55),On.ToRadians(65),2,pe.Zero(),ie);return S(de),de.attachControl(te,!0),de.useNaturalPinchZoom=!0,de.lowerRadiusLimit=.1,de.onViewMatrixChangedObservable.add(()=>{k.trigger_redraw=3}),de.onProjectionMatrixChangedObservable.add(()=>{k.trigger_redraw=3}),de}let B=Promise.resolve(),T=null,V=null,q=null;function N(){B=B.then(H,H)}async function H(){const ie=qr.value&&structuredClone(qr.value.doc);if(!ie||(await $(),Z))return;const te=h2();a.value.onDisposeObservable.add(()=>te.stop()),te.run(()=>J(ie))}function J(ie){const te=a.value;o.value.setHardwareScalingLevel(1/Yg()),a.value.clearColor=new j2(57/255,57/255,57/255,0),t.value.style.background=a.value.clearColor.toHexString().slice(0,7);let de=W(a.value,t.value);QC(a.value,{global_settings:u});const ke=new JC(ie);function Ie(Me){Me.children=Tl(Me.children);for(const Ze of Me.children)Ie(Ze)}Ie(ke.root);const $e=Ks(ke);s.value=$e;const De=e5($e),Oe=()=>$e.snapshot();let K=JSON.stringify(Oe()),le=null;const me=()=>{clearTimeout(le),le=null;const Me=Oe(),Ze=JSON.stringify(Me);Ze!==K&&(K=Ze,gt.change(Me))},_e=()=>{De.edited(),clearTimeout(le),le=setTimeout(me,300)},He=Ce(()=>JSON.stringify($e.snapshot()),_e);te.onDisposeObservable.add(He),ke.onNeedsRedrawObservable.add(_e);const Pe=sA(k,()=>$e);te.onDisposeObservable.add(Pe);const xe=W2({snapshot:Oe,addModel:(Me,Ze)=>{const tt=be.addNode(be.root.id,"bjsGltf");Object.assign(tt.args,{url:Me}),tt.name=Ze,vi(k,tt.id)},flush:me,thumbnail:()=>oA(te.getEngine())});te.onDisposeObservable.add(()=>{clearTimeout(le),xe()});const ye=Me=>{const Ze=Me.target.closest?.("input, textarea, [contenteditable]");if(Me.key==="Home"&&!Ze)return yt(0);if(Me.key==="/"&&!Ze&&!Me.ctrlKey)return Nt();if(!(Me.ctrlKey||Me.metaKey))return;const tt=Me.key.toLowerCase();if(tt==="s"){Me.preventDefault(),Me.shiftKey?Vt.saveAs=!0:D0().catch(()=>{});return}const zt=tt==="y"||tt==="z"&&Me.shiftKey;tt!=="z"&&!zt||Ze&&!Me.target.closest(".property-field")||(Ze&&Me.target.blur(),Me.preventDefault(),zt?De.redo():De.undo())};window.addEventListener("keydown",ye),te.onDisposeObservable.add(()=>{window.removeEventListener("keydown",ye),De.dispose()});const{adapter:Re,sdf:be}=mC(ke,a.value);r.value=Lo(Re),be.registerAdapter(Re);const Ae=KC(a.value,de,new pe(0,1,0),be,u,k),Le=Xb(a.value,k,be),ot=gR({canvas:o.value.getRenderingCanvas(),state:k,picture:async()=>dt.paint(await Ae.idPicture())});a.value.onDisposeObservable.add(ot.stop);const ut=()=>u.display.shading==="wireframe"&&u.display.wireframe.meshes!==!1,dt=AR({scene:a.value,sdf:be,hiddenIn:()=>u.display.shading==="rendered"?"render":"viewport",selected:()=>k.selection,active:()=>k.selected_shape_id,outline:()=>u.display.outline,wires:()=>ut()});a.value.onDisposeObservable.add(dt.dispose);let ft=!1;const ve=a.value.onBeforeRenderObservable.add(()=>{const Me=ut();if(!(!Me&&!ft)){for(const Ze of a.value.meshes){const tt=Ze.material;tt&&!(Ze instanceof o0)&&!tt.metadata?.ownWireframe&&(tt.wireframe=Me)}ft=Me}});a.value.onDisposeObservable.add(()=>a.value.onBeforeRenderObservable.remove(ve));const Be=Ce(()=>[k.selection,k.selected_shape_id,u.display.shading],dt.sync);a.value.onDisposeObservable.add(Be);const je=async(Me,Ze)=>{const tt=await Ae.hitAt(Me,Ze),zt=a.value.pick(Me,Ze,Rn=>Rn.isEnabled()&&!!dt.nodeAt(Rn));if(!zt?.hit)return tt?.id;const Cn=pe.Dot(zt.pickedPoint.subtract(de.globalPosition),de.getDirection(pe.Forward()));return tt?.id&&tt.depth<Cn?tt.id:dt.nodeAt(zt.pickedMesh)};yC(a.value,de,u,k,be,je,Le,ot);let Je=null;const pt=()=>Je?.setTree(vu(be,null,u.display.shading==="rendered"?"render":"viewport"));Ce(Zr(u.extract,"enabled"),Me=>{Me&&!Je&&(Je=B5({scene:te,options:()=>u.extract,timed:()=>u.display.stats,shading:()=>({wireframe:Xg(u.display)==="wireframe",xray:u.display.wireframe.xray!==!1})})),Je?.setEnabled(Me),Me&&pt()},{immediate:!0}),te.onDisposeObservable.add(()=>Je?.dispose()),ke.onNeedsRedrawObservable.add(()=>{k.trigger_redraw=1,u.extract.enabled&&pt()}),de.beta=1.3,de.alpha=On.ToRadians(135),de.radius=11,Ce(()=>JSON.stringify(u.extract),()=>u.extract.enabled&&pt()),u.device==="cpu"&&(u.display.mode=sr.poly),te.onAfterRenderObservable.add(()=>{const Me=u.display.debug==="none"?null:Ae.debugView(),Ze=Me?.view==="none"?null:Me;(Ze?.view!==x.value?.view||Ze?.scale!==x.value?.scale)&&(x.value=Ze)}),te.onDisposeObservable.add(()=>x.value=null),Ce(()=>u.display.stats,Me=>{c.value?.dispose(),c.value=Me?Lo(F5({scene:te,raymarcher:Ae,surface:()=>Je,settings:()=>({marching:u.display.mode!==sr.poly,meshing:u.extract.enabled})})):null},{immediate:!0}),te.onDisposeObservable.add(()=>{c.value?.dispose(),c.value=null});let Ot=null;const Nt=()=>{if(k.local_view||!k.selected_shape_id){k.local_view=0,Ot&&(de.setTarget(Ot.target),Object.assign(de,{alpha:Ot.alpha,beta:Ot.beta,radius:Ot.radius})),Ot=null;return}Ot={alpha:de.alpha,beta:de.beta,radius:de.radius,target:de.target.clone()},k.local_view=k.selected_shape_id,Xp(de,vu(be,k.local_view),t.value.clientWidth/t.value.clientHeight,b)},yt=Me=>{const Ze=Me&&te.getMeshByName("node_"+Me);if(!Ze)return Xp(de,be.root,t.value.clientWidth/t.value.clientHeight,b);const tt=Ze.getBoundingInfo().boundingSphere;de.setTarget(tt.centerWorld.clone()),de.radius=tt.radiusWorld*3},X=ZR({canvas:t.value,scene:te,camera:de,pick:(Me,Ze)=>Ae.pickAt(Me,Ze),state:k,holder:Le,redraw:()=>be.onNeedsRedrawObservable.notifyObservers(!0),frame:yt,tool:()=>v.tool,onHandle:(Me,Ze)=>U.hit(Me,Ze)}),U=eA({scene:te,holder:Le,tool:()=>v.tool,redraw:()=>be.onNeedsRedrawObservable.notifyObservers(!0)});matchMedia("(pointer: coarse)").matches&&Ce(()=>[k.selected_shape_id,k.selection,v.tool],U.update,{immediate:!0});const ne=Me=>{de.setTarget(pe.FromArray(Me.target)),Object.assign(de,{alpha:Me.alpha,beta:Me.beta,radius:Me.radius})};Object.assign(v,{frame:yt,defaultView:{has:()=>!!be.root.view,set(){be.root.view={alpha:de.alpha,beta:de.beta,radius:de.radius,target:de.target.asArray()},be.root.onChange()},go:()=>be.root.view&&ne(be.root.view),clear(){be.root.view=null,be.root.onChange()}},undo:()=>De.undo(),redo:()=>De.redo()}),qr.value.opened&&qr.value!==V?be.root.view?ne(be.root.view):yt(0):T&&(de.setTarget(T.target),Object.assign(de,{alpha:T.alpha,beta:T.beta,radius:T.radius})),V=qr.value,q=de,te.onDisposeObservable.add(()=>{X.dispose(),U.dispose()});const Fe=o.value,vt=Fe._createHardwareTexture.bind(Fe);if(Fe._createHardwareTexture=(...Me)=>(f++,vt(...Me)),h=UR(Fe),Fe.isWebGPU&&Fe.getCaps().timerQuery&&(Fe.enableGPUTimingMeasurements=!0),Ae.adaptive.measureBy(()=>Ae.gpuTime()??h.gpuTime()),!Fe.isWebGPU&&u.display.low_latency){const Me=nA(te,de);te.onDisposeObservable.add(()=>Me.dispose())}const Gt=Me=>h.input(Me.timeStamp);for(const Me of["pointermove","pointerdown","wheel"])window.addEventListener(Me,Gt,!0);te.onDisposeObservable.add(()=>{for(const Me of["pointermove","pointerdown","wheel"])window.removeEventListener(Me,Gt,!0)}),window.__editor={scene:a.value,camera:de,global_settings:u,raymarcher:Ae,surface:()=>Je,sdf:()=>s.value,frame:yt,pacing:h,state:k};const st=h;Fe.runRenderLoop(()=>{st.busy()||(D(Fe.getDeltaTime()),de.update(),(!u.display.render_only_on_change||k.trigger_redraw>=0)&&(te.render(!1,!0),st.submitted()),k.trigger_redraw--)})}const re=new ResizeObserver(()=>C());no(()=>{window.addEventListener("resize",C),Ce(t,ie=>{re.disconnect(),ie&&re.observe(ie)},{immediate:!0}),requestAnimationFrame(()=>requestAnimationFrame(()=>L2().catch(ie=>H2(`Storage did not start: ${ie.message}`,ie)))),Ce(qr,N),Ce(()=>[u.device,u.display.low_latency],N)});let Z=!1,ue=null;return It(()=>{Z=!0,window.removeEventListener("resize",C),re.disconnect(),o.value?.stopRenderLoop();const[ie,te]=[a.value,o.value];Promise.resolve(ue).then(()=>F(ie,te),()=>{}),a.value=null,o.value=null}),cs("global_settings",I(()=>u)),cs("sdf_scene",I(()=>s.value)),cs("engine",I(()=>o.value)),cs("adapter",I(()=>r.value)),cs("state",I(()=>k)),cs("viewport",v),(ie,te)=>(G(),Se(K2,{class:"relative"},{default:P(()=>[w(L1,{class:"fill"},{default:P(()=>[w(lC,{ref_key:"vue_overlay",ref:n,id:"vue_overlay"},{default:P(()=>[(G(),se("canvas",{id:"canvas",ref_key:"canvas",ref:t,key:_.value,class:"fit viewport-canvas"})),c.value?(G(),Se(H5,{key:0,stats:c.value},null,8,["stats"])):Ne("",!0),d.value&&o.value?(G(),Se(DR,{key:1,diagnose:g,"test-variants":m,onClose:te[0]||(te[0]=de=>d.value=!1)})):Ne("",!0),x.value?(G(),Se(hA,at(lr({key:2},x.value)),null,16)):Ne("",!0),w(eR,{request:k.pie??0},null,8,["request"]),w(mR,{request:k.add??0,grouping:k.group??0,modifying:k.modify??0},null,8,["request","grouping","modifying"]),w(zR),w(CR,{request:k.selectGrouped??0},null,8,["request"]),y.value?(G(),se("div",pA,we(y.value),1)):Ne("",!0),k.transform_header?(G(),se("div",mA,we(k.transform_header),1)):Ne("",!0)]),_:1},512)]),_:1})]),_:1}))}},yA=$t(gA,[["__scopeId","data-v-9c124d12"]]),SA=Object.freeze(Object.defineProperty({__proto__:null,default:yA},Symbol.toStringTag,{value:"Module"}));export{ei as A,Pa as B,ey as E,J2 as G,wl as P,Y2 as R,ty as S,Q2 as a,Z2 as b,X2 as c,SA as d};
