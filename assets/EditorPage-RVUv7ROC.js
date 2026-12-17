const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/babylon.inspector.bundle.max-Da_HShO-.js","assets/scenes-PjQQMLWi.js","assets/index-BJYfJ3jv.js","assets/index-B2X2sX4z.css","assets/errors-Dm0NrtYi.js","assets/flowGraphCodeExecutionBlock-BPP_8HD5.js","assets/iesTextureLoader-ZN2ju-yt.js","assets/ddsTextureLoader-CPG8HiOV.js","assets/envTextureLoader-B6zUVurV.js","assets/ktxTextureLoader-D9K5B0jd.js","assets/tgaTextureLoader-C9BTcpnr.js","assets/hdrTextureLoader-BSVK5kTc.js","assets/basisTextureLoader-DhLP1ecZ.js","assets/exrTextureLoader-DDN5LxuT.js","assets/mesh.vertexData.functions-BXkNVxNr.js","assets/flowGraphGLTFDataProvider-DarMA-eM.js"])))=>i.map(i=>d[i]);
import{u as Kn,d as Yn,g as H1,s as Qp,e as Zp,f as Ef,h as X1,i as K1,j as Y1,b as kt,Q as $e,k as $u,l as Q1,m as ih,a as Iu,c as Z1}from"./QItem-C2CwcFnP.js";import{c as Ot,g as wt,i as Rt,e as ya,l as J1,f as eg,a as D,h as ae,b as Ft,P as tg,s as se,u as xa,v as vo,x as yn,y as td,z as Te,A as Fn,B as At,C as ka,D as Zo,E as ng,F as vc,G as Jp,H as nd,T as ml,I as og,J as ag,K as si,L as r0,M as pn,N as er,O as em,R as Jr,S as $n,U as tm,V as je,W as sg,Q as Hn,X as ri,Y as nm,Z as od,p as Wa,$ as rg,a0 as ig,a1 as om,a2 as am,a3 as lg,a4 as ul,a5 as i0,a6 as Nr,a7 as sm,a8 as rm,a9 as cg,aa as dg,ab as l0,ac as ug,ad as fg,ae as Ne,af as im,ag as lm,ah as Ha,ai as hg,aj as pg,ak as lh,al as mg,_ as zt,k as xe,o as F,w as E,m as Ie,n as S,am as B,t as ye,an as te,ao as Ve,ap as ot,aq as H,ar as to,as as Gs,q as Z,at as gn,au as sn,av as xt,aw as ei,ax as Ls,ay as Bo,az as vg,aA as gc,aB as tr,aC as ea,r as jt,aD as vt,aE as bt,aF as gg,aG as yg,aH as cm,aI as bg,aJ as Gr,aK as xg,aL as _g,aM as ch,aN as Co,aO as wg,aP as Vr,aQ as vl,aR as Sg}from"./index-BJYfJ3jv.js";import{V as ce,Q as Qt,O as ln,T as Ya,C as Ro,a as nt,S as nr,P as il,M as en,G as Ma,b as qf,c as ft,U as wa,d as $o,e as Rc,f as dm,L as gl,g as Du,h as kg,A as Fl,i as dh,j as zg,B as Tg,k as Mo,l as fn,m as yl,o as Je,p as Pr,q as Mg,E as c0,r as d0,t as Cg,u as Pf,v as bl,w as jn,x as u0,y as lt,z as Rg,D as _e,n as Ur,F as Pt,H as f0,I as h0,J as Ag,s as um,K as Og,N as Eg,R as qg,W as Pg,X as $g,Y as Ig,Z as uh,_ as ad,$ as Ac,a0 as Nl,a1 as Bu,a2 as fm,a3 as fh,a4 as hm,a5 as pm,a6 as mm,a7 as Dg,a8 as Bg,a9 as Fg,aa as Ng,ab as Gg,ac as Vg,ad as Ug,ae as Lg,af as jg,ag as Wg,ah as Hg,ai as Xg,aj as vm,ak as yc,al as Kg,am as Yg,an as $f,ao as Qg,ap as Zg,aq as kr,ar as Jg,as as e2,at as t2,au as n2}from"./scenes-PjQQMLWi.js";import{r as o2}from"./errors-Dm0NrtYi.js";const a2=Ot({name:"QPage",props:{padding:Boolean,styleFn:Function},setup(e,{slots:t}){const{proxy:{$q:n}}=wt(),o=Rt(J1,ya);if(o===ya)return console.error("QPage needs to be a deep child of QLayout"),ya;if(Rt(eg,ya)===ya)return console.error("QPage needs to be child of QPageContainer"),ya;const s=D(()=>{const i=(o.header.space===!0?o.header.size:0)+(o.footer.space===!0?o.footer.size:0);if(typeof e.styleFn=="function"){const l=o.isContainer.value===!0?o.containerHeight.value:n.screen.height;return e.styleFn(i,l)}return{minHeight:o.isContainer.value===!0?o.containerHeight.value-i+"px":n.screen.height===0?i!==0?`calc(100vh - ${i}px)`:"100vh":n.screen.height-i+"px"}}),r=D(()=>`q-page${e.padding===!0?" q-layout-padding":""}`);return()=>ae("main",{class:r.value,style:s.value},Ft(t.default))}});class ba{constructor(){this._attachedToElement=!1,this._virtualMeshesInfo={},this._tmpVector=new ce,this._tmpQuaternion=new Qt,this._dragType={NONE:0,DRAG:1,DRAG_WITH_CONTROLLER:2,NEAR_DRAG:3},this._moving=!1,this._dragging=this._dragType.NONE,this.draggableMeshes=null,this.zDragFactor=3,this.currentDraggingPointerIds=[],this.detachCameraControls=!0,this.onDragStartObservable=new ln,this.onDragObservable=new ln,this.onDragEndObservable=new ln,this.allowMultiPointer=!0}get currentDraggingPointerId(){return this.currentDraggingPointerIds[0]!==void 0?this.currentDraggingPointerIds[0]:-1}set currentDraggingPointerId(t){this.currentDraggingPointerIds[0]=t}get currentDraggingPointerID(){return this.currentDraggingPointerId}set currentDraggingPointerID(t){this.currentDraggingPointerId=t}get name(){return"BaseSixDofDrag"}get isMoving(){return this._moving}init(){}get _pointerCamera(){return this._scene.cameraToUseForPointers?this._scene.cameraToUseForPointers:this._scene.activeCamera}_createVirtualMeshInfo(){const t=new Ya("",ba._VirtualScene);t.rotationQuaternion=new Qt;const n=new Ya("",ba._VirtualScene);n.rotationQuaternion=new Qt;const o=new Ya("",ba._VirtualScene);return o.rotationQuaternion=new Qt,{dragging:!1,moving:!1,dragMesh:t,originMesh:n,pivotMesh:o,startingPivotPosition:new ce,startingPivotOrientation:new Qt,startingPosition:new ce,startingOrientation:new Qt,lastOriginPosition:new ce,lastDragPosition:new ce}}_resetVirtualMeshesPosition(){for(let t=0;t<this.currentDraggingPointerIds.length;t++)this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].pivotMesh.position.copyFrom(this._ownerNode.getAbsolutePivotPoint()),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].pivotMesh.rotationQuaternion.copyFrom(this._ownerNode.rotationQuaternion),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].startingPivotPosition.copyFrom(this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].pivotMesh.position),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].startingPivotOrientation.copyFrom(this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].pivotMesh.rotationQuaternion),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].startingPosition.copyFrom(this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].dragMesh.position),this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].startingOrientation.copyFrom(this._virtualMeshesInfo[this.currentDraggingPointerIds[t]].dragMesh.rotationQuaternion)}_pointerUpdate2D(t,n,o){this._pointerCamera&&this._pointerCamera.cameraRigMode==Ro.RIG_MODE_NONE&&!this._pointerCamera._isLeftCamera&&!this._pointerCamera._isRightCamera&&(t.origin.copyFrom(this._pointerCamera.globalPosition),o=0);const a=this._virtualMeshesInfo[n],s=nt.Vector3[11];t.origin.subtractToRef(a.lastOriginPosition,s),a.lastOriginPosition.copyFrom(t.origin);const r=-ce.Dot(s,t.direction);a.originMesh.addChild(a.dragMesh),a.originMesh.addChild(a.pivotMesh),this._applyZOffset(a.dragMesh,r,o),this._applyZOffset(a.pivotMesh,r,o),a.originMesh.position.copyFrom(t.origin);const i=nt.Vector3[10];t.origin.addToRef(t.direction,i),a.originMesh.lookAt(i),a.originMesh.removeChild(a.dragMesh),a.originMesh.removeChild(a.pivotMesh)}_pointerUpdateXR(t,n,o,a){const s=this._virtualMeshesInfo[o];if(s.originMesh.position.copyFrom(t.position),this._dragging===this._dragType.NEAR_DRAG&&n?s.originMesh.rotationQuaternion.copyFrom(n.rotationQuaternion):s.originMesh.rotationQuaternion.copyFrom(t.rotationQuaternion),s.pivotMesh.computeWorldMatrix(!0),s.dragMesh.computeWorldMatrix(!0),a!==0){const r=nt.Vector3[10],i=nt.Vector3[11];r.copyFrom(this._pointerCamera.getForwardRay().direction),s.originMesh.position.subtractToRef(s.lastOriginPosition,i),s.lastOriginPosition.copyFrom(s.originMesh.position);const l=i.length();i.normalize();const c=nt.Vector3[12],d=nt.Vector3[9];s.dragMesh.absolutePosition.subtractToRef(this._pointerCamera.globalPosition,c),s.dragMesh.absolutePosition.subtractToRef(s.originMesh.position,d);const u=d.length();c.normalize(),d.normalize();let f=Math.abs(ce.Dot(i,d))*ce.Dot(i,r)*a*l*u;const p=.01;f<0&&p-u>f&&(f=Math.min(p-u,0)),d.scaleInPlace(f),d.addToRef(s.pivotMesh.absolutePosition,this._tmpVector),s.pivotMesh.setAbsolutePosition(this._tmpVector),d.addToRef(s.dragMesh.absolutePosition,this._tmpVector),s.dragMesh.setAbsolutePosition(this._tmpVector)}}attach(t){this._ownerNode=t,this._scene=this._ownerNode.getScene(),ba._VirtualScene||(ba._VirtualScene=new nr(this._scene.getEngine(),{virtual:!0}),ba._VirtualScene.detachControl());const n=o=>this._ownerNode===o||o.isDescendantOf(this._ownerNode)&&(!this.draggableMeshes||this.draggableMeshes.indexOf(o)!==-1);this._pointerObserver=this._scene.onPointerObservable.add(o=>{const a=o.event.pointerId;this._virtualMeshesInfo[a]||(this._virtualMeshesInfo[a]=this._createVirtualMeshInfo());const s=this._virtualMeshesInfo[a],r=o.event.pointerType==="xr-near"||o.event.pointerType==="xr",i=o.event.pointerType==="xr-near";if(o.type==il.POINTERDOWN){if(!s.dragging&&o.pickInfo&&o.pickInfo.hit&&o.pickInfo.pickedMesh&&o.pickInfo.pickedPoint&&o.pickInfo.ray&&(!i||o.pickInfo.aimTransform)&&n(o.pickInfo.pickedMesh)){if((!this.allowMultiPointer||r)&&this.currentDraggingPointerIds.length>0)return;this._pointerCamera&&this._pointerCamera.cameraRigMode===Ro.RIG_MODE_NONE&&!this._pointerCamera._isLeftCamera&&!this._pointerCamera._isRightCamera&&o.pickInfo.ray.origin.copyFrom(this._pointerCamera.globalPosition),this._ownerNode.computeWorldMatrix(!0);const l=this._virtualMeshesInfo[a];r?(this._dragging=o.pickInfo.originMesh?this._dragType.NEAR_DRAG:this._dragType.DRAG_WITH_CONTROLLER,l.originMesh.position.copyFrom(o.pickInfo.aimTransform.position),this._dragging===this._dragType.NEAR_DRAG&&o.pickInfo.gripTransform?l.originMesh.rotationQuaternion.copyFrom(o.pickInfo.gripTransform.rotationQuaternion):l.originMesh.rotationQuaternion.copyFrom(o.pickInfo.aimTransform.rotationQuaternion)):(this._dragging=this._dragType.DRAG,l.originMesh.position.copyFrom(o.pickInfo.ray.origin)),l.lastOriginPosition.copyFrom(l.originMesh.position),l.dragMesh.position.copyFrom(o.pickInfo.pickedPoint),l.lastDragPosition.copyFrom(o.pickInfo.pickedPoint),l.pivotMesh.position.copyFrom(this._ownerNode.getAbsolutePivotPoint()),l.pivotMesh.rotationQuaternion.copyFrom(this._ownerNode.absoluteRotationQuaternion),l.startingPosition.copyFrom(l.dragMesh.position),l.startingPivotPosition.copyFrom(l.pivotMesh.position),l.startingOrientation.copyFrom(l.dragMesh.rotationQuaternion),l.startingPivotOrientation.copyFrom(l.pivotMesh.rotationQuaternion),i?(l.originMesh.addChild(l.dragMesh),l.originMesh.addChild(l.pivotMesh)):l.originMesh.lookAt(l.dragMesh.position),l.dragging=!0,this.currentDraggingPointerIds.indexOf(a)===-1&&this.currentDraggingPointerIds.push(a),this.detachCameraControls&&this._pointerCamera&&!this._pointerCamera.leftCamera&&(this._pointerCamera.inputs&&this._pointerCamera.inputs.attachedToElement?(this._pointerCamera.detachControl(),this._attachedToElement=!0):(!this.allowMultiPointer||this.currentDraggingPointerIds.length===0)&&(this._attachedToElement=!1)),this._targetDragStart(l.pivotMesh.position,l.pivotMesh.rotationQuaternion,a),this.onDragStartObservable.notifyObservers({position:l.pivotMesh.position})}}else if(o.type==il.POINTERUP||o.type==il.POINTERDOUBLETAP){const l=this.currentDraggingPointerIds.indexOf(a);s.dragging=!1,l!==-1&&(this.currentDraggingPointerIds.splice(l,1),this.currentDraggingPointerIds.length===0&&(this._moving=!1,this._dragging=this._dragType.NONE,this.detachCameraControls&&this._attachedToElement&&this._pointerCamera&&!this._pointerCamera.leftCamera&&(this._reattachCameraControls(),this._attachedToElement=!1)),s.originMesh.removeChild(s.dragMesh),s.originMesh.removeChild(s.pivotMesh),this._targetDragEnd(a),this.onDragEndObservable.notifyObservers({}))}else if(o.type==il.POINTERMOVE&&this.currentDraggingPointerIds.indexOf(a)!==-1&&s.dragging&&o.pickInfo&&(o.pickInfo.ray||o.pickInfo.aimTransform)){let c=this.zDragFactor;(this.currentDraggingPointerIds.length>1||o.pickInfo.originMesh)&&(c=0),this._ownerNode.computeWorldMatrix(!0),i?this._pointerUpdateXR(o.pickInfo.aimTransform,o.pickInfo.gripTransform,a,c):this._pointerUpdate2D(o.pickInfo.ray,a,c),this._tmpQuaternion.copyFrom(s.startingPivotOrientation),this._tmpQuaternion.x=-this._tmpQuaternion.x,this._tmpQuaternion.y=-this._tmpQuaternion.y,this._tmpQuaternion.z=-this._tmpQuaternion.z,s.pivotMesh.absoluteRotationQuaternion.multiplyToRef(this._tmpQuaternion,this._tmpQuaternion),s.pivotMesh.absolutePosition.subtractToRef(s.startingPivotPosition,this._tmpVector),this.onDragObservable.notifyObservers({delta:this._tmpVector,position:s.pivotMesh.position,pickInfo:o.pickInfo}),this._targetDrag(this._tmpVector,this._tmpQuaternion,a),s.lastDragPosition.copyFrom(s.dragMesh.absolutePosition),this._moving=!0}})}_applyZOffset(t,n,o){t.position.z-=t.position.z<1?n*o:n*o*t.position.z,t.position.z<0&&(t.position.z=0)}_targetDragStart(t,n,o){}_targetDrag(t,n,o){}_targetDragEnd(t){}_reattachCameraControls(){if(this._pointerCamera)if(this._pointerCamera.getClassName()==="ArcRotateCamera"){const t=this._pointerCamera;t.attachControl(t.inputs?t.inputs.noPreventDefault:!0,t._useCtrlForPanning,t._panningMouseButton)}else this._pointerCamera.attachControl(this._pointerCamera.inputs?this._pointerCamera.inputs.noPreventDefault:!0)}detach(){this._scene&&(this.detachCameraControls&&this._attachedToElement&&this._pointerCamera&&!this._pointerCamera.leftCamera&&(this._reattachCameraControls(),this._attachedToElement=!1),this._scene.onPointerObservable.remove(this._pointerObserver));for(const t in this._virtualMeshesInfo)this._virtualMeshesInfo[t].originMesh.dispose(),this._virtualMeshesInfo[t].dragMesh.dispose();this.onDragEndObservable.clear(),this.onDragObservable.clear(),this.onDragStartObservable.clear()}}class s2 extends ba{constructor(){super(...arguments),this._sceneRenderObserver=null,this._targetPosition=new ce(0,0,0),this._targetOrientation=new Qt,this._targetScaling=new ce(1,1,1),this._startingPosition=new ce(0,0,0),this._startingOrientation=new Qt,this._startingScaling=new ce(1,1,1),this.onPositionChangedObservable=new ln,this.dragDeltaRatio=.2,this.rotateDraggedObject=!0,this.rotateAroundYOnly=!1,this.rotateWithMotionController=!0,this.disableMovement=!1,this.faceCameraOnDragStart=!1}get name(){return"SixDofDrag"}attach(t){super.attach(t),t.isNearGrabbable=!0;const n=t.getChildMeshes();for(const o of n)o.isNearGrabbable=!0;this._virtualTransformNode=new Ya("virtual_sixDof",ba._VirtualScene),this._virtualTransformNode.rotationQuaternion=Qt.Identity(),this._sceneRenderObserver=t.getScene().onBeforeRenderObservable.add(()=>{if(this.currentDraggingPointerIds.length===1&&this._moving&&!this.disableMovement){const o=nt.Vector3[0];o.copyFrom(this._targetPosition).subtractInPlace(t.absolutePosition).scaleInPlace(this.dragDeltaRatio);const a=nt.Vector3[1];if(a.copyFrom(o),t.parent){const s=nt.Matrix[0];t.parent.absoluteRotationQuaternion.toRotationMatrix(s),s.invert(),ce.TransformNormalToRef(o,s,a)}if(t.position.addInPlace(a),this.onPositionChangedObservable.notifyObservers({position:t.absolutePosition}),!t.parent||t.parent.scaling&&!t.parent.scaling.isNonUniformWithinEpsilon(.001)){const s=nt.Quaternion[0];if(s.copyFrom(this._targetOrientation),t.parent){const r=nt.Quaternion[0];r.copyFrom(t.parent.absoluteRotationQuaternion),r.invertInPlace(),r.multiplyToRef(this._targetOrientation,s)}Qt.SlerpToRef(t.rotationQuaternion,s,this.dragDeltaRatio,t.rotationQuaternion)}}})}_getPositionOffsetAround(t,n,o){const a=nt.Matrix[0],s=nt.Matrix[1],r=nt.Matrix[2],i=nt.Matrix[3],l=nt.Matrix[4];return en.TranslationToRef(t.x,t.y,t.z,a),en.TranslationToRef(-t.x,-t.y,-t.z,s),en.FromQuaternionToRef(o,r),en.ScalingToRef(n,n,n,i),s.multiplyToRef(r,l),l.multiplyToRef(i,l),l.multiplyToRef(a,l),l.getTranslation()}_onePointerPositionUpdated(t,n){nt.Vector3[0].setAll(0),this._dragging===this._dragType.DRAG?this.rotateDraggedObject&&(this.rotateAroundYOnly?Qt.RotationYawPitchRollToRef(n.toEulerAngles().y,0,0,nt.Quaternion[0]):nt.Quaternion[0].copyFrom(n),nt.Quaternion[0].multiplyToRef(this._startingOrientation,this._targetOrientation)):(this._dragging===this._dragType.NEAR_DRAG||this._dragging===this._dragType.DRAG_WITH_CONTROLLER&&this.rotateWithMotionController)&&n.multiplyToRef(this._startingOrientation,this._targetOrientation),this._targetPosition.copyFrom(this._startingPosition).addInPlace(t)}_twoPointersPositionUpdated(){const t=this._virtualMeshesInfo[this.currentDraggingPointerIds[0]].startingPosition,n=this._virtualMeshesInfo[this.currentDraggingPointerIds[1]].startingPosition,o=nt.Vector3[0];t.addToRef(n,o),o.scaleInPlace(.5);const a=nt.Vector3[1];n.subtractToRef(t,a);const s=this._virtualMeshesInfo[this.currentDraggingPointerIds[0]].dragMesh.absolutePosition,r=this._virtualMeshesInfo[this.currentDraggingPointerIds[1]].dragMesh.absolutePosition,i=nt.Vector3[2];s.addToRef(r,i),i.scaleInPlace(.5);const l=nt.Vector3[3];r.subtractToRef(s,l);const c=l.length()/a.length(),d=i.subtract(o),u=Qt.FromEulerAngles(0,ce.GetAngleBetweenVectorsOnPlane(a.normalize(),l.normalize(),ce.UpReadOnly),0),h=this._ownerNode.parent;this._ownerNode.setParent(null);const f=this._getPositionOffsetAround(o.subtract(this._virtualTransformNode.getAbsolutePivotPoint()),c,u);this._virtualTransformNode.rotationQuaternion.multiplyToRef(u,this._ownerNode.rotationQuaternion),this._virtualTransformNode.scaling.scaleToRef(c,this._ownerNode.scaling),this._virtualTransformNode.position.addToRef(d.addInPlace(f),this._ownerNode.position),this.onPositionChangedObservable.notifyObservers({position:this._ownerNode.position}),this._ownerNode.setParent(h)}_targetDragStart(){const t=this.currentDraggingPointerIds.length;this._ownerNode.rotationQuaternion||(this._ownerNode.rotationQuaternion=Qt.RotationYawPitchRoll(this._ownerNode.rotation.y,this._ownerNode.rotation.x,this._ownerNode.rotation.z));const n=this._ownerNode.getAbsolutePivotPoint();if(t===1){if(this._targetPosition.copyFrom(this._ownerNode.absolutePosition),this._targetOrientation.copyFrom(this._ownerNode.rotationQuaternion),this._targetScaling.copyFrom(this._ownerNode.absoluteScaling),this.faceCameraOnDragStart&&this._scene.activeCamera){const o=nt.Vector3[0];this._scene.activeCamera.position.subtractToRef(n,o),o.normalize();const a=nt.Quaternion[0];this._scene.useRightHandedSystem?Qt.FromLookDirectionRHToRef(o,new ce(0,1,0),a):Qt.FromLookDirectionLHToRef(o,new ce(0,1,0),a),a.normalize(),Qt.RotationYawPitchRollToRef(a.toEulerAngles().y,0,0,nt.Quaternion[0]),this._targetOrientation.copyFrom(nt.Quaternion[0])}this._startingPosition.copyFrom(this._targetPosition),this._startingOrientation.copyFrom(this._targetOrientation),this._startingScaling.copyFrom(this._targetScaling)}else t===2&&(this._virtualTransformNode.setPivotPoint(new ce(0,0,0),0),this._virtualTransformNode.position.copyFrom(this._ownerNode.absolutePosition),this._virtualTransformNode.scaling.copyFrom(this._ownerNode.absoluteScaling),this._virtualTransformNode.rotationQuaternion.copyFrom(this._ownerNode.absoluteRotationQuaternion),this._virtualTransformNode.setPivotPoint(n,1),this._resetVirtualMeshesPosition())}_targetDrag(t,n){this.currentDraggingPointerIds.length===1?this._onePointerPositionUpdated(t,n):this.currentDraggingPointerIds.length===2&&this._twoPointersPositionUpdated()}_targetDragEnd(){if(this.currentDraggingPointerIds.length===1){this._resetVirtualMeshesPosition();const t=this.faceCameraOnDragStart;this.faceCameraOnDragStart=!1,this._targetDragStart(),this.faceCameraOnDragStart=t}}detach(){super.detach(),this._ownerNode&&this._ownerNode.getScene().onBeforeRenderObservable.remove(this._sceneRenderObserver),this._virtualTransformNode&&this._virtualTransformNode.dispose()}}class Lr extends Ma{get coloredMaterial(){return this._coloredMaterial}get hoverMaterial(){return this._hoverMaterial}get disableMaterial(){return this._disableMaterial}static _CreateArrow(t,n,o=1,a=!1){const s=new Ya("arrow",t),r=qf("cylinder",{diameterTop:0,height:.075,diameterBottom:.0375*(1+(o-1)/4),tessellation:96},t),i=qf("cylinder",{diameterTop:.005*o,height:.275,diameterBottom:.005*o,tessellation:96},t);return r.parent=s,r.material=n,r.rotation.x=Math.PI/2,r.position.z+=.3,i.parent=s,i.material=n,i.position.z+=.275/2,i.rotation.x=Math.PI/2,a&&(i.visibility=0,r.visibility=0),s}static _CreateArrowInstance(t,n){const o=new Ya("arrow",t);for(const a of n.getChildMeshes()){const s=a.createInstance(a.name);s.parent=o}return o}constructor(t,n=ft.Gray(),o=wa.DefaultUtilityLayer,a=null,s=1,r=ft.Yellow(),i=ft.Gray()){super(o),this._pointerObserver=null,this.snapDistance=0,this.onSnapObservable=new ln,this._isEnabled=!0,this._parent=null,this._dragging=!1,this._parent=a,this._coloredMaterial=new $o("",o.utilityLayerScene),this._coloredMaterial.diffuseColor=n,this._coloredMaterial.specularColor=n.subtract(new ft(.1,.1,.1)),this._hoverMaterial=new $o("",o.utilityLayerScene),this._hoverMaterial.diffuseColor=r,this._disableMaterial=new $o("",o.utilityLayerScene),this._disableMaterial.diffuseColor=i,this._disableMaterial.alpha=.4;const l=Lr._CreateArrow(o.utilityLayerScene,this._coloredMaterial,s),c=Lr._CreateArrow(o.utilityLayerScene,this._coloredMaterial,s+4,!0);this._gizmoMesh=new Rc("",o.utilityLayerScene),this._gizmoMesh.addChild(l),this._gizmoMesh.addChild(c),this._gizmoMesh.lookAt(this._rootMesh.position.add(t)),this._gizmoMesh.scaling.scaleInPlace(1/3),this._gizmoMesh.parent=this._rootMesh;let d=0;const u={snapDistance:0};this.dragBehavior=new dm({dragAxis:t}),this.dragBehavior.moveAttached=!1,this.dragBehavior.updateDragPlane=!1,this._rootMesh.addBehavior(this.dragBehavior),this.dragBehavior.onDragObservable.add(p=>{if(this.attachedNode){let m=!1;if(this.snapDistance==0)this.attachedNode.getWorldMatrix().getTranslationToRef(nt.Vector3[2]),nt.Vector3[2].addInPlace(p.delta),this.dragBehavior.validateDrag(nt.Vector3[2])&&(this.attachedNode.position&&this.attachedNode.position.addInPlaceFromFloats(p.delta.x,p.delta.y,p.delta.z),this.attachedNode.getWorldMatrix().addTranslationFromFloats(p.delta.x,p.delta.y,p.delta.z),this.attachedNode.updateCache(),m=!0);else if(d+=p.dragDistance,Math.abs(d)>this.snapDistance){const v=Math.floor(Math.abs(d)/this.snapDistance);d=d%this.snapDistance,p.delta.normalizeToRef(nt.Vector3[1]),nt.Vector3[1].scaleInPlace(this.snapDistance*v),this.attachedNode.getWorldMatrix().getTranslationToRef(nt.Vector3[2]),nt.Vector3[2].addInPlace(nt.Vector3[1]),this.dragBehavior.validateDrag(nt.Vector3[2])&&(this.attachedNode.getWorldMatrix().addTranslationFromFloats(nt.Vector3[1].x,nt.Vector3[1].y,nt.Vector3[1].z),this.attachedNode.updateCache(),u.snapDistance=this.snapDistance*v*Math.sign(d),this.onSnapObservable.notifyObservers(u),m=!0)}m&&this._matrixChanged()}}),this.dragBehavior.onDragStartObservable.add(()=>{this._dragging=!0}),this.dragBehavior.onDragEndObservable.add(()=>{this._dragging=!1});const h=o._getSharedGizmoLight();h.includedOnlyMeshes=h.includedOnlyMeshes.concat(this._rootMesh.getChildMeshes(!1));const f={gizmoMeshes:l.getChildMeshes(),colliderMeshes:c.getChildMeshes(),material:this._coloredMaterial,hoverMaterial:this._hoverMaterial,disableMaterial:this._disableMaterial,active:!1,dragBehavior:this.dragBehavior};this._parent?.addToAxisCache(c,f),this._pointerObserver=o.utilityLayerScene.onPointerObservable.add(p=>{if(!this._customMeshSet&&(this._isHovered=f.colliderMeshes.indexOf(p?.pickInfo?.pickedMesh)!=-1,!this._parent)){const m=this.dragBehavior.enabled?this._isHovered||this._dragging?this._hoverMaterial:this._coloredMaterial:this._disableMaterial;this._setGizmoMeshMaterial(f.gizmoMeshes,m)}}),this.dragBehavior.onEnabledObservable.add(p=>{this._setGizmoMeshMaterial(f.gizmoMeshes,p?f.material:f.disableMaterial)})}_attachedNodeChanged(t){this.dragBehavior&&(this.dragBehavior.enabled=!!t)}set isEnabled(t){this._isEnabled=t,t?this._parent&&(this.attachedMesh=this._parent.attachedMesh,this.attachedNode=this._parent.attachedNode):(this.attachedMesh=null,this.attachedNode=null)}get isEnabled(){return this._isEnabled}dispose(){this.onSnapObservable.clear(),this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(this._pointerObserver),this.dragBehavior.detach(),this._gizmoMesh&&this._gizmoMesh.dispose();const t=[this._coloredMaterial,this._hoverMaterial,this._disableMaterial];for(const n of t)n&&n.dispose();super.dispose()}}class r2 extends Ma{get attachedMesh(){return this._meshAttached}set attachedMesh(t){this._meshAttached=t,this._nodeAttached=t,this._checkBillboardTransform();const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.isEnabled?o.attachedMesh=t:o.attachedMesh=null}get attachedNode(){return this._nodeAttached}set attachedNode(t){this._meshAttached=null,this._nodeAttached=t,this._checkBillboardTransform();const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.isEnabled?o.attachedNode=t:o.attachedNode=null}_checkBillboardTransform(){this._nodeAttached&&this._nodeAttached.billboardMode&&gl.Log("Rotation Gizmo will not work with transforms in billboard mode.")}set sensitivity(t){this._sensitivity=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o&&(o.sensitivity=t)}get sensitivity(){return this._sensitivity}get isHovered(){return this.xGizmo.isHovered||this.yGizmo.isHovered||this.zGizmo.isHovered}get isDragging(){return this.xGizmo.dragBehavior.dragging||this.yGizmo.dragBehavior.dragging||this.zGizmo.dragBehavior.dragging}get additionalTransformNode(){return this._additionalTransformNode}set additionalTransformNode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.additionalTransformNode=t}constructor(t=wa.DefaultUtilityLayer,n=32,o=!1,a=1,s,r){super(t),this.onDragStartObservable=new ln,this.onDragObservable=new ln,this.onDragEndObservable=new ln,this._observables=[],this._sensitivity=1,this._gizmoAxisCache=new Map;const i=r&&r.xOptions&&r.xOptions.color?r.xOptions.color:ft.Red().scale(.5),l=r&&r.yOptions&&r.yOptions.color?r.yOptions.color:ft.Green().scale(.5),c=r&&r.zOptions&&r.zOptions.color?r.zOptions.color:ft.Blue().scale(.5);this.xGizmo=new Du(new ce(1,0,0),i,t,n,this,o,a),this.yGizmo=new Du(new ce(0,1,0),l,t,n,this,o,a),this.zGizmo=new Du(new ce(0,0,1),c,t,n,this,o,a),this.additionalTransformNode=r?.additionalTransformNode;const d=[this.xGizmo,this.yGizmo,this.zGizmo];for(const u of d)r&&r.updateScale!=null&&(u.updateScale=r.updateScale),u.dragBehavior.onDragStartObservable.add(()=>{this.onDragStartObservable.notifyObservers({})}),u.dragBehavior.onDragObservable.add(()=>{this.onDragObservable.notifyObservers({})}),u.dragBehavior.onDragEndObservable.add(()=>{this.onDragEndObservable.notifyObservers({})});this.attachedMesh=null,this.attachedNode=null,s?s.addToAxisCache(this._gizmoAxisCache):Ma.GizmoAxisPointerObserver(t,this._gizmoAxisCache)}set updateGizmoRotationToMatchAttachedMesh(t){this.xGizmo&&(this.xGizmo.updateGizmoRotationToMatchAttachedMesh=t,this.yGizmo.updateGizmoRotationToMatchAttachedMesh=t,this.zGizmo.updateGizmoRotationToMatchAttachedMesh=t)}get updateGizmoRotationToMatchAttachedMesh(){return this.xGizmo.updateGizmoRotationToMatchAttachedMesh}set updateGizmoPositionToMatchAttachedMesh(t){this.xGizmo&&(this.xGizmo.updateGizmoPositionToMatchAttachedMesh=t,this.yGizmo.updateGizmoPositionToMatchAttachedMesh=t,this.zGizmo.updateGizmoPositionToMatchAttachedMesh=t)}get updateGizmoPositionToMatchAttachedMesh(){return this.xGizmo.updateGizmoPositionToMatchAttachedMesh}set anchorPoint(t){this._anchorPoint=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.anchorPoint=t}get anchorPoint(){return this._anchorPoint}set coordinatesMode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o.coordinatesMode=t}set updateScale(t){this.xGizmo&&(this.xGizmo.updateScale=t,this.yGizmo.updateScale=t,this.zGizmo.updateScale=t)}get updateScale(){return this.xGizmo.updateScale}set snapDistance(t){this.xGizmo&&(this.xGizmo.snapDistance=t,this.yGizmo.snapDistance=t,this.zGizmo.snapDistance=t)}get snapDistance(){return this.xGizmo.snapDistance}set scaleRatio(t){this.xGizmo&&(this.xGizmo.scaleRatio=t,this.yGizmo.scaleRatio=t,this.zGizmo.scaleRatio=t)}get scaleRatio(){return this.xGizmo.scaleRatio}get customRotationQuaternion(){return this._customRotationQuaternion}set customRotationQuaternion(t){this._customRotationQuaternion=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo];for(const o of n)o&&(o.customRotationQuaternion=t)}addToAxisCache(t,n){this._gizmoAxisCache.set(t,n)}releaseDrag(){this.xGizmo.dragBehavior.releaseDrag(),this.yGizmo.dragBehavior.releaseDrag(),this.zGizmo.dragBehavior.releaseDrag()}dispose(){this.xGizmo.dispose(),this.yGizmo.dispose(),this.zGizmo.dispose(),this.onDragStartObservable.clear(),this.onDragObservable.clear(),this.onDragEndObservable.clear();for(const t of this._observables)this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(t);super.dispose()}setCustomMesh(){gl.Error("Custom meshes are not supported on this gizmo, please set the custom meshes on the gizmos contained within this one (gizmo.xGizmo, gizmo.yGizmo, gizmo.zGizmo)")}}class fl extends Ma{get coloredMaterial(){return this._coloredMaterial}get hoverMaterial(){return this._hoverMaterial}get disableMaterial(){return this._disableMaterial}static _CreatePlane(t,n){const o=new Ya("plane",t),a=kg("dragPlane",{width:.1375,height:.1375,sideOrientation:2},t);return a.material=n,a.parent=o,o}constructor(t,n=ft.Gray(),o=wa.DefaultUtilityLayer,a=null,s=ft.Yellow(),r=ft.Gray()){super(o),this._pointerObserver=null,this.snapDistance=0,this.onSnapObservable=new ln,this._isEnabled=!1,this._parent=null,this._dragging=!1,this._parent=a,this._coloredMaterial=new $o("",o.utilityLayerScene),this._coloredMaterial.diffuseColor=n,this._coloredMaterial.specularColor=n.subtract(new ft(.1,.1,.1)),this._hoverMaterial=new $o("",o.utilityLayerScene),this._hoverMaterial.diffuseColor=s,this._disableMaterial=new $o("",o.utilityLayerScene),this._disableMaterial.diffuseColor=r,this._disableMaterial.alpha=.4,this._gizmoMesh=fl._CreatePlane(o.utilityLayerScene,this._coloredMaterial),this._gizmoMesh.lookAt(this._rootMesh.position.add(t)),this._gizmoMesh.scaling.scaleInPlace(1/3),this._gizmoMesh.parent=this._rootMesh;let i=0;const l=new ce,c={snapDistance:0};this.dragBehavior=new dm({dragPlaneNormal:t}),this.dragBehavior.moveAttached=!1,this._rootMesh.addBehavior(this.dragBehavior),this.dragBehavior.onDragObservable.add(h=>{if(this.attachedNode){if(this.snapDistance==0)this.attachedNode.getWorldMatrix().getTranslationToRef(nt.Vector3[0]),nt.Vector3[0].addToRef(h.delta,nt.Vector3[0]),this.dragBehavior.validateDrag(nt.Vector3[0])&&this.attachedNode.getWorldMatrix().addTranslationFromFloats(h.delta.x,h.delta.y,h.delta.z);else if(i+=h.dragDistance,Math.abs(i)>this.snapDistance){const f=Math.floor(Math.abs(i)/this.snapDistance);i=i%this.snapDistance,h.delta.normalizeToRef(l),l.scaleInPlace(this.snapDistance*f),this.attachedNode.getWorldMatrix().getTranslationToRef(nt.Vector3[0]),nt.Vector3[0].addToRef(l,nt.Vector3[0]),this.dragBehavior.validateDrag(nt.Vector3[0])&&(this.attachedNode.getWorldMatrix().addTranslationFromFloats(l.x,l.y,l.z),c.snapDistance=this.snapDistance*f,this.onSnapObservable.notifyObservers(c))}this._matrixChanged()}}),this.dragBehavior.onDragStartObservable.add(()=>{this._dragging=!0}),this.dragBehavior.onDragEndObservable.add(()=>{this._dragging=!1});const d=o._getSharedGizmoLight();d.includedOnlyMeshes=d.includedOnlyMeshes.concat(this._rootMesh.getChildMeshes(!1));const u={gizmoMeshes:this._gizmoMesh.getChildMeshes(),colliderMeshes:this._gizmoMesh.getChildMeshes(),material:this._coloredMaterial,hoverMaterial:this._hoverMaterial,disableMaterial:this._disableMaterial,active:!1,dragBehavior:this.dragBehavior};this._parent?.addToAxisCache(this._gizmoMesh,u),this._pointerObserver=o.utilityLayerScene.onPointerObservable.add(h=>{if(!this._customMeshSet&&(this._isHovered=u.colliderMeshes.indexOf(h?.pickInfo?.pickedMesh)!=-1,!this._parent)){const f=u.dragBehavior.enabled?this._isHovered||this._dragging?this._hoverMaterial:this._coloredMaterial:this._disableMaterial;this._setGizmoMeshMaterial(u.gizmoMeshes,f)}}),this.dragBehavior.onEnabledObservable.add(h=>{this._setGizmoMeshMaterial(u.gizmoMeshes,h?this._coloredMaterial:this._disableMaterial)})}_attachedNodeChanged(t){this.dragBehavior&&(this.dragBehavior.enabled=!!t)}set isEnabled(t){this._isEnabled=t,t?this._parent&&(this.attachedNode=this._parent.attachedNode):this.attachedNode=null}get isEnabled(){return this._isEnabled}dispose(){this.onSnapObservable.clear(),this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(this._pointerObserver),this.dragBehavior.detach(),super.dispose(),this._gizmoMesh&&this._gizmoMesh.dispose();const t=[this._coloredMaterial,this._hoverMaterial,this._disableMaterial];for(const n of t)n&&n.dispose()}}class i2 extends Ma{get attachedMesh(){return this._meshAttached}set attachedMesh(t){this._meshAttached=t,this._nodeAttached=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.isEnabled?o.attachedMesh=t:o.attachedMesh=null}get attachedNode(){return this._nodeAttached}set attachedNode(t){this._meshAttached=null,this._nodeAttached=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.isEnabled?o.attachedNode=t:o.attachedNode=null}get isHovered(){return this.xGizmo.isHovered||this.yGizmo.isHovered||this.zGizmo.isHovered||this.xPlaneGizmo.isHovered||this.yPlaneGizmo.isHovered||this.zPlaneGizmo.isHovered}get isDragging(){return this.xGizmo.dragBehavior.dragging||this.yGizmo.dragBehavior.dragging||this.zGizmo.dragBehavior.dragging||this.xPlaneGizmo.dragBehavior.dragging||this.yPlaneGizmo.dragBehavior.dragging||this.zPlaneGizmo.dragBehavior.dragging}get additionalTransformNode(){return this._additionalTransformNode}set additionalTransformNode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.additionalTransformNode=t}constructor(t=wa.DefaultUtilityLayer,n=1,o,a){super(t),this._meshAttached=null,this._nodeAttached=null,this._observables=[],this._gizmoAxisCache=new Map,this.onDragStartObservable=new ln,this.onDragObservable=new ln,this.onDragEndObservable=new ln,this._planarGizmoEnabled=!1,this.xGizmo=new Lr(new ce(1,0,0),ft.Red().scale(.5),t,this,n),this.yGizmo=new Lr(new ce(0,1,0),ft.Green().scale(.5),t,this,n),this.zGizmo=new Lr(new ce(0,0,1),ft.Blue().scale(.5),t,this,n),this.xPlaneGizmo=new fl(new ce(1,0,0),ft.Red().scale(.5),this.gizmoLayer,this),this.yPlaneGizmo=new fl(new ce(0,1,0),ft.Green().scale(.5),this.gizmoLayer,this),this.zPlaneGizmo=new fl(new ce(0,0,1),ft.Blue().scale(.5),this.gizmoLayer,this),this.additionalTransformNode=a?.additionalTransformNode;const s=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const r of s)r.dragBehavior.onDragStartObservable.add(()=>{this.onDragStartObservable.notifyObservers({})}),r.dragBehavior.onDragObservable.add(()=>{this.onDragObservable.notifyObservers({})}),r.dragBehavior.onDragEndObservable.add(()=>{this.onDragEndObservable.notifyObservers({})});this.attachedMesh=null,o?o.addToAxisCache(this._gizmoAxisCache):Ma.GizmoAxisPointerObserver(t,this._gizmoAxisCache)}set planarGizmoEnabled(t){this._planarGizmoEnabled=t;const n=[this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.isEnabled=t,t&&(o.attachedMesh?o.attachedMesh=this.attachedMesh:o.attachedNode=this.attachedNode))}get planarGizmoEnabled(){return this._planarGizmoEnabled}get customRotationQuaternion(){return this._customRotationQuaternion}set customRotationQuaternion(t){this._customRotationQuaternion=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.customRotationQuaternion=t)}set updateGizmoRotationToMatchAttachedMesh(t){this._updateGizmoRotationToMatchAttachedMesh=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.updateGizmoRotationToMatchAttachedMesh=t)}get updateGizmoRotationToMatchAttachedMesh(){return this._updateGizmoRotationToMatchAttachedMesh}set updateGizmoPositionToMatchAttachedMesh(t){this._updateGizmoPositionToMatchAttachedMesh=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.updateGizmoPositionToMatchAttachedMesh=t)}get updateGizmoPositionToMatchAttachedMesh(){return this._updateGizmoPositionToMatchAttachedMesh}set anchorPoint(t){this._anchorPoint=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.anchorPoint=t}get anchorPoint(){return this._anchorPoint}set coordinatesMode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o.coordinatesMode=t}set updateScale(t){this.xGizmo&&(this.xGizmo.updateScale=t,this.yGizmo.updateScale=t,this.zGizmo.updateScale=t)}get updateScale(){return this.xGizmo.updateScale}set snapDistance(t){this._snapDistance=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.snapDistance=t)}get snapDistance(){return this._snapDistance}set scaleRatio(t){this._scaleRatio=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const o of n)o&&(o.scaleRatio=t)}get scaleRatio(){return this._scaleRatio}addToAxisCache(t,n){this._gizmoAxisCache.set(t,n)}releaseDrag(){this.xGizmo.dragBehavior.releaseDrag(),this.yGizmo.dragBehavior.releaseDrag(),this.zGizmo.dragBehavior.releaseDrag(),this.xPlaneGizmo.dragBehavior.releaseDrag(),this.yPlaneGizmo.dragBehavior.releaseDrag(),this.zPlaneGizmo.dragBehavior.releaseDrag()}dispose(){const t=[this.xGizmo,this.yGizmo,this.zGizmo,this.xPlaneGizmo,this.yPlaneGizmo,this.zPlaneGizmo];for(const n of t)n&&n.dispose();for(const n of this._observables)this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(n);this.onDragStartObservable.clear(),this.onDragObservable.clear(),this.onDragEndObservable.clear(),super.dispose()}setCustomMesh(){gl.Error("Custom meshes are not supported on this gizmo, please set the custom meshes on the gizmos contained within this one (gizmo.xGizmo, gizmo.yGizmo, gizmo.zGizmo,gizmo.xPlaneGizmo, gizmo.yPlaneGizmo, gizmo.zPlaneGizmo)")}}class l2 extends Ma{get coloredMaterial(){return this._coloredMaterial}get hoverMaterial(){return this._hoverMaterial}get disableMaterial(){return this._disableMaterial}get attachedMesh(){return this._meshAttached}set attachedMesh(t){this._meshAttached=t,this._nodeAttached=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o.isEnabled?o.attachedMesh=t:o.attachedMesh=null}get attachedNode(){return this._nodeAttached}set attachedNode(t){this._meshAttached=null,this._nodeAttached=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o.isEnabled?o.attachedNode=t:o.attachedNode=null}set updateScale(t){this.xGizmo&&(this.xGizmo.updateScale=t,this.yGizmo.updateScale=t,this.zGizmo.updateScale=t)}get updateScale(){return this.xGizmo.updateScale}get isHovered(){return this.xGizmo.isHovered||this.yGizmo.isHovered||this.zGizmo.isHovered||this.uniformScaleGizmo.isHovered}get isDragging(){return this.xGizmo.dragBehavior.dragging||this.yGizmo.dragBehavior.dragging||this.zGizmo.dragBehavior.dragging||this.uniformScaleGizmo.dragBehavior.dragging}get additionalTransformNode(){return this._additionalTransformNode}set additionalTransformNode(t){const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o.additionalTransformNode=t}constructor(t=wa.DefaultUtilityLayer,n=1,o,a){super(t),this._meshAttached=null,this._nodeAttached=null,this._incrementalSnap=!1,this._sensitivity=1,this._observables=[],this._gizmoAxisCache=new Map,this.onDragStartObservable=new ln,this.onDragObservable=new ln,this.onDragEndObservable=new ln,this.uniformScaleGizmo=this._createUniformScaleMesh(),this.xGizmo=new Fl(new ce(1,0,0),ft.Red().scale(.5),t,this,n),this.yGizmo=new Fl(new ce(0,1,0),ft.Green().scale(.5),t,this,n),this.zGizmo=new Fl(new ce(0,0,1),ft.Blue().scale(.5),t,this,n),this.additionalTransformNode=a?.additionalTransformNode;const s=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const r of s)r.dragBehavior.onDragStartObservable.add(()=>{this.onDragStartObservable.notifyObservers({})}),r.dragBehavior.onDragObservable.add(()=>{this.onDragObservable.notifyObservers({})}),r.dragBehavior.onDragEndObservable.add(()=>{this.onDragEndObservable.notifyObservers({})});this.attachedMesh=null,this.attachedNode=null,o?o.addToAxisCache(this._gizmoAxisCache):Ma.GizmoAxisPointerObserver(t,this._gizmoAxisCache)}_createUniformScaleMesh(){this._coloredMaterial=new $o("",this.gizmoLayer.utilityLayerScene),this._coloredMaterial.diffuseColor=ft.Gray(),this._hoverMaterial=new $o("",this.gizmoLayer.utilityLayerScene),this._hoverMaterial.diffuseColor=ft.Yellow(),this._disableMaterial=new $o("",this.gizmoLayer.utilityLayerScene),this._disableMaterial.diffuseColor=ft.Gray(),this._disableMaterial.alpha=.4;const t=new Fl(new ce(0,1,0),ft.Gray().scale(.5),this.gizmoLayer,this);t.updateGizmoRotationToMatchAttachedMesh=!1,t.uniformScaling=!0,this._uniformScalingMesh=dh("uniform",{type:1},t.gizmoLayer.utilityLayerScene),this._uniformScalingMesh.scaling.scaleInPlace(.01),this._uniformScalingMesh.visibility=0,this._octahedron=dh("",{type:1},t.gizmoLayer.utilityLayerScene),this._octahedron.scaling.scaleInPlace(.007),this._uniformScalingMesh.addChild(this._octahedron),t.setCustomMesh(this._uniformScalingMesh,!0);const n=this.gizmoLayer._getSharedGizmoLight();n.includedOnlyMeshes=n.includedOnlyMeshes.concat(this._octahedron);const o={gizmoMeshes:[this._octahedron,this._uniformScalingMesh],colliderMeshes:[this._octahedron,this._uniformScalingMesh],material:this._coloredMaterial,hoverMaterial:this._hoverMaterial,disableMaterial:this._disableMaterial,active:!1,dragBehavior:t.dragBehavior};return this.addToAxisCache(t._rootMesh,o),t}set updateGizmoRotationToMatchAttachedMesh(t){if(!t)gl.Warn("Setting updateGizmoRotationToMatchAttachedMesh = false on scaling gizmo is not supported.");else{this._updateGizmoRotationToMatchAttachedMesh=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.updateGizmoRotationToMatchAttachedMesh=t)}}get updateGizmoRotationToMatchAttachedMesh(){return this._updateGizmoRotationToMatchAttachedMesh}set anchorPoint(t){this._anchorPoint=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.anchorPoint=t)}get anchorPoint(){return this._anchorPoint}get customRotationQuaternion(){return this._customRotationQuaternion}set customRotationQuaternion(t){this._customRotationQuaternion=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.customRotationQuaternion=t)}set coordinatesMode(t){t==0&&gl.Warn("Setting coordinates Mode to world on scaling gizmo is not supported.");const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o.coordinatesMode=1}set snapDistance(t){this._snapDistance=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.snapDistance=t)}get snapDistance(){return this._snapDistance}set incrementalSnap(t){this._incrementalSnap=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.incrementalSnap=t)}get incrementalSnap(){return this._incrementalSnap}set scaleRatio(t){this._scaleRatio=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.scaleRatio=t)}get scaleRatio(){return this._scaleRatio}set sensitivity(t){this._sensitivity=t;const n=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const o of n)o&&(o.sensitivity=t)}get sensitivity(){return this._sensitivity}addToAxisCache(t,n){this._gizmoAxisCache.set(t,n)}getAxisCache(t){return this._gizmoAxisCache.get(t)}releaseDrag(){this.xGizmo.dragBehavior.releaseDrag(),this.yGizmo.dragBehavior.releaseDrag(),this.zGizmo.dragBehavior.releaseDrag(),this.uniformScaleGizmo.dragBehavior.releaseDrag()}dispose(){const t=[this.xGizmo,this.yGizmo,this.zGizmo,this.uniformScaleGizmo];for(const a of t)a&&a.dispose();for(const a of this._observables)this.gizmoLayer.utilityLayerScene.onPointerObservable.remove(a);this.onDragStartObservable.clear(),this.onDragObservable.clear(),this.onDragEndObservable.clear();const n=[this._uniformScalingMesh,this._octahedron];for(const a of n)a&&a.dispose();const o=[this._coloredMaterial,this._hoverMaterial,this._disableMaterial];for(const a of o)a&&a.dispose()}}class c2{get keepDepthUtilityLayer(){return this._defaultKeepDepthUtilityLayer}get utilityLayer(){return this._defaultUtilityLayer}get isHovered(){let t=!1;for(const n in this.gizmos){const o=this.gizmos[n];if(o&&o.isHovered){t=!0;break}}return t}get isDragging(){let t=!1;const n=[this.gizmos.positionGizmo,this.gizmos.rotationGizmo,this.gizmos.scaleGizmo,this.gizmos.boundingBoxGizmo];for(const o of n)o&&o.isDragging&&(t=!0);return t}set scaleRatio(t){this._scaleRatio=t;const n=[this.gizmos.positionGizmo,this.gizmos.rotationGizmo,this.gizmos.scaleGizmo];for(const o of n)o&&(o.scaleRatio=t)}get scaleRatio(){return this._scaleRatio}set coordinatesMode(t){this._coordinatesMode=t;const n=[this.gizmos.positionGizmo,this.gizmos.rotationGizmo,this.gizmos.scaleGizmo];for(const o of n)o&&(o.coordinatesMode=t)}get coordinatesMode(){return this._coordinatesMode}get attachedMesh(){return this._attachedMesh}get attachedNode(){return this._attachedNode}get additionalTransformNode(){return this._additionalTransformNode}constructor(t,n=1,o=wa.DefaultUtilityLayer,a=wa.DefaultKeepDepthUtilityLayer){this._scene=t,this.clearGizmoOnEmptyPointerEvent=!1,this.enableAutoPicking=!0,this.onAttachedToMeshObservable=new ln,this.onAttachedToNodeObservable=new ln,this._gizmosEnabled={positionGizmo:!1,rotationGizmo:!1,scaleGizmo:!1,boundingBoxGizmo:!1},this._pointerObservers=[],this._attachedMesh=null,this._attachedNode=null,this._boundingBoxColor=ft.FromHexString("#0984e3"),this._thickness=1,this._scaleRatio=1,this._coordinatesMode=1,this._gizmoAxisCache=new Map,this.boundingBoxDragBehavior=new s2,this.attachableMeshes=null,this.attachableNodes=null,this.usePointerToAttachGizmos=!0,this._defaultUtilityLayer=o,this._defaultKeepDepthUtilityLayer=a,this._defaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil=!1,this._thickness=n,this.gizmos={positionGizmo:null,rotationGizmo:null,scaleGizmo:null,boundingBoxGizmo:null};const s=this._attachToMeshPointerObserver(t),r=Ma.GizmoAxisPointerObserver(this._defaultUtilityLayer,this._gizmoAxisCache);this._pointerObservers=[s,r]}_attachToMeshPointerObserver(t){return t.onPointerObservable.add(o=>{if(this.usePointerToAttachGizmos&&o.type==il.POINTERDOWN)if(o.pickInfo&&o.pickInfo.pickedMesh){if(this.enableAutoPicking){let a=o.pickInfo.pickedMesh;if(this.attachableMeshes==null)for(;a&&a.parent!=null;)a=a.parent;else{let s=!1;for(const r of this.attachableMeshes)a&&(a==r||a.isDescendantOf(r))&&(a=r,s=!0);s||(a=null)}a instanceof zg?this._attachedMesh!=a&&this.attachToMesh(a):this.clearGizmoOnEmptyPointerEvent&&this.attachToMesh(null)}}else this.clearGizmoOnEmptyPointerEvent&&this.attachToMesh(null)})}attachToMesh(t){this._attachedMesh&&this._attachedMesh.removeBehavior(this.boundingBoxDragBehavior),this._attachedNode&&this._attachedNode.removeBehavior(this.boundingBoxDragBehavior),this._attachedMesh=t,this._attachedNode=null;for(const n in this.gizmos){const o=this.gizmos[n];o&&this._gizmosEnabled[n]&&(o.attachedMesh=t)}this.boundingBoxGizmoEnabled&&this._attachedMesh&&this._attachedMesh.addBehavior(this.boundingBoxDragBehavior),this.onAttachedToMeshObservable.notifyObservers(t)}attachToNode(t){this._attachedMesh&&this._attachedMesh.removeBehavior(this.boundingBoxDragBehavior),this._attachedNode&&this._attachedNode.removeBehavior(this.boundingBoxDragBehavior),this._attachedMesh=null,this._attachedNode=t;for(const n in this.gizmos){const o=this.gizmos[n];o&&this._gizmosEnabled[n]&&(o.attachedNode=t)}this.boundingBoxGizmoEnabled&&this._attachedNode&&this._attachedNode.addBehavior(this.boundingBoxDragBehavior),this.onAttachedToNodeObservable.notifyObservers(t)}set positionGizmoEnabled(t){t?(this.gizmos.positionGizmo||(this.gizmos.positionGizmo=new i2(this._defaultUtilityLayer,this._thickness,this)),this._attachedNode?this.gizmos.positionGizmo.attachedNode=this._attachedNode:this.gizmos.positionGizmo.attachedMesh=this._attachedMesh):this.gizmos.positionGizmo&&(this.gizmos.positionGizmo.attachedNode=null),this._gizmosEnabled.positionGizmo=t,this._setAdditionalTransformNode()}get positionGizmoEnabled(){return this._gizmosEnabled.positionGizmo}set rotationGizmoEnabled(t){t?(this.gizmos.rotationGizmo||(this.gizmos.rotationGizmo=new r2(this._defaultUtilityLayer,32,!1,this._thickness,this)),this._attachedNode?this.gizmos.rotationGizmo.attachedNode=this._attachedNode:this.gizmos.rotationGizmo.attachedMesh=this._attachedMesh):this.gizmos.rotationGizmo&&(this.gizmos.rotationGizmo.attachedNode=null),this._gizmosEnabled.rotationGizmo=t,this._setAdditionalTransformNode()}get rotationGizmoEnabled(){return this._gizmosEnabled.rotationGizmo}set scaleGizmoEnabled(t){t?(this.gizmos.scaleGizmo=this.gizmos.scaleGizmo||new l2(this._defaultUtilityLayer,this._thickness,this),this._attachedNode?this.gizmos.scaleGizmo.attachedNode=this._attachedNode:this.gizmos.scaleGizmo.attachedMesh=this._attachedMesh):this.gizmos.scaleGizmo&&(this.gizmos.scaleGizmo.attachedNode=null),this._gizmosEnabled.scaleGizmo=t,this._setAdditionalTransformNode()}get scaleGizmoEnabled(){return this._gizmosEnabled.scaleGizmo}set boundingBoxGizmoEnabled(t){t?(this.gizmos.boundingBoxGizmo=this.gizmos.boundingBoxGizmo||new Tg(this._boundingBoxColor,this._defaultKeepDepthUtilityLayer),this._attachedMesh?this.gizmos.boundingBoxGizmo.attachedMesh=this._attachedMesh:this.gizmos.boundingBoxGizmo.attachedNode=this._attachedNode,this._attachedMesh?(this._attachedMesh.removeBehavior(this.boundingBoxDragBehavior),this._attachedMesh.addBehavior(this.boundingBoxDragBehavior)):this._attachedNode&&(this._attachedNode.removeBehavior(this.boundingBoxDragBehavior),this._attachedNode.addBehavior(this.boundingBoxDragBehavior))):this.gizmos.boundingBoxGizmo&&(this._attachedMesh?this._attachedMesh.removeBehavior(this.boundingBoxDragBehavior):this._attachedNode&&this._attachedNode.removeBehavior(this.boundingBoxDragBehavior),this.gizmos.boundingBoxGizmo.attachedNode=null),this._gizmosEnabled.boundingBoxGizmo=t,this._setAdditionalTransformNode()}get boundingBoxGizmoEnabled(){return this._gizmosEnabled.boundingBoxGizmo}set additionalTransformNode(t){this._additionalTransformNode=t,this._setAdditionalTransformNode()}_setAdditionalTransformNode(){for(const t in this.gizmos){const n=this.gizmos[t];n&&this._gizmosEnabled[t]&&(n.additionalTransformNode=this._additionalTransformNode)}}addToAxisCache(t){t.size>0&&t.forEach((n,o)=>{this._gizmoAxisCache.set(o,n)})}releaseDrag(){const t=[this.gizmos.positionGizmo,this.gizmos.rotationGizmo,this.gizmos.scaleGizmo,this.gizmos.boundingBoxGizmo];for(const n of t)n?.releaseDrag()}dispose(){for(const t of this._pointerObservers)this._scene.onPointerObservable.remove(t);for(const t in this.gizmos){const n=this.gizmos[t];n&&n.dispose()}this._defaultKeepDepthUtilityLayer!==wa._DefaultKeepDepthUtilityLayer&&this._defaultKeepDepthUtilityLayer?.dispose(),this._defaultUtilityLayer!==wa._DefaultUtilityLayer&&this._defaultUtilityLayer?.dispose(),this.boundingBoxDragBehavior.detach(),this.onAttachedToMeshObservable.clear()}}class d2{get gpuFrameTimeCounter(){return this.engine.getGPUFrameTimeCounter()}get captureGPUFrameTime(){return this._captureGPUFrameTime}set captureGPUFrameTime(t){t!==this._captureGPUFrameTime&&(this._captureGPUFrameTime=t,this.engine.captureGPUFrameTime(t))}get shaderCompilationTimeCounter(){return this._shaderCompilationTime}get captureShaderCompilationTime(){return this._captureShaderCompilationTime}set captureShaderCompilationTime(t){t!==this._captureShaderCompilationTime&&(this._captureShaderCompilationTime=t,t?(this._onBeforeShaderCompilationObserver=this.engine.onBeforeShaderCompilationObservable.add(()=>{this._shaderCompilationTime.fetchNewFrame(),this._shaderCompilationTime.beginMonitoring()}),this._onAfterShaderCompilationObserver=this.engine.onAfterShaderCompilationObservable.add(()=>{this._shaderCompilationTime.endMonitoring()})):(this.engine.onBeforeShaderCompilationObservable.remove(this._onBeforeShaderCompilationObserver),this._onBeforeShaderCompilationObserver=null,this.engine.onAfterShaderCompilationObservable.remove(this._onAfterShaderCompilationObserver),this._onAfterShaderCompilationObserver=null))}constructor(t){this.engine=t,this._captureGPUFrameTime=!1,this._captureShaderCompilationTime=!1,this._shaderCompilationTime=new Mo,this._onBeginFrameObserver=null,this._onEndFrameObserver=null,this._onBeforeShaderCompilationObserver=null,this._onAfterShaderCompilationObserver=null}dispose(){this.engine.onBeginFrameObservable.remove(this._onBeginFrameObserver),this._onBeginFrameObserver=null,this.engine.onEndFrameObservable.remove(this._onEndFrameObserver),this._onEndFrameObserver=null,this.engine.onBeforeShaderCompilationObservable.remove(this._onBeforeShaderCompilationObserver),this._onBeforeShaderCompilationObserver=null,this.engine.onAfterShaderCompilationObservable.remove(this._onAfterShaderCompilationObserver),this._onAfterShaderCompilationObserver=null,this.engine=null}}class u2{get activeMeshesEvaluationTimeCounter(){return this._activeMeshesEvaluationTime}get captureActiveMeshesEvaluationTime(){return this._captureActiveMeshesEvaluationTime}set captureActiveMeshesEvaluationTime(t){t!==this._captureActiveMeshesEvaluationTime&&(this._captureActiveMeshesEvaluationTime=t,t?(this._onBeforeActiveMeshesEvaluationObserver=this.scene.onBeforeActiveMeshesEvaluationObservable.add(()=>{fn.StartPerformanceCounter("Active meshes evaluation"),this._activeMeshesEvaluationTime.beginMonitoring()}),this._onAfterActiveMeshesEvaluationObserver=this.scene.onAfterActiveMeshesEvaluationObservable.add(()=>{fn.EndPerformanceCounter("Active meshes evaluation"),this._activeMeshesEvaluationTime.endMonitoring(!1)})):(this.scene.onBeforeActiveMeshesEvaluationObservable.remove(this._onBeforeActiveMeshesEvaluationObserver),this._onBeforeActiveMeshesEvaluationObserver=null,this.scene.onAfterActiveMeshesEvaluationObservable.remove(this._onAfterActiveMeshesEvaluationObserver),this._onAfterActiveMeshesEvaluationObserver=null))}get renderTargetsRenderTimeCounter(){return this._renderTargetsRenderTime}get captureRenderTargetsRenderTime(){return this._captureRenderTargetsRenderTime}set captureRenderTargetsRenderTime(t){t!==this._captureRenderTargetsRenderTime&&(this._captureRenderTargetsRenderTime=t,t?(this._onBeforeRenderTargetsRenderObserver=this.scene.onBeforeRenderTargetsRenderObservable.add(()=>{fn.StartPerformanceCounter("Render targets rendering"),this._renderTargetsRenderTime.beginMonitoring()}),this._onAfterRenderTargetsRenderObserver=this.scene.onAfterRenderTargetsRenderObservable.add(()=>{fn.EndPerformanceCounter("Render targets rendering"),this._renderTargetsRenderTime.endMonitoring(!1)})):(this.scene.onBeforeRenderTargetsRenderObservable.remove(this._onBeforeRenderTargetsRenderObserver),this._onBeforeRenderTargetsRenderObserver=null,this.scene.onAfterRenderTargetsRenderObservable.remove(this._onAfterRenderTargetsRenderObserver),this._onAfterRenderTargetsRenderObserver=null))}get particlesRenderTimeCounter(){return this._particlesRenderTime}get captureParticlesRenderTime(){return this._captureParticlesRenderTime}set captureParticlesRenderTime(t){t!==this._captureParticlesRenderTime&&(this._captureParticlesRenderTime=t,t?(this._onBeforeParticlesRenderingObserver=this.scene.onBeforeParticlesRenderingObservable.add(()=>{fn.StartPerformanceCounter("Particles"),this._particlesRenderTime.beginMonitoring()}),this._onAfterParticlesRenderingObserver=this.scene.onAfterParticlesRenderingObservable.add(()=>{fn.EndPerformanceCounter("Particles"),this._particlesRenderTime.endMonitoring(!1)})):(this.scene.onBeforeParticlesRenderingObservable.remove(this._onBeforeParticlesRenderingObserver),this._onBeforeParticlesRenderingObserver=null,this.scene.onAfterParticlesRenderingObservable.remove(this._onAfterParticlesRenderingObserver),this._onAfterParticlesRenderingObserver=null))}get spritesRenderTimeCounter(){return this._spritesRenderTime}get captureSpritesRenderTime(){return this._captureSpritesRenderTime}set captureSpritesRenderTime(t){t!==this._captureSpritesRenderTime&&(this._captureSpritesRenderTime=t,this.scene.spriteManagers&&(t?(this._onBeforeSpritesRenderingObserver=this.scene.onBeforeSpritesRenderingObservable.add(()=>{fn.StartPerformanceCounter("Sprites"),this._spritesRenderTime.beginMonitoring()}),this._onAfterSpritesRenderingObserver=this.scene.onAfterSpritesRenderingObservable.add(()=>{fn.EndPerformanceCounter("Sprites"),this._spritesRenderTime.endMonitoring(!1)})):(this.scene.onBeforeSpritesRenderingObservable.remove(this._onBeforeSpritesRenderingObserver),this._onBeforeSpritesRenderingObserver=null,this.scene.onAfterSpritesRenderingObservable.remove(this._onAfterSpritesRenderingObserver),this._onAfterSpritesRenderingObserver=null)))}get physicsTimeCounter(){return this._physicsTime}get capturePhysicsTime(){return this._capturePhysicsTime}set capturePhysicsTime(t){t!==this._capturePhysicsTime&&this.scene.onBeforePhysicsObservable&&(this._capturePhysicsTime=t,t?(this._onBeforePhysicsObserver=this.scene.onBeforePhysicsObservable.add(()=>{fn.StartPerformanceCounter("Physics"),this._physicsTime.beginMonitoring()}),this._onAfterPhysicsObserver=this.scene.onAfterPhysicsObservable.add(()=>{fn.EndPerformanceCounter("Physics"),this._physicsTime.endMonitoring()})):(this.scene.onBeforePhysicsObservable.remove(this._onBeforePhysicsObserver),this._onBeforePhysicsObserver=null,this.scene.onAfterPhysicsObservable.remove(this._onAfterPhysicsObserver),this._onAfterPhysicsObserver=null))}get animationsTimeCounter(){return this._animationsTime}get captureAnimationsTime(){return this._captureAnimationsTime}set captureAnimationsTime(t){t!==this._captureAnimationsTime&&(this._captureAnimationsTime=t,t?this._onAfterAnimationsObserver=this.scene.onAfterAnimationsObservable.add(()=>{this._animationsTime.endMonitoring()}):(this.scene.onAfterAnimationsObservable.remove(this._onAfterAnimationsObserver),this._onAfterAnimationsObserver=null))}get frameTimeCounter(){return this._frameTime}get captureFrameTime(){return this._captureFrameTime}set captureFrameTime(t){this._captureFrameTime=t}get interFrameTimeCounter(){return this._interFrameTime}get captureInterFrameTime(){return this._captureInterFrameTime}set captureInterFrameTime(t){this._captureInterFrameTime=t}get renderTimeCounter(){return this._renderTime}get captureRenderTime(){return this._captureRenderTime}set captureRenderTime(t){t!==this._captureRenderTime&&(this._captureRenderTime=t,t?(this._onBeforeDrawPhaseObserver=this.scene.onBeforeDrawPhaseObservable.add(()=>{this._renderTime.beginMonitoring(),fn.StartPerformanceCounter("Main render")}),this._onAfterDrawPhaseObserver=this.scene.onAfterDrawPhaseObservable.add(()=>{this._renderTime.endMonitoring(!1),fn.EndPerformanceCounter("Main render")})):(this.scene.onBeforeDrawPhaseObservable.remove(this._onBeforeDrawPhaseObserver),this._onBeforeDrawPhaseObserver=null,this.scene.onAfterDrawPhaseObservable.remove(this._onAfterDrawPhaseObserver),this._onAfterDrawPhaseObserver=null))}get cameraRenderTimeCounter(){return this._cameraRenderTime}get captureCameraRenderTime(){return this._captureCameraRenderTime}set captureCameraRenderTime(t){t!==this._captureCameraRenderTime&&(this._captureCameraRenderTime=t,t?(this._onBeforeCameraRenderObserver=this.scene.onBeforeCameraRenderObservable.add(n=>{this._cameraRenderTime.beginMonitoring(),fn.StartPerformanceCounter(`Rendering camera ${n.name}`)}),this._onAfterCameraRenderObserver=this.scene.onAfterCameraRenderObservable.add(n=>{this._cameraRenderTime.endMonitoring(!1),fn.EndPerformanceCounter(`Rendering camera ${n.name}`)})):(this.scene.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver),this._onBeforeCameraRenderObserver=null,this.scene.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver),this._onAfterCameraRenderObserver=null))}get drawCallsCounter(){return this.scene.getEngine()._drawCalls}constructor(t){this.scene=t,this._captureActiveMeshesEvaluationTime=!1,this._activeMeshesEvaluationTime=new Mo,this._captureRenderTargetsRenderTime=!1,this._renderTargetsRenderTime=new Mo,this._captureFrameTime=!1,this._frameTime=new Mo,this._captureRenderTime=!1,this._renderTime=new Mo,this._captureInterFrameTime=!1,this._interFrameTime=new Mo,this._captureParticlesRenderTime=!1,this._particlesRenderTime=new Mo,this._captureSpritesRenderTime=!1,this._spritesRenderTime=new Mo,this._capturePhysicsTime=!1,this._physicsTime=new Mo,this._captureAnimationsTime=!1,this._animationsTime=new Mo,this._captureCameraRenderTime=!1,this._cameraRenderTime=new Mo,this._onBeforeActiveMeshesEvaluationObserver=null,this._onAfterActiveMeshesEvaluationObserver=null,this._onBeforeRenderTargetsRenderObserver=null,this._onAfterRenderTargetsRenderObserver=null,this._onAfterRenderObserver=null,this._onBeforeDrawPhaseObserver=null,this._onAfterDrawPhaseObserver=null,this._onBeforeAnimationsObserver=null,this._onBeforeParticlesRenderingObserver=null,this._onAfterParticlesRenderingObserver=null,this._onBeforeSpritesRenderingObserver=null,this._onAfterSpritesRenderingObserver=null,this._onBeforePhysicsObserver=null,this._onAfterPhysicsObserver=null,this._onAfterAnimationsObserver=null,this._onBeforeCameraRenderObserver=null,this._onAfterCameraRenderObserver=null,this._onBeforeAnimationsObserver=t.onBeforeAnimationsObservable.add(()=>{this._captureActiveMeshesEvaluationTime&&this._activeMeshesEvaluationTime.fetchNewFrame(),this._captureRenderTargetsRenderTime&&this._renderTargetsRenderTime.fetchNewFrame(),this._captureFrameTime&&(fn.StartPerformanceCounter("Scene rendering"),this._frameTime.beginMonitoring()),this._captureInterFrameTime&&this._interFrameTime.endMonitoring(),this._captureParticlesRenderTime&&this._particlesRenderTime.fetchNewFrame(),this._captureSpritesRenderTime&&this._spritesRenderTime.fetchNewFrame(),this._captureAnimationsTime&&this._animationsTime.beginMonitoring(),this._captureRenderTime&&this._renderTime.fetchNewFrame(),this._captureCameraRenderTime&&this._cameraRenderTime.fetchNewFrame(),this.scene.getEngine()._drawCalls.fetchNewFrame()}),this._onAfterRenderObserver=t.onAfterRenderObservable.add(()=>{this._captureFrameTime&&(fn.EndPerformanceCounter("Scene rendering"),this._frameTime.endMonitoring()),this._captureRenderTime&&this._renderTime.endMonitoring(!1),this._captureInterFrameTime&&this._interFrameTime.beginMonitoring(),this._captureActiveMeshesEvaluationTime&&this._activeMeshesEvaluationTime.endFrame(),this._captureRenderTargetsRenderTime&&this._renderTargetsRenderTime.endFrame(),this._captureParticlesRenderTime&&this._particlesRenderTime.endFrame(),this._captureSpritesRenderTime&&this._spritesRenderTime.endFrame(),this._captureRenderTime&&this._renderTime.endFrame(),this._captureCameraRenderTime&&this._cameraRenderTime.endFrame()})}dispose(){this.scene.onAfterRenderObservable.remove(this._onAfterRenderObserver),this._onAfterRenderObserver=null,this.scene.onBeforeActiveMeshesEvaluationObservable.remove(this._onBeforeActiveMeshesEvaluationObserver),this._onBeforeActiveMeshesEvaluationObserver=null,this.scene.onAfterActiveMeshesEvaluationObservable.remove(this._onAfterActiveMeshesEvaluationObserver),this._onAfterActiveMeshesEvaluationObserver=null,this.scene.onBeforeRenderTargetsRenderObservable.remove(this._onBeforeRenderTargetsRenderObserver),this._onBeforeRenderTargetsRenderObserver=null,this.scene.onAfterRenderTargetsRenderObservable.remove(this._onAfterRenderTargetsRenderObserver),this._onAfterRenderTargetsRenderObserver=null,this.scene.onBeforeAnimationsObservable.remove(this._onBeforeAnimationsObserver),this._onBeforeAnimationsObserver=null,this.scene.onBeforeParticlesRenderingObservable.remove(this._onBeforeParticlesRenderingObserver),this._onBeforeParticlesRenderingObserver=null,this.scene.onAfterParticlesRenderingObservable.remove(this._onAfterParticlesRenderingObserver),this._onAfterParticlesRenderingObserver=null,this._onBeforeSpritesRenderingObserver&&(this.scene.onBeforeSpritesRenderingObservable.remove(this._onBeforeSpritesRenderingObserver),this._onBeforeSpritesRenderingObserver=null),this._onAfterSpritesRenderingObserver&&(this.scene.onAfterSpritesRenderingObservable.remove(this._onAfterSpritesRenderingObserver),this._onAfterSpritesRenderingObserver=null),this.scene.onBeforeDrawPhaseObservable.remove(this._onBeforeDrawPhaseObserver),this._onBeforeDrawPhaseObserver=null,this.scene.onAfterDrawPhaseObservable.remove(this._onAfterDrawPhaseObserver),this._onAfterDrawPhaseObserver=null,this._onBeforePhysicsObserver&&(this.scene.onBeforePhysicsObservable.remove(this._onBeforePhysicsObserver),this._onBeforePhysicsObserver=null),this._onAfterPhysicsObserver&&(this.scene.onAfterPhysicsObservable.remove(this._onAfterPhysicsObserver),this._onAfterPhysicsObserver=null),this.scene.onAfterAnimationsObservable.remove(this._onAfterAnimationsObserver),this._onAfterAnimationsObserver=null,this.scene.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver),this._onBeforeCameraRenderObserver=null,this.scene.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver),this._onAfterCameraRenderObserver=null,this.scene=null}}const f2={true:"inset",item:"item-inset","item-thumbnail":"item-thumbnail-inset"},Fu={xs:2,sm:4,md:8,lg:16,xl:24},Ca=Ot({name:"QSeparator",props:{...Kn,spaced:[Boolean,String],inset:[Boolean,String],vertical:Boolean,color:String,size:String},setup(e){const t=wt(),n=Yn(e,t.proxy.$q),o=D(()=>e.vertical===!0?"vertical":"horizontal"),a=D(()=>` q-separator--${o.value}`),s=D(()=>e.inset!==!1?`${a.value}-${f2[e.inset]}`:""),r=D(()=>`q-separator${a.value}${s.value}`+(e.color!==void 0?` bg-${e.color}`:"")+(n.value===!0?" q-separator--dark":"")),i=D(()=>{const l={};if(e.size!==void 0&&(l[e.vertical===!0?"width":"height"]=e.size),e.spaced!==!1){const c=e.spaced===!0?`${Fu.md}px`:e.spaced in Fu?`${Fu[e.spaced]}px`:e.spaced,d=e.vertical===!0?["Left","Right"]:["Top","Bottom"];l[`margin${d[0]}`]=l[`margin${d[1]}`]=c}return l});return()=>ae("hr",{class:r.value,style:i.value,"aria-orientation":o.value})}});function xl(){if(window.getSelection!==void 0){const e=window.getSelection();e.empty!==void 0?e.empty():e.removeAllRanges!==void 0&&(e.removeAllRanges(),tg.is.mobile!==!0&&e.addRange(document.createRange()))}else document.selection!==void 0&&document.selection.empty()}const gm={target:{type:[Boolean,String,Element],default:!0},noParentEvent:Boolean},h2={...gm,contextMenu:Boolean};function ym({showing:e,avoidEmit:t,configureAnchorEl:n}){const{props:o,proxy:a,emit:s}=wt(),r=se(null);let i=null;function l(f){return r.value===null?!1:f===void 0||f.touches===void 0||f.touches.length<=1}const c={};n===void 0&&(Object.assign(c,{hide(f){a.hide(f)},toggle(f){a.toggle(f),f.qAnchorHandled=!0},toggleKey(f){td(f,13)===!0&&c.toggle(f)},contextClick(f){a.hide(f),xa(f),yn(()=>{a.show(f),f.qAnchorHandled=!0})},prevent:xa,mobileTouch(f){if(c.mobileCleanup(f),l(f)!==!0)return;a.hide(f),r.value.classList.add("non-selectable");const p=f.target;vo(c,"anchor",[[p,"touchmove","mobileCleanup","passive"],[p,"touchend","mobileCleanup","passive"],[p,"touchcancel","mobileCleanup","passive"],[r.value,"contextmenu","prevent","notPassive"]]),i=setTimeout(()=>{i=null,a.show(f),f.qAnchorHandled=!0},300)},mobileCleanup(f){r.value.classList.remove("non-selectable"),i!==null&&(clearTimeout(i),i=null),e.value===!0&&f!==void 0&&xl()}}),n=function(f=o.contextMenu){if(o.noParentEvent===!0||r.value===null)return;let p;f===!0?a.$q.platform.is.mobile===!0?p=[[r.value,"touchstart","mobileTouch","passive"]]:p=[[r.value,"mousedown","hide","passive"],[r.value,"contextmenu","contextClick","notPassive"]]:p=[[r.value,"click","toggle","passive"],[r.value,"keyup","toggleKey","passive"]],vo(c,"anchor",p)});function d(){ka(c,"anchor")}function u(f){for(r.value=f;r.value.classList.contains("q-anchor--skip");)r.value=r.value.parentNode;n()}function h(){if(o.target===!1||o.target===""||a.$el.parentNode===null)r.value=null;else if(o.target===!0)u(a.$el.parentNode);else{let f=o.target;if(typeof o.target=="string")try{f=document.querySelector(o.target)}catch{f=void 0}f!=null?(r.value=f.$el||f,n()):(r.value=null,console.error(`Anchor: target "${o.target}" not found`))}}return Te(()=>o.contextMenu,f=>{r.value!==null&&(d(),n(f))}),Te(()=>o.target,()=>{r.value!==null&&d(),h()}),Te(()=>o.noParentEvent,f=>{r.value!==null&&(f===!0?d():n())}),Fn(()=>{h(),t!==!0&&o.modelValue===!0&&r.value===null&&s("update:modelValue",!1)}),At(()=>{i!==null&&clearTimeout(i),d()}),{anchorEl:r,canShow:l,anchorEvents:c}}function bm(e,t){const n=se(null);let o;function a(i,l){const c=`${l!==void 0?"add":"remove"}EventListener`,d=l!==void 0?l:o;i!==window&&i[c]("scroll",d,Zo.passive),window[c]("scroll",d,Zo.passive),o=l}function s(){n.value!==null&&(a(n.value),n.value=null)}const r=Te(()=>e.noParentEvent,()=>{n.value!==null&&(s(),t())});return At(r),{localScrollTarget:n,unconfigureScrollTarget:s,changeScrollEvent:a}}const p0={modelValue:{type:Boolean,default:null},"onUpdate:modelValue":[Function,Array]},m0=["beforeShow","show","beforeHide","hide"];function v0({showing:e,canShow:t,hideOnRouteChange:n,handleShow:o,handleHide:a,processOnMount:s}){const r=wt(),{props:i,emit:l,proxy:c}=r;let d;function u(x){e.value===!0?p(x):h(x)}function h(x){if(i.disable===!0||x?.qAnchorHandled===!0||t!==void 0&&t(x)!==!0)return;const w=i["onUpdate:modelValue"]!==void 0;w===!0&&(l("update:modelValue",!0),d=x,yn(()=>{d===x&&(d=void 0)})),(i.modelValue===null||w===!1)&&f(x)}function f(x){e.value!==!0&&(e.value=!0,l("beforeShow",x),o!==void 0?o(x):l("show",x))}function p(x){if(i.disable===!0)return;const w=i["onUpdate:modelValue"]!==void 0;w===!0&&(l("update:modelValue",!1),d=x,yn(()=>{d===x&&(d=void 0)})),(i.modelValue===null||w===!1)&&m(x)}function m(x){e.value!==!1&&(e.value=!1,l("beforeHide",x),a!==void 0?a(x):l("hide",x))}function v(x){i.disable===!0&&x===!0?i["onUpdate:modelValue"]!==void 0&&l("update:modelValue",!1):x===!0!==e.value&&(x===!0?f:m)(d)}Te(()=>i.modelValue,v),n!==void 0&&ng(r)===!0&&Te(()=>c.$route.fullPath,()=>{n.value===!0&&e.value===!0&&p()}),Fn(()=>{v(i.modelValue)});const g={show:h,hide:p,toggle:u};return Object.assign(c,g),g}let Vs=[],_l=[];function xm(e){_l=_l.filter(t=>t!==e)}function p2(e){xm(e),_l.push(e)}function hh(e){xm(e),_l.length===0&&Vs.length!==0&&(Vs[Vs.length-1](),Vs=[])}function Cl(e){_l.length===0?e():Vs.push(e)}function m2(e){Vs=Vs.filter(t=>t!==e)}const jr=[];function v2(e){return jr.find(t=>t.contentEl!==null&&t.contentEl.contains(e))}function _m(e,t){do{if(e.$options.name==="QMenu"){if(e.hide(t),e.$props.separateClosePopup===!0)return vc(e)}else if(e.__qPortal===!0){const n=vc(e);return n?.$options.name==="QPopupProxy"?(e.hide(t),n):e}e=vc(e)}while(e!=null)}function g2(e,t,n){for(;n!==0&&e!==void 0&&e!==null;){if(e.__qPortal===!0){if(n--,e.$options.name==="QMenu"){e=_m(e,t);continue}e.hide(t)}e=vc(e)}}const y2=Ot({name:"QPortal",setup(e,{slots:t}){return()=>t.default()}});function b2(e){for(e=e.parent;e!=null;){if(e.type.name==="QGlobalDialog")return!0;if(e.type.name==="QDialog"||e.type.name==="QMenu")return!1;e=e.parent}return!1}function g0(e,t,n,o){const a=se(!1),s=se(!1);let r=null;const i={},l=o==="dialog"&&b2(e);function c(u){if(u===!0){hh(i),s.value=!0;return}s.value=!1,a.value===!1&&(l===!1&&r===null&&(r=og(!1,o)),a.value=!0,jr.push(e.proxy),p2(i))}function d(u){if(s.value=!1,u!==!0)return;hh(i),a.value=!1;const h=jr.indexOf(e.proxy);h!==-1&&jr.splice(h,1),r!==null&&(ag(r),r=null)}return Jp(()=>{d(!0)}),e.proxy.__qPortal=!0,nd(e.proxy,"contentEl",()=>t.value),{showPortal:c,hidePortal:d,portalIsActive:a,portalIsAccessible:s,renderPortal:()=>l===!0?n():a.value===!0?[ae(ml,{to:r},ae(y2,n))]:void 0}}const hl={transitionShow:{type:String,default:"fade"},transitionHide:{type:String,default:"fade"},transitionDuration:{type:[String,Number],default:300}};function y0(e,t=()=>{},n=()=>{}){return{transitionProps:D(()=>{const o=`q-transition--${e.transitionShow||t()}`,a=`q-transition--${e.transitionHide||n()}`;return{appear:!0,enterFromClass:`${o}-enter-from`,enterActiveClass:`${o}-enter-active`,enterToClass:`${o}-enter-to`,leaveFromClass:`${a}-leave-from`,leaveActiveClass:`${a}-leave-active`,leaveToClass:`${a}-leave-to`}}),transitionStyle:D(()=>`--q-transition-duration: ${e.transitionDuration}ms`)}}function Wr(){let e;const t=wt();function n(){e=void 0}return si(n),At(n),{removeTick:n,registerTick(o){e=o,yn(()=>{e===o&&(r0(t)===!1&&e(),e=void 0)})}}}function ti(){let e=null;const t=wt();function n(){e!==null&&(clearTimeout(e),e=null)}return si(n),At(n),{removeTimeout:n,registerTimeout(o,a){n(),r0(t)===!1&&(e=setTimeout(()=>{e=null,o()},a))}}}const js=[];let ni;function x2(e){ni=e.keyCode===27}function _2(){ni===!0&&(ni=!1)}function w2(e){ni===!0&&(ni=!1,td(e,27)===!0&&js[js.length-1](e))}function wm(e){window[e]("keydown",x2),window[e]("blur",_2),window[e]("keyup",w2),ni=!1}function Sm(e){pn.is.desktop===!0&&(js.push(e),js.length===1&&wm("addEventListener"))}function Oc(e){const t=js.indexOf(e);t!==-1&&(js.splice(t,1),js.length===0&&wm("removeEventListener"))}const Ws=[];function km(e){Ws[Ws.length-1](e)}function b0(e){pn.is.desktop===!0&&(Ws.push(e),Ws.length===1&&document.body.addEventListener("focusin",km))}function Ec(e){const t=Ws.indexOf(e);t!==-1&&(Ws.splice(t,1),Ws.length===0&&document.body.removeEventListener("focusin",km))}const{notPassiveCapture:qc}=Zo,Hs=[];function Pc(e){const t=e.target;if(t===void 0||t.nodeType===8||t.classList.contains("no-pointer-events")===!0)return;let n=jr.length-1;for(;n>=0;){const o=jr[n].$;if(o.type.name==="QTooltip"){n--;continue}if(o.type.name!=="QDialog")break;if(o.props.seamless!==!0)return;n--}for(let o=Hs.length-1;o>=0;o--){const a=Hs[o];if((a.anchorEl.value===null||a.anchorEl.value.contains(t)===!1)&&(t===document.body||a.innerRef.value!==null&&a.innerRef.value.contains(t)===!1))e.qClickOutside=!0,a.onClickOutside(e);else return}}function zm(e){Hs.push(e),Hs.length===1&&(document.addEventListener("mousedown",Pc,qc),document.addEventListener("touchstart",Pc,qc))}function $c(e){const t=Hs.findIndex(n=>n===e);t!==-1&&(Hs.splice(t,1),Hs.length===0&&(document.removeEventListener("mousedown",Pc,qc),document.removeEventListener("touchstart",Pc,qc)))}let ph,mh;function Ic(e){const t=e.split(" ");return t.length!==2?!1:["top","center","bottom"].includes(t[0])!==!0?(console.error("Anchor/Self position must start with one of top/center/bottom"),!1):["left","middle","right","start","end"].includes(t[1])!==!0?(console.error("Anchor/Self position must end with one of left/middle/right/start/end"),!1):!0}function Tm(e){return e?!(e.length!==2||typeof e[0]!="number"||typeof e[1]!="number"):!0}const If={"start#ltr":"left","start#rtl":"right","end#ltr":"right","end#rtl":"left"};["left","middle","right"].forEach(e=>{If[`${e}#ltr`]=e,If[`${e}#rtl`]=e});function Dc(e,t){const n=e.split(" ");return{vertical:n[0],horizontal:If[`${n[1]}#${t===!0?"rtl":"ltr"}`]}}function S2(e,t){let{top:n,left:o,right:a,bottom:s,width:r,height:i}=e.getBoundingClientRect();return t!==void 0&&(n-=t[1],o-=t[0],s+=t[1],a+=t[0],r+=t[0],i+=t[1]),{top:n,bottom:s,height:i,left:o,right:a,width:r,middle:o+(a-o)/2,center:n+(s-n)/2}}function k2(e,t,n){let{top:o,left:a}=e.getBoundingClientRect();return o+=t.top,a+=t.left,n!==void 0&&(o+=n[1],a+=n[0]),{top:o,bottom:o+1,height:1,left:a,right:a+1,width:1,middle:a,center:o}}function z2(e,t){return{top:0,center:t/2,bottom:t,left:0,middle:e/2,right:e}}function vh(e,t,n,o){return{top:e[n.vertical]-t[o.vertical],left:e[n.horizontal]-t[o.horizontal]}}function x0(e,t=0){if(e.targetEl===null||e.anchorEl===null||t>5)return;if(e.targetEl.offsetHeight===0||e.targetEl.offsetWidth===0){setTimeout(()=>{x0(e,t+1)},10);return}const{targetEl:n,offset:o,anchorEl:a,anchorOrigin:s,selfOrigin:r,absoluteOffset:i,fit:l,cover:c,maxHeight:d,maxWidth:u}=e;if(pn.is.ios===!0&&window.visualViewport!==void 0){const T=document.body.style,{offsetLeft:A,offsetTop:P}=window.visualViewport;A!==ph&&(T.setProperty("--q-pe-left",A+"px"),ph=A),P!==mh&&(T.setProperty("--q-pe-top",P+"px"),mh=P)}const{scrollLeft:h,scrollTop:f}=n,p=i===void 0?S2(a,c===!0?[0,0]:o):k2(a,i,o);Object.assign(n.style,{top:0,left:0,minWidth:null,minHeight:null,maxWidth:u,maxHeight:d,visibility:"visible"});const{offsetWidth:m,offsetHeight:v}=n,{elWidth:g,elHeight:x}=l===!0||c===!0?{elWidth:Math.max(p.width,m),elHeight:c===!0?Math.max(p.height,v):v}:{elWidth:m,elHeight:v};let w={maxWidth:u,maxHeight:d};(l===!0||c===!0)&&(w.minWidth=p.width+"px",c===!0&&(w.minHeight=p.height+"px")),Object.assign(n.style,w);const z=z2(g,x);let y=vh(p,z,s,r);if(i===void 0||o===void 0)Nu(y,p,z,s,r);else{const{top:T,left:A}=y;Nu(y,p,z,s,r);let P=!1;if(y.top!==T){P=!0;const _=2*o[1];p.center=p.top-=_,p.bottom-=_+2}if(y.left!==A){P=!0;const _=2*o[0];p.middle=p.left-=_,p.right-=_+2}P===!0&&(y=vh(p,z,s,r),Nu(y,p,z,s,r))}w={top:y.top+"px",left:y.left+"px"},y.maxHeight!==void 0&&(w.maxHeight=y.maxHeight+"px",p.height>y.maxHeight&&(w.minHeight=w.maxHeight)),y.maxWidth!==void 0&&(w.maxWidth=y.maxWidth+"px",p.width>y.maxWidth&&(w.minWidth=w.maxWidth)),Object.assign(n.style,w),n.scrollTop!==f&&(n.scrollTop=f),n.scrollLeft!==h&&(n.scrollLeft=h)}function Nu(e,t,n,o,a){const s=n.bottom,r=n.right,i=H1(),l=window.innerHeight-i,c=document.body.clientWidth;if(e.top<0||e.top+s>l)if(a.vertical==="center")e.top=t[o.vertical]>l/2?Math.max(0,l-s):0,e.maxHeight=Math.min(s,l);else if(t[o.vertical]>l/2){const d=Math.min(l,o.vertical==="center"?t.center:o.vertical===a.vertical?t.bottom:t.top);e.maxHeight=Math.min(s,d),e.top=Math.max(0,d-s)}else e.top=Math.max(0,o.vertical==="center"?t.center:o.vertical===a.vertical?t.top:t.bottom),e.maxHeight=Math.min(s,l-e.top);if(e.left<0||e.left+r>c)if(e.maxWidth=Math.min(r,c),a.horizontal==="middle")e.left=t[o.horizontal]>c/2?Math.max(0,c-r):0;else if(t[o.horizontal]>c/2){const d=Math.min(c,o.horizontal==="middle"?t.middle:o.horizontal===a.horizontal?t.right:t.left);e.maxWidth=Math.min(r,d),e.left=Math.max(0,d-e.maxWidth)}else e.left=Math.max(0,o.horizontal==="middle"?t.middle:o.horizontal===a.horizontal?t.left:t.right),e.maxWidth=Math.min(r,c-e.left)}const ta=Ot({name:"QMenu",inheritAttrs:!1,props:{...h2,...p0,...Kn,...hl,persistent:Boolean,autoClose:Boolean,separateClosePopup:Boolean,noEscDismiss:Boolean,noRouteDismiss:Boolean,noRefocus:Boolean,noFocus:Boolean,fit:Boolean,cover:Boolean,square:Boolean,anchor:{type:String,validator:Ic},self:{type:String,validator:Ic},offset:{type:Array,validator:Tm},scrollTarget:Qp,touchPosition:Boolean,maxHeight:{type:String,default:null},maxWidth:{type:String,default:null}},emits:[...m0,"click","escapeKey"],setup(e,{slots:t,emit:n,attrs:o}){let a=null,s,r,i;const l=wt(),{proxy:c}=l,{$q:d}=c,u=se(null),h=se(!1),f=D(()=>e.persistent!==!0&&e.noRouteDismiss!==!0),p=Yn(e,d),{registerTick:m,removeTick:v}=Wr(),{registerTimeout:g}=ti(),{transitionProps:x,transitionStyle:w}=y0(e),{localScrollTarget:z,changeScrollEvent:y,unconfigureScrollTarget:T}=bm(e,Q),{anchorEl:A,canShow:P}=ym({showing:h}),{hide:_}=v0({showing:h,canShow:P,handleShow:V,handleHide:j,hideOnRouteChange:f,processOnMount:!0}),{showPortal:C,hidePortal:M,renderPortal:b}=g0(l,u,me,"menu"),O={anchorEl:A,innerRef:u,onClickOutside(J){if(e.persistent!==!0&&h.value===!0)return _(J),(J.type==="touchstart"||J.target.classList.contains("q-dialog__backdrop"))&&$n(J),!0}},k=D(()=>Dc(e.anchor||(e.cover===!0?"center middle":"bottom start"),d.lang.rtl)),$=D(()=>e.cover===!0?k.value:Dc(e.self||"top start",d.lang.rtl)),I=D(()=>(e.square===!0?" q-menu--square":"")+(p.value===!0?" q-menu--dark q-dark":"")),X=D(()=>e.autoClose===!0?{onClick:ne}:{}),N=D(()=>h.value===!0&&e.persistent!==!0);Te(N,J=>{J===!0?(Sm(ee),zm(O)):(Oc(ee),$c(O))});function q(){Cl(()=>{let J=u.value;J&&J.contains(document.activeElement)!==!0&&(J=J.querySelector("[autofocus][tabindex], [data-autofocus][tabindex]")||J.querySelector("[autofocus] [tabindex], [data-autofocus] [tabindex]")||J.querySelector("[autofocus], [data-autofocus]")||J,J.focus({preventScroll:!0}))})}function V(J){if(a=e.noRefocus===!1?document.activeElement:null,b0(ie),C(),Q(),s=void 0,J!==void 0&&(e.touchPosition||e.contextMenu)){const re=er(J);if(re.left!==void 0){const{top:Be,left:Ue}=A.value.getBoundingClientRect();s={left:re.left-Ue,top:re.top-Be}}}r===void 0&&(r=Te(()=>d.screen.width+"|"+d.screen.height+"|"+e.self+"|"+e.anchor+"|"+d.lang.rtl,we)),e.noFocus!==!0&&document.activeElement.blur(),m(()=>{we(),e.noFocus!==!0&&q()}),g(()=>{d.platform.is.ios===!0&&(i=e.autoClose,u.value.click()),we(),C(!0),n("show",J)},e.transitionDuration)}function j(J){v(),M(),W(!0),a!==null&&(J===void 0||J.qClickOutside!==!0)&&(((J?.type.indexOf("key")===0?a.closest('[tabindex]:not([tabindex^="-"])'):void 0)||a).focus(),a=null),g(()=>{M(!0),n("hide",J)},e.transitionDuration)}function W(J){s=void 0,r!==void 0&&(r(),r=void 0),(J===!0||h.value===!0)&&(Ec(ie),T(),$c(O),Oc(ee)),J!==!0&&(a=null)}function Q(){(A.value!==null||e.scrollTarget!==void 0)&&(z.value=Zp(A.value,e.scrollTarget),y(z.value,we))}function ne(J){i!==!0?(_m(c,J),n("click",J)):i=!1}function ie(J){N.value===!0&&e.noFocus!==!0&&em(u.value,J.target)!==!0&&q()}function ee(J){e.noEscDismiss!==!0&&(n("escapeKey"),_(J))}function we(){x0({targetEl:u.value,offset:e.offset,anchorEl:A.value,anchorOrigin:k.value,selfOrigin:$.value,absoluteOffset:s,fit:e.fit,cover:e.cover,maxHeight:e.maxHeight,maxWidth:e.maxWidth})}function me(){return ae(Jr,x.value,()=>h.value===!0?ae("div",{role:"menu",...o,ref:u,tabindex:-1,class:["q-menu q-position-engine scroll"+I.value,o.class],style:[o.style,w.value],...X.value},Ft(t.default)):null)}return At(W),Object.assign(c,{focus:q,updatePosition:we}),b}}),wl=Ot({name:"QSpace",setup(){const e=ae("div",{class:"q-space"});return()=>e}}),gh=Ot({name:"QBar",props:{...Kn,dense:Boolean},setup(e,{slots:t}){const{proxy:{$q:n}}=wt(),o=Yn(e,n),a=D(()=>`q-bar row no-wrap items-center q-bar--${e.dense===!0?"dense":"standard"}  q-bar--${o.value===!0?"dark":"light"}`);return()=>ae("div",{class:a.value,role:"toolbar"},Ft(t.default))}}),Ke=Ot({name:"QTooltip",inheritAttrs:!1,props:{...gm,...p0,...hl,maxHeight:{type:String,default:null},maxWidth:{type:String,default:null},transitionShow:{...hl.transitionShow,default:"jump-down"},transitionHide:{...hl.transitionHide,default:"jump-up"},anchor:{type:String,default:"bottom middle",validator:Ic},self:{type:String,default:"top middle",validator:Ic},offset:{type:Array,default:()=>[14,14],validator:Tm},scrollTarget:Qp,delay:{type:Number,default:0},hideDelay:{type:Number,default:0},persistent:Boolean},emits:[...m0],setup(e,{slots:t,emit:n,attrs:o}){let a,s;const r=wt(),{proxy:{$q:i}}=r,l=se(null),c=se(!1),d=D(()=>Dc(e.anchor,i.lang.rtl)),u=D(()=>Dc(e.self,i.lang.rtl)),h=D(()=>e.persistent!==!0),{registerTick:f,removeTick:p}=Wr(),{registerTimeout:m}=ti(),{transitionProps:v,transitionStyle:g}=y0(e),{localScrollTarget:x,changeScrollEvent:w,unconfigureScrollTarget:z}=bm(e,V),{anchorEl:y,canShow:T,anchorEvents:A}=ym({showing:c,configureAnchorEl:q}),{show:P,hide:_}=v0({showing:c,canShow:T,handleShow:O,handleHide:k,hideOnRouteChange:h,processOnMount:!0});Object.assign(A,{delayShow:X,delayHide:N});const{showPortal:C,hidePortal:M,renderPortal:b}=g0(r,l,W,"tooltip");if(i.platform.is.mobile===!0){const Q={anchorEl:y,innerRef:l,onClickOutside(ie){return _(ie),ie.target.classList.contains("q-dialog__backdrop")&&$n(ie),!0}},ne=D(()=>e.modelValue===null&&e.persistent!==!0&&c.value===!0);Te(ne,ie=>{(ie===!0?zm:$c)(Q)}),At(()=>{$c(Q)})}function O(Q){C(),f(()=>{s=new MutationObserver(()=>I()),s.observe(l.value,{attributes:!1,childList:!0,characterData:!0,subtree:!0}),I(),V()}),a===void 0&&(a=Te(()=>i.screen.width+"|"+i.screen.height+"|"+e.self+"|"+e.anchor+"|"+i.lang.rtl,I)),m(()=>{C(!0),n("show",Q)},e.transitionDuration)}function k(Q){p(),M(),$(),m(()=>{M(!0),n("hide",Q)},e.transitionDuration)}function $(){s!==void 0&&(s.disconnect(),s=void 0),a!==void 0&&(a(),a=void 0),z(),ka(A,"tooltipTemp")}function I(){x0({targetEl:l.value,offset:e.offset,anchorEl:y.value,anchorOrigin:d.value,selfOrigin:u.value,maxHeight:e.maxHeight,maxWidth:e.maxWidth})}function X(Q){if(i.platform.is.mobile===!0){xl(),document.body.classList.add("non-selectable");const ne=y.value,ie=["touchmove","touchcancel","touchend","click"].map(ee=>[ne,ee,"delayHide","passiveCapture"]);vo(A,"tooltipTemp",ie)}m(()=>{P(Q)},e.delay)}function N(Q){i.platform.is.mobile===!0&&(ka(A,"tooltipTemp"),xl(),setTimeout(()=>{document.body.classList.remove("non-selectable")},10)),m(()=>{_(Q)},e.hideDelay)}function q(){if(e.noParentEvent===!0||y.value===null)return;const Q=i.platform.is.mobile===!0?[[y.value,"touchstart","delayShow","passive"]]:[[y.value,"mouseenter","delayShow","passive"],[y.value,"mouseleave","delayHide","passive"]];vo(A,"anchor",Q)}function V(){if(y.value!==null||e.scrollTarget!==void 0){x.value=Zp(y.value,e.scrollTarget);const Q=e.noParentEvent===!0?I:_;w(x.value,Q)}}function j(){return c.value===!0?ae("div",{...o,ref:l,class:["q-tooltip q-tooltip--style q-position-engine no-pointer-events",o.class],style:[o.style,g.value],role:"tooltip"},Ft(t.default)):null}function W(){return ae(Jr,v.value,j)}return At($),Object.assign(r.proxy,{updatePosition:I}),b}});let Gu,Gl=0;const Rn=new Array(256);for(let e=0;e<256;e++)Rn[e]=(e+256).toString(16).substring(1);const T2=(()=>{const e=typeof crypto<"u"?crypto:typeof window<"u"?window.crypto||window.msCrypto:void 0;if(e!==void 0){if(e.randomBytes!==void 0)return e.randomBytes;if(e.getRandomValues!==void 0)return t=>{const n=new Uint8Array(t);return e.getRandomValues(n),n}}return t=>{const n=[];for(let o=t;o>0;o--)n.push(Math.floor(Math.random()*256));return n}})(),yh=4096;function Df(){(Gu===void 0||Gl+16>yh)&&(Gl=0,Gu=T2(yh));const e=Array.prototype.slice.call(Gu,Gl,Gl+=16);return e[6]=e[6]&15|64,e[8]=e[8]&63|128,Rn[e[0]]+Rn[e[1]]+Rn[e[2]]+Rn[e[3]]+"-"+Rn[e[4]]+Rn[e[5]]+"-"+Rn[e[6]]+Rn[e[7]]+"-"+Rn[e[8]]+Rn[e[9]]+"-"+Rn[e[10]]+Rn[e[11]]+Rn[e[12]]+Rn[e[13]]+Rn[e[14]]+Rn[e[15]]}let M2=0;const C2=["click","keydown"],R2={icon:String,label:[Number,String],alert:[Boolean,String],alertIcon:String,name:{type:[Number,String],default:()=>`t_${M2++}`},noCaps:Boolean,tabindex:[String,Number],disable:Boolean,contentClass:String,ripple:{type:[Boolean,Object],default:!0}};function A2(e,t,n,o){const a=Rt(tm,ya);if(a===ya)return console.error("QTab/QRouteTab component needs to be child of QTabs"),ya;const{proxy:s}=wt(),r=se(null),i=se(null),l=se(null),c=D(()=>e.disable===!0||e.ripple===!1?!1:Object.assign({keyCodes:[13,32],early:!0},e.ripple===!0?{}:e.ripple)),d=D(()=>a.currentModel.value===e.name),u=D(()=>"q-tab relative-position self-stretch flex flex-center text-center"+(d.value===!0?" q-tab--active"+(a.tabProps.value.activeClass?" "+a.tabProps.value.activeClass:"")+(a.tabProps.value.activeColor?` text-${a.tabProps.value.activeColor}`:"")+(a.tabProps.value.activeBgColor?` bg-${a.tabProps.value.activeBgColor}`:""):" q-tab--inactive")+(e.icon&&e.label&&a.tabProps.value.inlineLabel===!1?" q-tab--full":"")+(e.noCaps===!0||a.tabProps.value.noCaps===!0?" q-tab--no-caps":"")+(e.disable===!0?" disabled":" q-focusable q-hoverable cursor-pointer")),h=D(()=>"q-tab__content self-stretch flex-center relative-position q-anchor--skip non-selectable "+(a.tabProps.value.inlineLabel===!0?"row no-wrap q-tab__content--inline":"column")+(e.contentClass!==void 0?` ${e.contentClass}`:"")),f=D(()=>e.disable===!0||a.hasFocus.value===!0||d.value===!1&&a.hasActiveTab.value===!0?-1:e.tabindex||0);function p(w,z){if(z!==!0&&w?.qAvoidFocus!==!0&&r.value?.focus(),e.disable!==!0){a.updateModel({name:e.name}),n("click",w);return}}function m(w){td(w,[13,32])?p(w,!0):nm(w)!==!0&&w.keyCode>=35&&w.keyCode<=40&&w.altKey!==!0&&w.metaKey!==!0&&a.onKbdNavigate(w.keyCode,s.$el)===!0&&$n(w),n("keydown",w)}function v(){const w=a.tabProps.value.narrowIndicator,z=[],y=ae("div",{ref:l,class:["q-tab__indicator",a.tabProps.value.indicatorClass]});e.icon!==void 0&&z.push(ae(Hn,{class:"q-tab__icon",name:e.icon})),e.label!==void 0&&z.push(ae("div",{class:"q-tab__label"},e.label)),e.alert!==!1&&z.push(e.alertIcon!==void 0?ae(Hn,{class:"q-tab__alert-icon",color:e.alert!==!0?e.alert:void 0,name:e.alertIcon}):ae("div",{class:"q-tab__alert"+(e.alert!==!0?` text-${e.alert}`:"")})),w===!0&&z.push(y);const T=[ae("div",{class:"q-focus-helper",tabindex:-1,ref:r}),ae("div",{class:h.value},ri(t.default,z))];return w===!1&&T.push(y),T}const g={name:D(()=>e.name),rootRef:i,tabIndicatorRef:l,routeData:o};At(()=>{a.unregisterTab(g)}),Fn(()=>{a.registerTab(g)});function x(w,z){const y={ref:i,class:u.value,tabindex:f.value,role:"tab","aria-selected":d.value===!0?"true":"false","aria-disabled":e.disable===!0?"true":void 0,onClick:p,onKeydown:m,...z};return je(ae(w,y,v()),[[sg,c.value]])}return{renderTab:x,$tabs:a}}const Xs=Ot({name:"QTab",props:R2,emits:C2,setup(e,{slots:t,emit:n}){const{renderTab:o}=A2(e,t,n);return()=>o("div")}});let Mm=!1;{const e=document.createElement("div");e.setAttribute("dir","rtl"),Object.assign(e.style,{width:"1px",height:"1px",overflow:"auto"});const t=document.createElement("div");Object.assign(t.style,{width:"1000px",height:"1px"}),document.body.appendChild(e),e.appendChild(t),e.scrollLeft=-1e3,Mm=e.scrollLeft>=0,e.remove()}function O2(e,t,n){const o=n===!0?["left","right"]:["top","bottom"];return`absolute-${t===!0?o[0]:o[1]}${e?` text-${e}`:""}`}const E2=["left","center","right","justify"],_0=Ot({name:"QTabs",props:{modelValue:[Number,String],align:{type:String,default:"center",validator:e=>E2.includes(e)},breakpoint:{type:[String,Number],default:600},vertical:Boolean,shrink:Boolean,stretch:Boolean,activeClass:String,activeColor:String,activeBgColor:String,indicatorColor:String,leftIcon:String,rightIcon:String,outsideArrows:Boolean,mobileArrows:Boolean,switchIndicator:Boolean,narrowIndicator:Boolean,inlineLabel:Boolean,noCaps:Boolean,dense:Boolean,contentClass:String,"onUpdate:modelValue":[Function,Array]},setup(e,{slots:t,emit:n}){const{proxy:o}=wt(),{$q:a}=o,{registerTick:s}=Wr(),{registerTick:r}=Wr(),{registerTick:i}=Wr(),{registerTimeout:l,removeTimeout:c}=ti(),{registerTimeout:d,removeTimeout:u}=ti(),h=se(null),f=se(null),p=se(e.modelValue),m=se(!1),v=se(!0),g=se(!1),x=se(!1),w=[],z=se(0),y=se(!1);let T=null,A=null,P;const _=D(()=>({activeClass:e.activeClass,activeColor:e.activeColor,activeBgColor:e.activeBgColor,indicatorClass:O2(e.indicatorColor,e.switchIndicator,e.vertical),narrowIndicator:e.narrowIndicator,inlineLabel:e.inlineLabel,noCaps:e.noCaps})),C=D(()=>{const de=z.value,he=p.value;for(let ue=0;ue<de;ue++)if(w[ue].name.value===he)return!0;return!1}),M=D(()=>`q-tabs__content--align-${m.value===!0?"left":x.value===!0?"justify":e.align}`),b=D(()=>`q-tabs row no-wrap items-center q-tabs--${m.value===!0?"":"not-"}scrollable q-tabs--${e.vertical===!0?"vertical":"horizontal"} q-tabs__arrows--${e.outsideArrows===!0?"outside":"inside"} q-tabs--mobile-with${e.mobileArrows===!0?"":"out"}-arrows`+(e.dense===!0?" q-tabs--dense":"")+(e.shrink===!0?" col-shrink":"")+(e.stretch===!0?" self-stretch":"")),O=D(()=>"q-tabs__content scroll--mobile row no-wrap items-center self-stretch hide-scrollbar relative-position "+M.value+(e.contentClass!==void 0?` ${e.contentClass}`:"")),k=D(()=>e.vertical===!0?{container:"height",content:"offsetHeight",scroll:"scrollHeight"}:{container:"width",content:"offsetWidth",scroll:"scrollWidth"}),$=D(()=>e.vertical!==!0&&a.lang.rtl===!0),I=D(()=>Mm===!1&&$.value===!0);Te($,W),Te(()=>e.modelValue,de=>{X({name:de,setCurrent:!0,skipEmit:!0})}),Te(()=>e.outsideArrows,N);function X({name:de,setCurrent:he,skipEmit:ue}){p.value!==de&&(ue!==!0&&e["onUpdate:modelValue"]!==void 0&&n("update:modelValue",de),(he===!0||e["onUpdate:modelValue"]===void 0)&&(V(p.value,de),p.value=de))}function N(){s(()=>{h.value&&q({width:h.value.offsetWidth,height:h.value.offsetHeight})})}function q(de){if(k.value===void 0||f.value===null)return;const he=de[k.value.container],ue=Math.min(f.value[k.value.scroll],Array.prototype.reduce.call(f.value.children,(ke,Ce)=>ke+(Ce[k.value.content]||0),0)),Ee=he>0&&ue>he;m.value=Ee,Ee===!0&&r(W),x.value=he<parseInt(e.breakpoint,10)}function V(de,he){const ue=de!=null&&de!==""?w.find(ke=>ke.name.value===de):null,Ee=he!=null&&he!==""?w.find(ke=>ke.name.value===he):null;if(Re===!0)Re=!1;else if(ue&&Ee){const ke=ue.tabIndicatorRef.value,Ce=Ee.tabIndicatorRef.value;T!==null&&(clearTimeout(T),T=null),ke.style.transition="none",ke.style.transform="none",Ce.style.transition="none",Ce.style.transform="none";const qe=ke.getBoundingClientRect(),at=Ce.getBoundingClientRect();Ce.style.transform=e.vertical===!0?`translate3d(0,${qe.top-at.top}px,0) scale3d(1,${at.height?qe.height/at.height:1},1)`:`translate3d(${qe.left-at.left}px,0,0) scale3d(${at.width?qe.width/at.width:1},1,1)`,i(()=>{T=setTimeout(()=>{T=null,Ce.style.transition="transform .25s cubic-bezier(.4, 0, .2, 1)",Ce.style.transform="none"},70)})}Ee&&m.value===!0&&j(Ee.rootRef.value)}function j(de){const{left:he,width:ue,top:Ee,height:ke}=f.value.getBoundingClientRect(),Ce=de.getBoundingClientRect();let qe=e.vertical===!0?Ce.top-Ee:Ce.left-he;if(qe<0){f.value[e.vertical===!0?"scrollTop":"scrollLeft"]+=Math.floor(qe),W();return}qe+=e.vertical===!0?Ce.height-ke:Ce.width-ue,qe>0&&(f.value[e.vertical===!0?"scrollTop":"scrollLeft"]+=Math.ceil(qe),W())}function W(){const de=f.value;if(de===null)return;const he=de.getBoundingClientRect(),ue=e.vertical===!0?de.scrollTop:Math.abs(de.scrollLeft);$.value===!0?(v.value=Math.ceil(ue+he.width)<de.scrollWidth-1,g.value=ue>0):(v.value=ue>0,g.value=e.vertical===!0?Math.ceil(ue+he.height)<de.scrollHeight:Math.ceil(ue+he.width)<de.scrollWidth)}function Q(de){A!==null&&clearInterval(A),A=setInterval(()=>{J(de)===!0&&ee()},5)}function ne(){Q(I.value===!0?Number.MAX_SAFE_INTEGER:0)}function ie(){Q(I.value===!0?0:Number.MAX_SAFE_INTEGER)}function ee(){A!==null&&(clearInterval(A),A=null)}function we(de,he){const ue=Array.prototype.filter.call(f.value.children,at=>at===he||at.matches&&at.matches(".q-tab.q-focusable")===!0),Ee=ue.length;if(Ee===0)return;if(de===36)return j(ue[0]),ue[0].focus(),!0;if(de===35)return j(ue[Ee-1]),ue[Ee-1].focus(),!0;const ke=de===(e.vertical===!0?38:37),Ce=de===(e.vertical===!0?40:39),qe=ke===!0?-1:Ce===!0?1:void 0;if(qe!==void 0){const at=$.value===!0?-1:1,mt=ue.indexOf(he)+qe*at;return mt>=0&&mt<Ee&&(j(ue[mt]),ue[mt].focus({preventScroll:!0})),!0}}const me=D(()=>I.value===!0?{get:de=>Math.abs(de.scrollLeft),set:(de,he)=>{de.scrollLeft=-he}}:e.vertical===!0?{get:de=>de.scrollTop,set:(de,he)=>{de.scrollTop=he}}:{get:de=>de.scrollLeft,set:(de,he)=>{de.scrollLeft=he}});function J(de){const he=f.value,{get:ue,set:Ee}=me.value;let ke=!1,Ce=ue(he);const qe=de<Ce?-1:1;return Ce+=qe*5,Ce<0?(ke=!0,Ce=0):(qe===-1&&Ce<=de||qe===1&&Ce>=de)&&(ke=!0,Ce=de),Ee(he,Ce),W(),ke}function re(de,he){for(const ue in de)if(de[ue]!==he[ue])return!1;return!0}function Be(){let de=null,he={matchedLen:0,queryDiff:9999,hrefLen:0};const ue=w.filter(qe=>qe.routeData?.hasRouterLink.value===!0),{hash:Ee,query:ke}=o.$route,Ce=Object.keys(ke).length;for(const qe of ue){const at=qe.routeData.exact.value===!0;if(qe.routeData[at===!0?"linkIsExactActive":"linkIsActive"].value!==!0)continue;const{hash:mt,query:dt,matched:st,href:fe}=qe.routeData.resolvedLink.value,Oe=Object.keys(dt).length;if(at===!0){if(mt!==Ee||Oe!==Ce||re(ke,dt)===!1)continue;de=qe.name.value;break}if(mt!==""&&mt!==Ee||Oe!==0&&re(dt,ke)===!1)continue;const De={matchedLen:st.length,queryDiff:Ce-Oe,hrefLen:fe.length-mt.length};if(De.matchedLen>he.matchedLen){de=qe.name.value,he=De;continue}else if(De.matchedLen!==he.matchedLen)continue;if(De.queryDiff<he.queryDiff)de=qe.name.value,he=De;else if(De.queryDiff!==he.queryDiff)continue;De.hrefLen>he.hrefLen&&(de=qe.name.value,he=De)}if(de===null&&w.some(qe=>qe.routeData===void 0&&qe.name.value===p.value)===!0){Re=!1;return}X({name:de,setCurrent:!0})}function Ue(de){if(c(),y.value!==!0&&h.value!==null&&de.target&&typeof de.target.closest=="function"){const he=de.target.closest(".q-tab");he&&h.value.contains(he)===!0&&(y.value=!0,m.value===!0&&j(he))}}function Qe(){l(()=>{y.value=!1},30)}function We(){pe.avoidRouteWatcher===!1?d(Be):u()}function Ae(){if(P===void 0){const de=Te(()=>o.$route.fullPath,We);P=()=>{de(),P=void 0}}}function L(de){w.push(de),z.value++,N(),de.routeData===void 0||o.$route===void 0?d(()=>{if(m.value===!0){const he=p.value,ue=he!=null&&he!==""?w.find(Ee=>Ee.name.value===he):null;ue&&j(ue.rootRef.value)}}):(Ae(),de.routeData.hasRouterLink.value===!0&&We())}function le(de){w.splice(w.indexOf(de),1),z.value--,N(),P!==void 0&&de.routeData!==void 0&&(w.every(he=>he.routeData===void 0)===!0&&P(),We())}const pe={currentModel:p,tabProps:_,hasFocus:y,hasActiveTab:C,registerTab:L,unregisterTab:le,verifyRouteModel:We,updateModel:X,onKbdNavigate:we,avoidRouteWatcher:!1};Wa(tm,pe);function be(){T!==null&&clearTimeout(T),ee(),P?.()}let He,Re;return At(be),si(()=>{He=P!==void 0,be()}),od(()=>{He===!0&&(Ae(),Re=!0,We()),N()}),()=>ae("div",{ref:h,class:b.value,role:"tablist",onFocusin:Ue,onFocusout:Qe},[ae(Ef,{onResize:q}),ae("div",{ref:f,class:O.value,onScroll:W},Ft(t.default)),ae(Hn,{class:"q-tabs__arrow q-tabs__arrow--left absolute q-tab__icon"+(v.value===!0?"":" q-tabs__arrow--faded"),name:e.leftIcon||a.iconSet.tabs[e.vertical===!0?"up":"left"],onMousedownPassive:ne,onTouchstartPassive:ne,onMouseupPassive:ee,onMouseleavePassive:ee,onTouchendPassive:ee}),ae(Hn,{class:"q-tabs__arrow q-tabs__arrow--right absolute q-tab__icon"+(g.value===!0?"":" q-tabs__arrow--faded"),name:e.rightIcon||a.iconSet.tabs[e.vertical===!0?"down":"right"],onMousedownPassive:ie,onTouchstartPassive:ie,onMouseupPassive:ee,onMouseleavePassive:ee,onTouchendPassive:ee})])}});function q2(e){return e??null}function bh(e,t){return e??(t===!0?`f_${Df()}`:null)}function P2({getValue:e,required:t=!0}={}){if(rg.value===!0){const n=e!==void 0?se(q2(e())):se(null);return t===!0&&n.value===null&&Fn(()=>{n.value=`f_${Df()}`}),e!==void 0&&Te(e,o=>{n.value=bh(o,t)}),n}return e!==void 0?D(()=>bh(e(),t)):se(`f_${Df()}`)}const xh=/^on[A-Z]/;function $2(){const{attrs:e,vnode:t}=wt(),n={listeners:se({}),attributes:se({})};function o(){const a={},s={};for(const r in e)r!=="class"&&r!=="style"&&xh.test(r)===!1&&(a[r]=e[r]);for(const r in t.props)xh.test(r)===!0&&(s[r]=t.props[r]);n.attributes.value=a,n.listeners.value=s}return ig(o),o(),n}function I2({validate:e,resetValidation:t,requiresQForm:n}){const o=Rt(om,!1);if(o!==!1){const{props:a,proxy:s}=wt();Object.assign(s,{validate:e,resetValidation:t}),Te(()=>a.disable,r=>{r===!0?(typeof t=="function"&&t(),o.unbindComponent(s)):o.bindComponent(s)}),Fn(()=>{a.disable!==!0&&o.bindComponent(s)}),At(()=>{a.disable!==!0&&o.unbindComponent(s)})}else n===!0&&console.error("Parent QForm not found on useFormChild()!")}const _h=/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/,wh=/^#[0-9a-fA-F]{4}([0-9a-fA-F]{4})?$/,Sh=/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,Vl=/^rgb\(((0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),){2}(0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5])\)$/,Ul=/^rgba\(((0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),){2}(0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),(0|0\.[0-9]+[1-9]|0\.[1-9]+|1)\)$/,Vu={date:e=>/^-?[\d]+\/[0-1]\d\/[0-3]\d$/.test(e),time:e=>/^([0-1]?\d|2[0-3]):[0-5]\d$/.test(e),fulltime:e=>/^([0-1]?\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(e),timeOrFulltime:e=>/^([0-1]?\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(e),email:e=>/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e),hexColor:e=>_h.test(e),hexaColor:e=>wh.test(e),hexOrHexaColor:e=>Sh.test(e),rgbColor:e=>Vl.test(e),rgbaColor:e=>Ul.test(e),rgbOrRgbaColor:e=>Vl.test(e)||Ul.test(e),hexOrRgbColor:e=>_h.test(e)||Vl.test(e),hexaOrRgbaColor:e=>wh.test(e)||Ul.test(e),anyColor:e=>Sh.test(e)||Vl.test(e)||Ul.test(e)},D2=[!0,!1,"ondemand"],B2={modelValue:{},error:{type:Boolean,default:null},errorMessage:String,noErrorIcon:Boolean,rules:Array,reactiveRules:Boolean,lazyRules:{type:[Boolean,String],default:!1,validator:e=>D2.includes(e)}};function F2(e,t){const{props:n,proxy:o}=wt(),a=se(!1),s=se(null),r=se(!1);I2({validate:m,resetValidation:p});let i=0,l;const c=D(()=>n.rules!==void 0&&n.rules!==null&&n.rules.length!==0),d=D(()=>n.disable!==!0&&c.value===!0&&t.value===!1),u=D(()=>n.error===!0||a.value===!0),h=D(()=>typeof n.errorMessage=="string"&&n.errorMessage.length!==0?n.errorMessage:s.value);Te(()=>n.modelValue,()=>{r.value=!0,d.value===!0&&n.lazyRules===!1&&v()});function f(){n.lazyRules!=="ondemand"&&d.value===!0&&r.value===!0&&v()}Te(()=>n.reactiveRules,g=>{g===!0?l===void 0&&(l=Te(()=>n.rules,f,{immediate:!0,deep:!0})):l!==void 0&&(l(),l=void 0)},{immediate:!0}),Te(()=>n.lazyRules,f),Te(e,g=>{g===!0?r.value=!0:d.value===!0&&n.lazyRules!=="ondemand"&&v()});function p(){i++,t.value=!1,r.value=!1,a.value=!1,s.value=null,v.cancel()}function m(g=n.modelValue){if(n.disable===!0||c.value===!1)return!0;const x=++i,w=t.value!==!0?()=>{r.value=!0}:()=>{},z=(T,A)=>{T===!0&&w(),a.value=T,s.value=A||null,t.value=!1},y=[];for(let T=0;T<n.rules.length;T++){const A=n.rules[T];let P;if(typeof A=="function"?P=A(g,Vu):typeof A=="string"&&Vu[A]!==void 0&&(P=Vu[A](g)),P===!1||typeof P=="string")return z(!0,P),!1;P!==!0&&P!==void 0&&y.push(P)}return y.length===0?(z(!1),!0):(t.value=!0,Promise.all(y).then(T=>{if(T===void 0||Array.isArray(T)===!1||T.length===0)return x===i&&z(!1),!0;const A=T.find(P=>P===!1||typeof P=="string");return x===i&&z(A!==void 0,A),A===void 0},T=>(x===i&&(console.error(T),z(!0)),!1)))}const v=am(m,0);return At(()=>{l?.(),v.cancel()}),Object.assign(o,{resetValidation:p,validate:m}),nd(o,"hasError",()=>u.value),{isDirtyModel:r,hasRules:c,hasError:u,errorMessage:h,validate:m,resetValidation:p}}function Bf(e){return e!=null&&(""+e).length!==0}const N2={...Kn,...B2,label:String,stackLabel:Boolean,hint:String,hideHint:Boolean,prefix:String,suffix:String,labelColor:String,color:String,bgColor:String,filled:Boolean,outlined:Boolean,borderless:Boolean,standout:[Boolean,String],square:Boolean,loading:Boolean,labelSlot:Boolean,bottomSlots:Boolean,hideBottomSpace:Boolean,rounded:Boolean,dense:Boolean,itemAligned:Boolean,counter:Boolean,clearable:Boolean,clearIcon:String,disable:Boolean,readonly:Boolean,autofocus:Boolean,for:String},G2={...N2,maxlength:[Number,String]},V2=["update:modelValue","clear","focus","blur"];function U2({requiredForAttr:e=!0,tagProp:t,changeEvent:n=!1}={}){const{props:o,proxy:a}=wt(),s=Yn(o,a.$q),r=P2({required:e,getValue:()=>o.for});return{requiredForAttr:e,changeEvent:n,tag:t===!0?D(()=>o.tag):{value:"label"},isDark:s,editable:D(()=>o.disable!==!0&&o.readonly!==!0),innerLoading:se(!1),focused:se(!1),hasPopupOpen:!1,splitAttrs:$2(),targetUid:r,rootRef:se(null),targetRef:se(null),controlRef:se(null)}}function L2(e){const{props:t,emit:n,slots:o,attrs:a,proxy:s}=wt(),{$q:r}=s;let i=null;e.hasValue===void 0&&(e.hasValue=D(()=>Bf(t.modelValue))),e.emitValue===void 0&&(e.emitValue=N=>{n("update:modelValue",N)}),e.controlEvents===void 0&&(e.controlEvents={onFocusin:_,onFocusout:C}),Object.assign(e,{clearValue:M,onControlFocusin:_,onControlFocusout:C,focus:A}),e.computedCounter===void 0&&(e.computedCounter=D(()=>{if(t.counter!==!1){const N=typeof t.modelValue=="string"||typeof t.modelValue=="number"?(""+t.modelValue).length:Array.isArray(t.modelValue)===!0?t.modelValue.length:0,q=t.maxlength!==void 0?t.maxlength:t.maxValues;return N+(q!==void 0?" / "+q:"")}}));const{isDirtyModel:l,hasRules:c,hasError:d,errorMessage:u,resetValidation:h}=F2(e.focused,e.innerLoading),f=e.floatingLabel!==void 0?D(()=>t.stackLabel===!0||e.focused.value===!0||e.floatingLabel.value===!0):D(()=>t.stackLabel===!0||e.focused.value===!0||e.hasValue.value===!0),p=D(()=>t.bottomSlots===!0||t.hint!==void 0||c.value===!0||t.counter===!0||t.error!==null),m=D(()=>t.filled===!0?"filled":t.outlined===!0?"outlined":t.borderless===!0?"borderless":t.standout?"standout":"standard"),v=D(()=>`q-field row no-wrap items-start q-field--${m.value}`+(e.fieldClass!==void 0?` ${e.fieldClass.value}`:"")+(t.rounded===!0?" q-field--rounded":"")+(t.square===!0?" q-field--square":"")+(f.value===!0?" q-field--float":"")+(x.value===!0?" q-field--labeled":"")+(t.dense===!0?" q-field--dense":"")+(t.itemAligned===!0?" q-field--item-aligned q-item-type":"")+(e.isDark.value===!0?" q-field--dark":"")+(e.getControl===void 0?" q-field--auto-height":"")+(e.focused.value===!0?" q-field--focused":"")+(d.value===!0?" q-field--error":"")+(d.value===!0||e.focused.value===!0?" q-field--highlighted":"")+(t.hideBottomSpace!==!0&&p.value===!0?" q-field--with-bottom":"")+(t.disable===!0?" q-field--disabled":t.readonly===!0?" q-field--readonly":"")),g=D(()=>"q-field__control relative-position row no-wrap"+(t.bgColor!==void 0?` bg-${t.bgColor}`:"")+(d.value===!0?" text-negative":typeof t.standout=="string"&&t.standout.length!==0&&e.focused.value===!0?` ${t.standout}`:t.color!==void 0?` text-${t.color}`:"")),x=D(()=>t.labelSlot===!0||t.label!==void 0),w=D(()=>"q-field__label no-pointer-events absolute ellipsis"+(t.labelColor!==void 0&&d.value!==!0?` text-${t.labelColor}`:"")),z=D(()=>({id:e.targetUid.value,editable:e.editable.value,focused:e.focused.value,floatingLabel:f.value,modelValue:t.modelValue,emitValue:e.emitValue})),y=D(()=>{const N={};return e.targetUid.value&&(N.for=e.targetUid.value),t.disable===!0&&(N["aria-disabled"]="true"),N});function T(){const N=document.activeElement;let q=e.targetRef?.value;q&&(N===null||N.id!==e.targetUid.value)&&(q.hasAttribute("tabindex")===!0||(q=q.querySelector("[tabindex]")),q!==N&&q?.focus({preventScroll:!0}))}function A(){Cl(T)}function P(){m2(T);const N=document.activeElement;N!==null&&e.rootRef.value.contains(N)&&N.blur()}function _(N){i!==null&&(clearTimeout(i),i=null),e.editable.value===!0&&e.focused.value===!1&&(e.focused.value=!0,n("focus",N))}function C(N,q){i!==null&&clearTimeout(i),i=setTimeout(()=>{i=null,!(document.hasFocus()===!0&&(e.hasPopupOpen===!0||e.controlRef===void 0||e.controlRef.value===null||e.controlRef.value.contains(document.activeElement)!==!1))&&(e.focused.value===!0&&(e.focused.value=!1,n("blur",N)),q?.())})}function M(N){$n(N),r.platform.is.mobile!==!0?(e.targetRef?.value||e.rootRef.value).focus():e.rootRef.value.contains(document.activeElement)===!0&&document.activeElement.blur(),t.type==="file"&&(e.inputRef.value.value=null),n("update:modelValue",null),e.changeEvent===!0&&n("change",null),n("clear",t.modelValue),yn(()=>{const q=l.value;h(),l.value=q})}function b(N){[13,32].includes(N.keyCode)&&M(N)}function O(){const N=[];return o.prepend!==void 0&&N.push(ae("div",{class:"q-field__prepend q-field__marginal row no-wrap items-center",key:"prepend",onClick:xa},o.prepend())),N.push(ae("div",{class:"q-field__control-container col relative-position row no-wrap q-anchor--skip"},k())),d.value===!0&&t.noErrorIcon===!1&&N.push(I("error",[ae(Hn,{name:r.iconSet.field.error,color:"negative"})])),t.loading===!0||e.innerLoading.value===!0?N.push(I("inner-loading-append",o.loading!==void 0?o.loading():[ae(lg,{color:t.color})])):t.clearable===!0&&e.hasValue.value===!0&&e.editable.value===!0&&N.push(I("inner-clearable-append",[ae(Hn,{class:"q-field__focusable-action",name:t.clearIcon||r.iconSet.field.clear,tabindex:0,role:"button","aria-hidden":"false","aria-label":r.lang.label.clear,onKeyup:b,onClick:M})])),o.append!==void 0&&N.push(ae("div",{class:"q-field__append q-field__marginal row no-wrap items-center",key:"append",onClick:xa},o.append())),e.getInnerAppend!==void 0&&N.push(I("inner-append",e.getInnerAppend())),e.getControlChild!==void 0&&N.push(e.getControlChild()),N}function k(){const N=[];return t.prefix!==void 0&&t.prefix!==null&&N.push(ae("div",{class:"q-field__prefix no-pointer-events row items-center"},t.prefix)),e.getShadowControl!==void 0&&e.hasShadow.value===!0&&N.push(e.getShadowControl()),e.getControl!==void 0?N.push(e.getControl()):o.rawControl!==void 0?N.push(o.rawControl()):o.control!==void 0&&N.push(ae("div",{ref:e.targetRef,class:"q-field__native row",tabindex:-1,...e.splitAttrs.attributes.value,"data-autofocus":t.autofocus===!0||void 0},o.control(z.value))),x.value===!0&&N.push(ae("div",{class:w.value},Ft(o.label,t.label))),t.suffix!==void 0&&t.suffix!==null&&N.push(ae("div",{class:"q-field__suffix no-pointer-events row items-center"},t.suffix)),N.concat(Ft(o.default))}function $(){let N,q;d.value===!0?u.value!==null?(N=[ae("div",{role:"alert"},u.value)],q=`q--slot-error-${u.value}`):(N=Ft(o.error),q="q--slot-error"):(t.hideHint!==!0||e.focused.value===!0)&&(t.hint!==void 0?(N=[ae("div",t.hint)],q=`q--slot-hint-${t.hint}`):(N=Ft(o.hint),q="q--slot-hint"));const V=t.counter===!0||o.counter!==void 0;if(t.hideBottomSpace===!0&&V===!1&&N===void 0)return;const j=ae("div",{key:q,class:"q-field__messages col"},N);return ae("div",{class:"q-field__bottom row items-start q-field__bottom--"+(t.hideBottomSpace!==!0?"animated":"stale"),onClick:xa},[t.hideBottomSpace===!0?j:ae(Jr,{name:"q-transition--field-message"},()=>j),V===!0?ae("div",{class:"q-field__counter"},o.counter!==void 0?o.counter():e.computedCounter.value):null])}function I(N,q){return q===null?null:ae("div",{key:N,class:"q-field__append q-field__marginal row no-wrap items-center q-anchor--skip"},q)}let X=!1;return si(()=>{X=!0}),od(()=>{X===!0&&t.autofocus===!0&&s.focus()}),t.autofocus===!0&&Fn(()=>{s.focus()}),At(()=>{i!==null&&clearTimeout(i)}),Object.assign(s,{focus:A,blur:P}),function(){const q=e.getControl===void 0&&o.control===void 0?{...e.splitAttrs.attributes.value,"data-autofocus":t.autofocus===!0||void 0,...y.value}:y.value;return ae(e.tag.value,{ref:e.rootRef,class:[v.value,a.class],style:a.style,...q},[o.before!==void 0?ae("div",{class:"q-field__before q-field__marginal row no-wrap items-center",onClick:xa},o.before()):null,ae("div",{class:"q-field__inner relative-position col self-stretch"},[ae("div",{ref:e.controlRef,class:g.value,tabindex:-1,...e.controlEvents},O()),p.value===!0?$():null]),o.after!==void 0?ae("div",{class:"q-field__after q-field__marginal row no-wrap items-center",onClick:xa},o.after()):null])}}const kh={date:"####/##/##",datetime:"####/##/## ##:##",time:"##:##",fulltime:"##:##:##",phone:"(###) ### - ####",card:"#### #### #### ####"},Bc={"#":{pattern:"[\\d]",negate:"[^\\d]"},S:{pattern:"[a-zA-Z]",negate:"[^a-zA-Z]"},N:{pattern:"[0-9a-zA-Z]",negate:"[^0-9a-zA-Z]"},A:{pattern:"[a-zA-Z]",negate:"[^a-zA-Z]",transform:e=>e.toLocaleUpperCase()},a:{pattern:"[a-zA-Z]",negate:"[^a-zA-Z]",transform:e=>e.toLocaleLowerCase()},X:{pattern:"[0-9a-zA-Z]",negate:"[^0-9a-zA-Z]",transform:e=>e.toLocaleUpperCase()},x:{pattern:"[0-9a-zA-Z]",negate:"[^0-9a-zA-Z]",transform:e=>e.toLocaleLowerCase()}},Cm=Object.keys(Bc);Cm.forEach(e=>{Bc[e].regex=new RegExp(Bc[e].pattern)});const j2=new RegExp("\\\\([^.*+?^${}()|([\\]])|([.*+?^${}()|[\\]])|(["+Cm.join("")+"])|(.)","g"),zh=/[.*+?^${}()|[\]\\]/g,un="",W2={mask:String,reverseFillMask:Boolean,fillMask:[Boolean,String],unmaskedValue:Boolean};function H2(e,t,n,o){let a,s,r,i,l,c;const d=se(null),u=se(f());function h(){return e.autogrow===!0||["textarea","text","search","url","tel","password"].includes(e.type)}Te(()=>e.type+e.autogrow,m),Te(()=>e.mask,_=>{if(_!==void 0)v(u.value,!0);else{const C=A(u.value);m(),e.modelValue!==C&&t("update:modelValue",C)}}),Te(()=>e.fillMask+e.reverseFillMask,()=>{d.value===!0&&v(u.value,!0)}),Te(()=>e.unmaskedValue,()=>{d.value===!0&&v(u.value)});function f(){if(m(),d.value===!0){const _=y(A(e.modelValue));return e.fillMask!==!1?P(_):_}return e.modelValue}function p(_){if(_<a.length)return a.slice(-_);let C="",M=a;const b=M.indexOf(un);if(b!==-1){for(let O=_-M.length;O>0;O--)C+=un;M=M.slice(0,b)+C+M.slice(b)}return M}function m(){if(d.value=e.mask!==void 0&&e.mask.length!==0&&h(),d.value===!1){i=void 0,a="",s="";return}const _=kh[e.mask]===void 0?e.mask:kh[e.mask],C=typeof e.fillMask=="string"&&e.fillMask.length!==0?e.fillMask.slice(0,1):"_",M=C.replace(zh,"\\$&"),b=[],O=[],k=[];let $=e.reverseFillMask===!0,I="",X="";_.replace(j2,(j,W,Q,ne,ie)=>{if(ne!==void 0){const ee=Bc[ne];k.push(ee),X=ee.negate,$===!0&&(O.push("(?:"+X+"+)?("+ee.pattern+"+)?(?:"+X+"+)?("+ee.pattern+"+)?"),$=!1),O.push("(?:"+X+"+)?("+ee.pattern+")?")}else if(Q!==void 0)I="\\"+(Q==="\\"?"":Q),k.push(Q),b.push("([^"+I+"]+)?"+I+"?");else{const ee=W!==void 0?W:ie;I=ee==="\\"?"\\\\\\\\":ee.replace(zh,"\\\\$&"),k.push(ee),b.push("([^"+I+"]+)?"+I+"?")}});const N=new RegExp("^"+b.join("")+"("+(I===""?".":"[^"+I+"]")+"+)?"+(I===""?"":"["+I+"]*")+"$"),q=O.length-1,V=O.map((j,W)=>W===0&&e.reverseFillMask===!0?new RegExp("^"+M+"*"+j):W===q?new RegExp("^"+j+"("+(X===""?".":X)+"+)?"+(e.reverseFillMask===!0?"$":M+"*")):new RegExp("^"+j));r=k,i=j=>{const W=N.exec(e.reverseFillMask===!0?j:j.slice(0,k.length+1));W!==null&&(j=W.slice(1).join(""));const Q=[],ne=V.length;for(let ie=0,ee=j;ie<ne;ie++){const we=V[ie].exec(ee);if(we===null)break;ee=ee.slice(we.shift().length),Q.push(...we)}return Q.length!==0?Q.join(""):j},a=k.map(j=>typeof j=="string"?j:un).join(""),s=a.split(un).join(C)}function v(_,C,M){const b=o.value,O=b.selectionEnd,k=b.value.length-O,$=A(_);C===!0&&m();const I=y($),X=e.fillMask!==!1?P(I):I,N=u.value!==X;b.value!==X&&(b.value=X),N===!0&&(u.value=X),document.activeElement===b&&yn(()=>{if(X===s){const V=e.reverseFillMask===!0?s.length:0;b.setSelectionRange(V,V,"forward");return}if(M==="insertFromPaste"&&e.reverseFillMask!==!0){const V=b.selectionEnd;let j=O-1;for(let W=l;W<=j&&W<V;W++)a[W]!==un&&j++;x.right(b,j);return}if(["deleteContentBackward","deleteContentForward"].indexOf(M)!==-1){const V=e.reverseFillMask===!0?O===0?X.length>I.length?1:0:Math.max(0,X.length-(X===s?0:Math.min(I.length,k)+1))+1:O;b.setSelectionRange(V,V,"forward");return}if(e.reverseFillMask===!0)if(N===!0){const V=Math.max(0,X.length-(X===s?0:Math.min(I.length,k+1)));V===1&&O===1?b.setSelectionRange(V,V,"forward"):x.rightReverse(b,V)}else{const V=X.length-k;b.setSelectionRange(V,V,"backward")}else if(N===!0){const V=Math.max(0,a.indexOf(un),Math.min(I.length,O)-1);x.right(b,V)}else{const V=O-1;x.right(b,V)}});const q=e.unmaskedValue===!0?A(X):X;String(e.modelValue)!==q&&(e.modelValue!==null||q!=="")&&n(q,!0)}function g(_,C,M){const b=y(A(_.value));C=Math.max(0,a.indexOf(un),Math.min(b.length,C)),l=C,_.setSelectionRange(C,M,"forward")}const x={left(_,C){const M=a.slice(C-1).indexOf(un)===-1;let b=Math.max(0,C-1);for(;b>=0;b--)if(a[b]===un){C=b,M===!0&&C++;break}if(b<0&&a[C]!==void 0&&a[C]!==un)return x.right(_,0);C>=0&&_.setSelectionRange(C,C,"backward")},right(_,C){const M=_.value.length;let b=Math.min(M,C+1);for(;b<=M;b++)if(a[b]===un){C=b;break}else a[b-1]===un&&(C=b);if(b>M&&a[C-1]!==void 0&&a[C-1]!==un)return x.left(_,M);_.setSelectionRange(C,C,"forward")},leftReverse(_,C){const M=p(_.value.length);let b=Math.max(0,C-1);for(;b>=0;b--)if(M[b-1]===un){C=b;break}else if(M[b]===un&&(C=b,b===0))break;if(b<0&&M[C]!==void 0&&M[C]!==un)return x.rightReverse(_,0);C>=0&&_.setSelectionRange(C,C,"backward")},rightReverse(_,C){const M=_.value.length,b=p(M),O=b.slice(0,C+1).indexOf(un)===-1;let k=Math.min(M,C+1);for(;k<=M;k++)if(b[k-1]===un){C=k,C>0&&O===!0&&C--;break}if(k>M&&b[C-1]!==void 0&&b[C-1]!==un)return x.leftReverse(_,M);_.setSelectionRange(C,C,"forward")}};function w(_){t("click",_),c=void 0}function z(_){if(t("keydown",_),nm(_)===!0||_.altKey===!0)return;const C=o.value,M=C.selectionStart,b=C.selectionEnd;if(_.shiftKey||(c=void 0),_.keyCode===37||_.keyCode===39){_.shiftKey&&c===void 0&&(c=C.selectionDirection==="forward"?M:b);const O=x[(_.keyCode===39?"right":"left")+(e.reverseFillMask===!0?"Reverse":"")];if(_.preventDefault(),O(C,c===M?b:M),_.shiftKey){const k=C.selectionStart;C.setSelectionRange(Math.min(c,k),Math.max(c,k),"forward")}}else _.keyCode===8&&e.reverseFillMask!==!0&&M===b?(x.left(C,M),C.setSelectionRange(C.selectionStart,b,"backward")):_.keyCode===46&&e.reverseFillMask===!0&&M===b&&(x.rightReverse(C,b),C.setSelectionRange(M,C.selectionEnd,"forward"))}function y(_){if(_==null||_==="")return"";if(e.reverseFillMask===!0)return T(_);const C=r;let M=0,b="";for(let O=0;O<C.length;O++){const k=_[M],$=C[O];if(typeof $=="string")b+=$,k===$&&M++;else if(k!==void 0&&$.regex.test(k))b+=$.transform!==void 0?$.transform(k):k,M++;else return b}return b}function T(_){const C=r,M=a.indexOf(un);let b=_.length-1,O="";for(let k=C.length-1;k>=0&&b!==-1;k--){const $=C[k];let I=_[b];if(typeof $=="string")O=$+O,I===$&&b--;else if(I!==void 0&&$.regex.test(I))do O=($.transform!==void 0?$.transform(I):I)+O,b--,I=_[b];while(M===k&&I!==void 0&&$.regex.test(I));else return O}return O}function A(_){return typeof _!="string"||i===void 0?typeof _=="number"?i(""+_):_:i(_)}function P(_){return s.length-_.length<=0?_:e.reverseFillMask===!0&&_.length!==0?s.slice(0,-_.length)+_:_+s.slice(_.length)}return{innerValue:u,hasMask:d,moveCursorForPaste:g,updateMaskValue:v,onMaskedKeydown:z,onMaskedClick:w}}const Rl={name:String};function X2(e){return D(()=>({type:"hidden",name:e.name,value:e.modelValue}))}function sd(e={}){return(t,n,o)=>{t[n](ae("input",{class:"hidden"+(o||""),...e.value}))}}function K2(e){return D(()=>e.name||e.for)}function Y2(e,t){function n(){const o=e.modelValue;try{const a="DataTransfer"in window?new DataTransfer:"ClipboardEvent"in window?new ClipboardEvent("").clipboardData:void 0;return Object(o)===o&&("length"in o?Array.from(o):[o]).forEach(s=>{a.items.add(s)}),{files:a.files}}catch{return{files:void 0}}}return D(()=>{if(e.type==="file")return n()})}const Q2=/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uff9f\u4e00-\u9faf\u3400-\u4dbf]/,Z2=/[\u4e00-\u9fff\u3400-\u4dbf\u{20000}-\u{2a6df}\u{2a700}-\u{2b73f}\u{2b740}-\u{2b81f}\u{2b820}-\u{2ceaf}\uf900-\ufaff\u3300-\u33ff\ufe30-\ufe4f\uf900-\ufaff\u{2f800}-\u{2fa1f}]/u,J2=/[\u3131-\u314e\u314f-\u3163\uac00-\ud7a3]/,ey=/[a-z0-9_ -]$/i;function ty(e){return function(n){if(n.type==="compositionend"||n.type==="change"){if(n.target.qComposing!==!0)return;n.target.qComposing=!1,e(n)}else n.type==="compositionupdate"&&n.target.qComposing!==!0&&typeof n.data=="string"&&(pn.is.firefox===!0?ey.test(n.data)===!1:Q2.test(n.data)===!0||Z2.test(n.data)===!0||J2.test(n.data)===!0)===!0&&(n.target.qComposing=!0)}}const or=Ot({name:"QInput",inheritAttrs:!1,props:{...G2,...W2,...Rl,modelValue:[String,Number,FileList],shadowText:String,type:{type:String,default:"text"},debounce:[String,Number],autogrow:Boolean,inputClass:[Array,String,Object],inputStyle:[Array,String,Object]},emits:[...V2,"paste","change","keydown","click","animationend"],setup(e,{emit:t,attrs:n}){const{proxy:o}=wt(),{$q:a}=o,s={};let r=NaN,i,l,c=null,d;const u=se(null),h=K2(e),{innerValue:f,hasMask:p,moveCursorForPaste:m,updateMaskValue:v,onMaskedKeydown:g,onMaskedClick:x}=H2(e,t,I,u),w=Y2(e),z=D(()=>Bf(f.value)),y=ty(k),T=U2({changeEvent:!0}),A=D(()=>e.type==="textarea"||e.autogrow===!0),P=D(()=>A.value===!0||["text","search","url","tel","password"].includes(e.type)),_=D(()=>{const W={...T.splitAttrs.listeners.value,onInput:k,onPaste:O,onChange:N,onBlur:q,onFocus:ul};return W.onCompositionstart=W.onCompositionupdate=W.onCompositionend=y,p.value===!0&&(W.onKeydown=g,W.onClick=x),e.autogrow===!0&&(W.onAnimationend=$),W}),C=D(()=>{const W={tabindex:0,"data-autofocus":e.autofocus===!0||void 0,rows:e.type==="textarea"?6:void 0,"aria-label":e.label,name:h.value,...T.splitAttrs.attributes.value,id:T.targetUid.value,maxlength:e.maxlength,disabled:e.disable===!0,readonly:e.readonly===!0};return A.value===!1&&(W.type=e.type),e.autogrow===!0&&(W.rows=1),W});Te(()=>e.type,()=>{u.value&&(u.value.value=e.modelValue)}),Te(()=>e.modelValue,W=>{if(p.value===!0){if(l===!0&&(l=!1,String(W)===r))return;v(W)}else f.value!==W&&(f.value=W,e.type==="number"&&s.hasOwnProperty("value")===!0&&(i===!0?i=!1:delete s.value));e.autogrow===!0&&yn(X)}),Te(()=>e.autogrow,W=>{W===!0?yn(X):u.value!==null&&n.rows>0&&(u.value.style.height="auto")}),Te(()=>e.dense,()=>{e.autogrow===!0&&yn(X)});function M(){Cl(()=>{const W=document.activeElement;u.value!==null&&u.value!==W&&(W===null||W.id!==T.targetUid.value)&&u.value.focus({preventScroll:!0})})}function b(){u.value?.select()}function O(W){if(p.value===!0&&e.reverseFillMask!==!0){const Q=W.target;m(Q,Q.selectionStart,Q.selectionEnd)}t("paste",W)}function k(W){if(!W||!W.target)return;if(e.type==="file"){t("update:modelValue",W.target.files);return}const Q=W.target.value;if(W.target.qComposing===!0){s.value=Q;return}if(p.value===!0)v(Q,!1,W.inputType);else if(I(Q),P.value===!0&&W.target===document.activeElement){const{selectionStart:ne,selectionEnd:ie}=W.target;ne!==void 0&&ie!==void 0&&yn(()=>{W.target===document.activeElement&&Q.indexOf(W.target.value)===0&&W.target.setSelectionRange(ne,ie)})}e.autogrow===!0&&X()}function $(W){t("animationend",W),X()}function I(W,Q){d=()=>{c=null,e.type!=="number"&&s.hasOwnProperty("value")===!0&&delete s.value,e.modelValue!==W&&r!==W&&(r=W,Q===!0&&(l=!0),t("update:modelValue",W),yn(()=>{r===W&&(r=NaN)})),d=void 0},e.type==="number"&&(i=!0,s.value=W),e.debounce!==void 0?(c!==null&&clearTimeout(c),s.value=W,c=setTimeout(d,e.debounce)):d()}function X(){requestAnimationFrame(()=>{const W=u.value;if(W!==null){const Q=W.parentNode.style,{scrollTop:ne}=W,{overflowY:ie,maxHeight:ee}=a.platform.is.firefox===!0?{}:window.getComputedStyle(W),we=ie!==void 0&&ie!=="scroll";we===!0&&(W.style.overflowY="hidden"),Q.marginBottom=W.scrollHeight-1+"px",W.style.height="1px",W.style.height=W.scrollHeight+"px",we===!0&&(W.style.overflowY=parseInt(ee,10)<W.scrollHeight?"auto":"hidden"),Q.marginBottom="",W.scrollTop=ne}})}function N(W){y(W),c!==null&&(clearTimeout(c),c=null),d?.(),t("change",W.target.value)}function q(W){W!==void 0&&ul(W),c!==null&&(clearTimeout(c),c=null),d?.(),i=!1,l=!1,delete s.value,e.type!=="file"&&setTimeout(()=>{u.value!==null&&(u.value.value=f.value!==void 0?f.value:"")})}function V(){return s.hasOwnProperty("value")===!0?s.value:f.value!==void 0?f.value:""}At(()=>{q()}),Fn(()=>{e.autogrow===!0&&X()}),Object.assign(T,{innerValue:f,fieldClass:D(()=>`q-${A.value===!0?"textarea":"input"}`+(e.autogrow===!0?" q-textarea--autogrow":"")),hasShadow:D(()=>e.type!=="file"&&typeof e.shadowText=="string"&&e.shadowText.length!==0),inputRef:u,emitValue:I,hasValue:z,floatingLabel:D(()=>z.value===!0&&(e.type!=="number"||isNaN(f.value)===!1)||Bf(e.displayValue)),getControl:()=>ae(A.value===!0?"textarea":"input",{ref:u,class:["q-field__native q-placeholder",e.inputClass],style:e.inputStyle,...C.value,..._.value,...e.type!=="file"?{value:V()}:w.value}),getShadowControl:()=>ae("div",{class:"q-field__native q-field__shadow absolute-bottom no-pointer-events"+(A.value===!0?"":" text-no-wrap")},[ae("span",{class:"invisible"},V()),ae("span",e.shadowText)])});const j=L2(T);return Object.assign(o,{focus:M,select:b,getNativeElement:()=>u.value}),nd(o,"nativeEl",()=>u.value),j}}),ny=Ot({name:"QForm",props:{autofocus:Boolean,noErrorFocus:Boolean,noResetFocus:Boolean,greedy:Boolean,onSubmit:Function},emits:["reset","validationSuccess","validationError"],setup(e,{slots:t,emit:n}){const o=wt(),a=se(null);let s=0;const r=[];function i(f){const p=typeof f=="boolean"?f:e.noErrorFocus!==!0,m=++s,v=(w,z)=>{n(`validation${w===!0?"Success":"Error"}`,z)},g=w=>{const z=w.validate();return typeof z.then=="function"?z.then(y=>({valid:y,comp:w}),y=>({valid:!1,comp:w,err:y})):Promise.resolve({valid:z,comp:w})};return(e.greedy===!0?Promise.all(r.map(g)).then(w=>w.filter(z=>z.valid!==!0)):r.reduce((w,z)=>w.then(()=>g(z).then(y=>{if(y.valid===!1)return Promise.reject(y)})),Promise.resolve()).catch(w=>[w])).then(w=>{if(w===void 0||w.length===0)return m===s&&v(!0),!0;if(m===s){const{comp:z,err:y}=w[0];if(y!==void 0&&console.error(y),v(!1,z),p===!0){const T=w.find(({comp:A})=>typeof A.focus=="function"&&r0(A.$)===!1);T!==void 0&&T.comp.focus()}}return!1})}function l(){s++,r.forEach(f=>{typeof f.resetValidation=="function"&&f.resetValidation()})}function c(f){f!==void 0&&$n(f);const p=s+1;i().then(m=>{p===s&&m===!0&&(e.onSubmit!==void 0?n("submit",f):f?.target!==void 0&&typeof f.target.submit=="function"&&f.target.submit())})}function d(f){f!==void 0&&$n(f),n("reset"),yn(()=>{l(),e.autofocus===!0&&e.noResetFocus!==!0&&u()})}function u(){Cl(()=>{if(a.value===null)return;(a.value.querySelector("[autofocus][tabindex], [data-autofocus][tabindex]")||a.value.querySelector("[autofocus] [tabindex], [data-autofocus] [tabindex]")||a.value.querySelector("[autofocus], [data-autofocus]")||Array.prototype.find.call(a.value.querySelectorAll("[tabindex]"),p=>p.tabIndex!==-1))?.focus({preventScroll:!0})})}Wa(om,{bindComponent(f){r.push(f)},unbindComponent(f){const p=r.indexOf(f);p!==-1&&r.splice(p,1)}});let h=!1;return si(()=>{h=!0}),od(()=>{h===!0&&e.autofocus===!0&&u()}),Fn(()=>{e.autofocus===!0&&u()}),Object.assign(o.proxy,{validate:i,resetValidation:l,submit:c,reset:d,focus:u,getValidationComponents:()=>r}),()=>ae("form",{class:"q-form",ref:a,onSubmit:c,onReset:d},Ft(t.default))}}),w0={left:!0,right:!0,up:!0,down:!0,horizontal:!0,vertical:!0},oy=Object.keys(w0);w0.all=!0;function Fc(e){const t={};for(const n of oy)e[n]===!0&&(t[n]=!0);return Object.keys(t).length===0?w0:(t.horizontal===!0?t.left=t.right=!0:t.left===!0&&t.right===!0&&(t.horizontal=!0),t.vertical===!0?t.up=t.down=!0:t.up===!0&&t.down===!0&&(t.vertical=!0),t.horizontal===!0&&t.vertical===!0&&(t.all=!0),t)}const ay=["INPUT","TEXTAREA"];function Nc(e,t){return t.event===void 0&&e.target!==void 0&&e.target.draggable!==!0&&typeof t.handler=="function"&&ay.includes(e.target.nodeName.toUpperCase())===!1&&(e.qClonedBy===void 0||e.qClonedBy.indexOf(t.uid)===-1)}function sy(e){const t=[.06,6,50];return typeof e=="string"&&e.length&&e.split(":").forEach((n,o)=>{const a=parseFloat(n);a&&(t[o]=a)}),t}const ry=i0({name:"touch-swipe",beforeMount(e,{value:t,arg:n,modifiers:o}){if(o.mouse!==!0&&pn.has.touch!==!0)return;const a=o.mouseCapture===!0?"Capture":"",s={handler:t,sensitivity:sy(n),direction:Fc(o),noop:sm,mouseStart(r){Nc(r,s)&&rm(r)&&(vo(s,"temp",[[document,"mousemove","move",`notPassive${a}`],[document,"mouseup","end","notPassiveCapture"]]),s.start(r,!0))},touchStart(r){if(Nc(r,s)){const i=r.target;vo(s,"temp",[[i,"touchmove","move","notPassiveCapture"],[i,"touchcancel","end","notPassiveCapture"],[i,"touchend","end","notPassiveCapture"]]),s.start(r)}},start(r,i){pn.is.firefox===!0&&Nr(e,!0);const l=er(r);s.event={x:l.left,y:l.top,time:Date.now(),mouse:i===!0,dir:!1}},move(r){if(s.event===void 0)return;if(s.event.dir!==!1){$n(r);return}const i=Date.now()-s.event.time;if(i===0)return;const l=er(r),c=l.left-s.event.x,d=Math.abs(c),u=l.top-s.event.y,h=Math.abs(u);if(s.event.mouse!==!0){if(d<s.sensitivity[1]&&h<s.sensitivity[1]){s.end(r);return}}else if(window.getSelection().toString()!==""){s.end(r);return}else if(d<s.sensitivity[2]&&h<s.sensitivity[2])return;const f=d/i,p=h/i;s.direction.vertical===!0&&d<h&&d<100&&p>s.sensitivity[0]&&(s.event.dir=u<0?"up":"down"),s.direction.horizontal===!0&&d>h&&h<100&&f>s.sensitivity[0]&&(s.event.dir=c<0?"left":"right"),s.direction.up===!0&&d<h&&u<0&&d<100&&p>s.sensitivity[0]&&(s.event.dir="up"),s.direction.down===!0&&d<h&&u>0&&d<100&&p>s.sensitivity[0]&&(s.event.dir="down"),s.direction.left===!0&&d>h&&c<0&&h<100&&f>s.sensitivity[0]&&(s.event.dir="left"),s.direction.right===!0&&d>h&&c>0&&h<100&&f>s.sensitivity[0]&&(s.event.dir="right"),s.event.dir!==!1?($n(r),s.event.mouse===!0&&(document.body.classList.add("no-pointer-events--children"),document.body.classList.add("non-selectable"),xl(),s.styleCleanup=m=>{s.styleCleanup=void 0,document.body.classList.remove("non-selectable");const v=()=>{document.body.classList.remove("no-pointer-events--children")};m===!0?setTimeout(v,50):v()}),s.handler({evt:r,touch:s.event.mouse!==!0,mouse:s.event.mouse,direction:s.event.dir,duration:i,distance:{x:d,y:h}})):s.end(r)},end(r){s.event!==void 0&&(ka(s,"temp"),pn.is.firefox===!0&&Nr(e,!1),s.styleCleanup?.(!0),r!==void 0&&s.event.dir!==!1&&$n(r),s.event=void 0)}};if(e.__qtouchswipe=s,o.mouse===!0){const r=o.mouseCapture===!0||o.mousecapture===!0?"Capture":"";vo(s,"main",[[e,"mousedown","mouseStart",`passive${r}`]])}pn.has.touch===!0&&vo(s,"main",[[e,"touchstart","touchStart",`passive${o.capture===!0?"Capture":""}`],[e,"touchmove","noop","notPassiveCapture"]])},updated(e,t){const n=e.__qtouchswipe;n!==void 0&&(t.oldValue!==t.value&&(typeof t.value!="function"&&n.end(),n.handler=t.value),n.direction=Fc(t.modifiers))},beforeUnmount(e){const t=e.__qtouchswipe;t!==void 0&&(ka(t,"main"),ka(t,"temp"),pn.is.firefox===!0&&Nr(e,!1),t.styleCleanup?.(),delete e.__qtouchswipe)}});function iy(){let e=Object.create(null);return{getCache:(t,n)=>e[t]===void 0?e[t]=typeof n=="function"?n():n:e[t],setCache(t,n){e[t]=n},hasCache(t){return Object.hasOwnProperty.call(e,t)},clearCache(t){t!==void 0?delete e[t]:e=Object.create(null)}}}const ly={name:{required:!0},disable:Boolean},Th={setup(e,{slots:t}){return()=>ae("div",{class:"q-panel scroll",role:"tabpanel"},Ft(t.default))}},cy={modelValue:{required:!0},animated:Boolean,infinite:Boolean,swipeable:Boolean,vertical:Boolean,transitionPrev:String,transitionNext:String,transitionDuration:{type:[String,Number],default:300},keepAlive:Boolean,keepAliveInclude:[String,Array,RegExp],keepAliveExclude:[String,Array,RegExp],keepAliveMax:Number},dy=["update:modelValue","beforeTransition","transition"];function uy(){const{props:e,emit:t,proxy:n}=wt(),{getCache:o}=iy(),{registerTimeout:a}=ti();let s,r;const i=se(null),l={value:null};function c(k){const $=e.vertical===!0?"up":"left";P((n.$q.lang.rtl===!0?-1:1)*(k.direction===$?1:-1))}const d=D(()=>[[ry,c,void 0,{horizontal:e.vertical!==!0,vertical:e.vertical,mouse:!0}]]),u=D(()=>e.transitionPrev||`slide-${e.vertical===!0?"down":"right"}`),h=D(()=>e.transitionNext||`slide-${e.vertical===!0?"up":"left"}`),f=D(()=>`--q-transition-duration: ${e.transitionDuration}ms`),p=D(()=>typeof e.modelValue=="string"||typeof e.modelValue=="number"?e.modelValue:String(e.modelValue)),m=D(()=>({include:e.keepAliveInclude,exclude:e.keepAliveExclude,max:e.keepAliveMax})),v=D(()=>e.keepAliveInclude!==void 0||e.keepAliveExclude!==void 0);Te(()=>e.modelValue,(k,$)=>{const I=z(k)===!0?y(k):-1;r!==!0&&A(I===-1?0:I<y($)?-1:1),l.value!==I&&(l.value=I,t("beforeTransition",k,$),a(()=>{t("transition",k,$)},e.transitionDuration))});function g(){P(1)}function x(){P(-1)}function w(k){t("update:modelValue",k)}function z(k){return k!=null&&k!==""}function y(k){return s.findIndex($=>$.props.name===k&&$.props.disable!==""&&$.props.disable!==!0)}function T(){return s.filter(k=>k.props.disable!==""&&k.props.disable!==!0)}function A(k){const $=k!==0&&e.animated===!0&&l.value!==-1?"q-transition--"+(k===-1?u.value:h.value):null;i.value!==$&&(i.value=$)}function P(k,$=l.value){let I=$+k;for(;I!==-1&&I<s.length;){const X=s[I];if(X!==void 0&&X.props.disable!==""&&X.props.disable!==!0){A(k),r=!0,t("update:modelValue",X.props.name),setTimeout(()=>{r=!1});return}I+=k}e.infinite===!0&&s.length!==0&&$!==-1&&$!==s.length&&P(k,k===-1?s.length:-1)}function _(){const k=y(e.modelValue);return l.value!==k&&(l.value=k),!0}function C(){const k=z(e.modelValue)===!0&&_()&&s[l.value];return e.keepAlive===!0?[ae(dg,m.value,[ae(v.value===!0?o(p.value,()=>({...Th,name:p.value})):Th,{key:p.value,style:f.value},()=>k)])]:[ae("div",{class:"q-panel scroll",style:f.value,key:p.value,role:"tabpanel"},[k])]}function M(){if(s.length!==0)return e.animated===!0?[ae(Jr,{name:i.value},C)]:C()}function b(k){return s=cg(Ft(k.default,[])).filter($=>$.props!==null&&$.props.slot===void 0&&z($.props.name)===!0),s.length}function O(){return s}return Object.assign(n,{next:g,previous:x,goTo:w}),{panelIndex:l,panelDirectives:d,updatePanelsList:b,updatePanelIndex:_,getPanelContent:M,getEnabledPanels:T,getPanels:O,isValidPanelName:z,keepAliveProps:m,needsUniqueKeepAliveWrapper:v,goToPanelByOffset:P,goToPanel:w,nextPanel:g,previousPanel:x}}const Hr=Ot({name:"QTabPanel",props:ly,setup(e,{slots:t}){return()=>ae("div",{class:"q-tab-panel",role:"tabpanel"},Ft(t.default))}}),Rm=Ot({name:"QTabPanels",props:{...cy,...Kn},emits:dy,setup(e,{slots:t}){const n=wt(),o=Yn(e,n.proxy.$q),{updatePanelsList:a,getPanelContent:s,panelDirectives:r}=uy(),i=D(()=>"q-tab-panels q-panel-parent"+(o.value===!0?" q-tab-panels--dark q-dark":""));return()=>(a(t),l0("div",{class:i.value},s(),"pan",e.swipeable,()=>r.value))}});function Uu(e,t,n){const o=er(e);let a,s=o.left-t.event.x,r=o.top-t.event.y,i=Math.abs(s),l=Math.abs(r);const c=t.direction;c.horizontal===!0&&c.vertical!==!0?a=s<0?"left":"right":c.horizontal!==!0&&c.vertical===!0?a=r<0?"up":"down":c.up===!0&&r<0?(a="up",i>l&&(c.left===!0&&s<0?a="left":c.right===!0&&s>0&&(a="right"))):c.down===!0&&r>0?(a="down",i>l&&(c.left===!0&&s<0?a="left":c.right===!0&&s>0&&(a="right"))):c.left===!0&&s<0?(a="left",i<l&&(c.up===!0&&r<0?a="up":c.down===!0&&r>0&&(a="down"))):c.right===!0&&s>0&&(a="right",i<l&&(c.up===!0&&r<0?a="up":c.down===!0&&r>0&&(a="down")));let d=!1;if(a===void 0&&n===!1){if(t.event.isFirst===!0||t.event.lastDir===void 0)return{};a=t.event.lastDir,d=!0,a==="left"||a==="right"?(o.left-=s,i=0,s=0):(o.top-=r,l=0,r=0)}return{synthetic:d,payload:{evt:e,touch:t.event.mouse!==!0,mouse:t.event.mouse===!0,position:o,direction:a,isFirst:t.event.isFirst,isFinal:n===!0,duration:Date.now()-t.event.time,distance:{x:i,y:l},offset:{x:s,y:r},delta:{x:o.left-t.event.lastX,y:o.top-t.event.lastY}}}}let fy=0;const Gc=i0({name:"touch-pan",beforeMount(e,{value:t,modifiers:n}){if(n.mouse!==!0&&pn.has.touch!==!0)return;function o(s,r){n.mouse===!0&&r===!0?$n(s):(n.stop===!0&&ul(s),n.prevent===!0&&xa(s))}const a={uid:"qvtp_"+fy++,handler:t,modifiers:n,direction:Fc(n),noop:sm,mouseStart(s){Nc(s,a)&&rm(s)&&(vo(a,"temp",[[document,"mousemove","move","notPassiveCapture"],[document,"mouseup","end","passiveCapture"]]),a.start(s,!0))},touchStart(s){if(Nc(s,a)){const r=s.target;vo(a,"temp",[[r,"touchmove","move","notPassiveCapture"],[r,"touchcancel","end","passiveCapture"],[r,"touchend","end","passiveCapture"]]),a.start(s)}},start(s,r){if(pn.is.firefox===!0&&Nr(e,!0),a.lastEvt=s,r===!0||n.stop===!0){if(a.direction.all!==!0&&(r!==!0||a.modifiers.mouseAllDir!==!0&&a.modifiers.mousealldir!==!0)){const c=s.type.indexOf("mouse")!==-1?new MouseEvent(s.type,s):new TouchEvent(s.type,s);s.defaultPrevented===!0&&xa(c),s.cancelBubble===!0&&ul(c),Object.assign(c,{qKeyEvent:s.qKeyEvent,qClickOutside:s.qClickOutside,qAnchorHandled:s.qAnchorHandled,qClonedBy:s.qClonedBy===void 0?[a.uid]:s.qClonedBy.concat(a.uid)}),a.initialEvent={target:s.target,event:c}}ul(s)}const{left:i,top:l}=er(s);a.event={x:i,y:l,time:Date.now(),mouse:r===!0,detected:!1,isFirst:!0,isFinal:!1,lastX:i,lastY:l}},move(s){if(a.event===void 0)return;const r=er(s),i=r.left-a.event.x,l=r.top-a.event.y;if(i===0&&l===0)return;a.lastEvt=s;const c=a.event.mouse===!0,d=()=>{o(s,c);let f;n.preserveCursor!==!0&&n.preservecursor!==!0&&(f=document.documentElement.style.cursor||"",document.documentElement.style.cursor="grabbing"),c===!0&&document.body.classList.add("no-pointer-events--children"),document.body.classList.add("non-selectable"),xl(),a.styleCleanup=p=>{if(a.styleCleanup=void 0,f!==void 0&&(document.documentElement.style.cursor=f),document.body.classList.remove("non-selectable"),c===!0){const m=()=>{document.body.classList.remove("no-pointer-events--children")};p!==void 0?setTimeout(()=>{m(),p()},50):m()}else p!==void 0&&p()}};if(a.event.detected===!0){a.event.isFirst!==!0&&o(s,a.event.mouse);const{payload:f,synthetic:p}=Uu(s,a,!1);f!==void 0&&(a.handler(f)===!1?a.end(s):(a.styleCleanup===void 0&&a.event.isFirst===!0&&d(),a.event.lastX=f.position.left,a.event.lastY=f.position.top,a.event.lastDir=p===!0?void 0:f.direction,a.event.isFirst=!1));return}if(a.direction.all===!0||c===!0&&(a.modifiers.mouseAllDir===!0||a.modifiers.mousealldir===!0)){d(),a.event.detected=!0,a.move(s);return}const u=Math.abs(i),h=Math.abs(l);u!==h&&(a.direction.horizontal===!0&&u>h||a.direction.vertical===!0&&u<h||a.direction.up===!0&&u<h&&l<0||a.direction.down===!0&&u<h&&l>0||a.direction.left===!0&&u>h&&i<0||a.direction.right===!0&&u>h&&i>0?(a.event.detected=!0,a.move(s)):a.end(s,!0))},end(s,r){if(a.event!==void 0){if(ka(a,"temp"),pn.is.firefox===!0&&Nr(e,!1),r===!0)a.styleCleanup?.(),a.event.detected!==!0&&a.initialEvent!==void 0&&a.initialEvent.target.dispatchEvent(a.initialEvent.event);else if(a.event.detected===!0){a.event.isFirst===!0&&a.handler(Uu(s===void 0?a.lastEvt:s,a).payload);const{payload:i}=Uu(s===void 0?a.lastEvt:s,a,!0),l=()=>{a.handler(i)};a.styleCleanup!==void 0?a.styleCleanup(l):l()}a.event=void 0,a.initialEvent=void 0,a.lastEvt=void 0}}};if(e.__qtouchpan=a,n.mouse===!0){const s=n.mouseCapture===!0||n.mousecapture===!0?"Capture":"";vo(a,"main",[[e,"mousedown","mouseStart",`passive${s}`]])}pn.has.touch===!0&&vo(a,"main",[[e,"touchstart","touchStart",`passive${n.capture===!0?"Capture":""}`],[e,"touchmove","noop","notPassiveCapture"]])},updated(e,t){const n=e.__qtouchpan;n!==void 0&&(t.oldValue!==t.value&&(typeof value!="function"&&n.end(),n.handler=t.value),n.direction=Fc(t.modifiers))},beforeUnmount(e){const t=e.__qtouchpan;t!==void 0&&(t.event!==void 0&&t.end(),ka(t,"main"),ka(t,"temp"),pn.is.firefox===!0&&Nr(e,!1),t.styleCleanup?.(),delete e.__qtouchpan)}}),Mh=Ot({name:"QSplitter",props:{...Kn,modelValue:{type:Number,required:!0},reverse:Boolean,unit:{type:String,default:"%",validator:e=>["%","px"].includes(e)},limits:{type:Array,validator:e=>e.length!==2||typeof e[0]!="number"||typeof e[1]!="number"?!1:e[0]>=0&&e[0]<=e[1]},emitImmediately:Boolean,horizontal:Boolean,disable:Boolean,beforeClass:[Array,String,Object],afterClass:[Array,String,Object],separatorClass:[Array,String,Object],separatorStyle:[Array,String,Object]},emits:["update:modelValue"],setup(e,{slots:t,emit:n}){const{proxy:{$q:o}}=wt(),a=Yn(e,o),s=se(null),r={before:se(null),after:se(null)},i=D(()=>`q-splitter no-wrap ${e.horizontal===!0?"q-splitter--horizontal column":"q-splitter--vertical row"} q-splitter--${e.disable===!0?"disabled":"workable"}`+(a.value===!0?" q-splitter--dark":"")),l=D(()=>e.horizontal===!0?"height":"width"),c=D(()=>e.reverse!==!0?"before":"after"),d=D(()=>e.limits!==void 0?e.limits:e.unit==="%"?[10,90]:[50,1/0]);function u(y){return(e.unit==="%"?y:Math.round(y))+e.unit}const h=D(()=>({[c.value]:{[l.value]:u(e.modelValue)}}));let f,p,m,v,g;function x(y){if(y.isFirst===!0){const A=s.value.getBoundingClientRect()[l.value];f=e.horizontal===!0?"up":"left",p=e.unit==="%"?100:A,m=Math.min(p,d.value[1],Math.max(d.value[0],e.modelValue)),v=(e.reverse!==!0?1:-1)*(e.horizontal===!0?1:o.lang.rtl===!0?-1:1)*(e.unit==="%"?A===0?0:100/A:1),s.value.classList.add("q-splitter--active");return}if(y.isFinal===!0){g!==e.modelValue&&n("update:modelValue",g),s.value.classList.remove("q-splitter--active");return}const T=m+v*(y.direction===f?-1:1)*y.distance[e.horizontal===!0?"y":"x"];g=Math.min(p,d.value[1],Math.max(d.value[0],T)),r[c.value].value.style[l.value]=u(g),e.emitImmediately===!0&&e.modelValue!==g&&n("update:modelValue",g)}const w=D(()=>[[Gc,x,void 0,{[e.horizontal===!0?"vertical":"horizontal"]:!0,prevent:!0,stop:!0,mouse:!0,mouseAllDir:!0}]]);function z(y,T){y<T[0]?n("update:modelValue",T[0]):y>T[1]&&n("update:modelValue",T[1])}return Te(()=>e.modelValue,y=>{z(y,d.value)}),Te(()=>e.limits,()=>{yn(()=>{z(e.modelValue,d.value)})}),()=>{const y=[ae("div",{ref:r.before,class:["q-splitter__panel q-splitter__before"+(e.reverse===!0?" col":""),e.beforeClass],style:h.value.before},Ft(t.before)),ae("div",{class:["q-splitter__separator",e.separatorClass],style:e.separatorStyle,"aria-disabled":e.disable===!0?"true":void 0},[l0("div",{class:"q-splitter__separator-area absolute-full"},Ft(t.separator),"sep",e.disable!==!0,()=>w.value)]),ae("div",{ref:r.after,class:["q-splitter__panel q-splitter__after"+(e.reverse===!0?"":" col"),e.afterClass],style:h.value.after},Ft(t.after))];return ae("div",{class:i.value,ref:s},ri(t.default,y))}}});function Ch(e){if(e===!1)return 0;if(e===!0||e===void 0)return 1;const t=parseInt(e,10);return isNaN(t)?0:t}const ut=i0({name:"close-popup",beforeMount(e,{value:t}){const n={depth:Ch(t),handler(o){n.depth!==0&&setTimeout(()=>{const a=v2(e);a!==void 0&&g2(a,o,n.depth)})},handlerKey(o){td(o,13)===!0&&n.handler(o)}};e.__qclosepopup=n,e.addEventListener("click",n.handler),e.addEventListener("keyup",n.handlerKey)},updated(e,{value:t,oldValue:n}){t!==n&&(e.__qclosepopup.depth=Ch(t))},beforeUnmount(e){const t=e.__qclosepopup;e.removeEventListener("click",t.handler),e.removeEventListener("keyup",t.handlerKey),delete e.__qclosepopup}}),hy={sdSphere:{args:{p:"vec3",r:"float"},returns:"float",body:"return length(p) - r;"},sdEllipsoid:{args:{p:"vec3",r:"vec3"},returns:"float",body:`float k0 = length(p / r);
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
  return pow(q.x + q.y + q.z, 1.0/8.0);`}};let Io={DISTANCE_FUNCTIONS:{sdSphere:{title:"Sphere",fn_name:"sdSphere",extra_info:"exact",args:{p:"vec3f",r:"f32"},returns:"f32",body:"return length(p) - r;",thumb:""},sdEllipsoid:{title:"Ellipsoid",fn_name:"sdEllipsoid",extra_info:"bound (not exact)",args:{p:"vec3f",r:"vec3f"},returns:"f32",body:`let k0 = length(p / r);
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
  return pow(q.x + q.y + q.z, 1. / 8.);`,thumb:""}}};Io.POSITIONING_OPS.opTransform.body=`let q = transform * vec4f(p, 1.);
  return q.xyz;`;Io.PRIMITIVE_OPS.opRound={title:"Rounding",fn_name:"opRound",extra_info:"exact",args:{d:"f32",r:"f32"},returns:"f32",body:"return d - r;",thumb:""};Io.DISTANCE_FUNCTIONS.sdBezier.returns="f32";Io.DISTANCE_FUNCTIONS.sdBezier.body=Io.DISTANCE_FUNCTIONS.sdBezier.body.replace("return res","return res.x");const Xr={DISTANCE_FUNCTIONS:new Set(["p"]),BOOLEAN_OPS:new Set(["d1","d2"]),DISPLACEMENT_OPS:new Set(["p","d1","d2"]),POSITIONING_OPS:new Set(["p"]),PRIMITIVE_OPS:new Set(["p","d"])};let py={DISTANCE_FUNCTIONS:{sdSphere:{p:[0,0,0],r:1},sdEllipsoid:{p:[0,0,0],r:[1,1,1]},sdBox:{p:[0,0,0],b:[1,1,1]},sdRoundBox:{p:[0,0,0],b:[1,1,1],r:.1},sdBoxFrame:{p:[0,0,0],b:[1,1,1],e:.1},sdGyroid:{p:[0,0,0],h:1e-4},sdTorus:{p:[0,0,0],R:2,r:.5},sdCappedTorus:{p:[0,0,0],R:2,r:.5,sincos:[0,1]},sdLink:{p:[0,0,0],R:2,r:.5,le:1},sdCapsule:{p:[0,0,0],a:[0,0,0],b:[0,1,0],r:1},sdVerticalCapsule:{p:[0,0,0],h:2,r:1},sdCylinder:{p:[0,0,0],a:[0,0,0],b:[0,1,0],r:1},sdVerticalCylinder:{p:[0,0,0],h:2,r:1},sdRoundedCylinder:{p:[0,0,0],h:2,r:1,re:.1},sdInfiniteCylinder:{p:[0,0,0],c:[1,0,0]},sdCone:{p:[0,0,0],h:2,sincos:[0,1]},sdConeBound:{p:[0,0,0],h:2,sincos:[0,1]},sdInfiniteCone:{p:[0,0,0],sincos:[0,1]},sdCappedVerticalCone:{p:[0,0,0],h:2,r1:1,r2:.5},sdCappedCone:{p:[0,0,0],a:[0,0,0],b:[0,1,0],ra:1,rb:.5},sdRoundVerticalCone:{p:[0,0,0],h:2,r1:1,r2:.5},sdRoundCone:{p:[0,0,0],a:[0,0,0],b:[0,1,0],r1:1,r2:.5},sdSolidAngle:{p:[0,0,0],sincos:[0,1],r:1},sdPlane:{p:[0,0,0],n:[0,1,0],h:0},sdOctahedron:{p:[0,0,0],s:1},sdOctahedronBound:{p:[0,0,0],s:1},sdPyramid:{p:[0,0,0],h:1},sdHexPrism:{p:[0,0,0],h:[1,1]},sdTriPrism:{p:[0,0,0],h:[1,1]},sdBezier:{p:[0,0,0],A:[0,0,0],B:[0,1,0],C:[0,0,1]},udTriangle:{p:[0,0,0],a:[0,0,0],b:[1,0,0],c:[0,1,0]},sdBunny:{p:[0,0,0]}},BOOLEAN_OPS:{opUnion:{d1:1,d2:1},opSubtract:{d1:1,d2:1},opIntersect:{d1:1,d2:1},opChamferUnion:{d1:1,d2:1,r:.1},opChamferSubtract:{d1:1,d2:1,r:.1},opChamferIntersect:{d1:1,d2:1,r:.1},opSmoothUnion:{d1:1,d2:1,k:.1},opSmoothSubtract:{d1:1,d2:1,k:.1},opSmoothIntersect:{d1:1,d2:1,k:.1}},DISPLACEMENT_OPS:{opDisplace:{d1:1,d2:1},opTwist:{p:[0,0,0],k:1},opCheapBend:{p:[0,0,0],k:1}},POSITIONING_OPS:{opTranslate:{p:[0,0,0],t:[1,1,1]},op90RotateX:{p:[0,0,0]},op90RotateY:{p:[0,0,0]},op90RotateZ:{p:[0,0,0]},opRotateX:{p:[0,0,0],a:1},opRotateY:{p:[0,0,0],a:1},opRotateZ:{p:[0,0,0],a:1},opRotateE:{p:[0,0,0],e:[1,0,0],a:1},opScale:{p:[0,0,0],s:1},opTransform:{p:[0,0,0],transform:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]},opSymmetryX:{p:[0,0,0]},opSymmetryY:{p:[0,0,0]},opSymmetryZ:{p:[0,0,0]},opInfArray:{p:[0,0,0],c:[1,1,1]},opLimArray:{p:[0,0,0],c:1,lim:[10,10,10]}},PRIMITIVE_OPS:{opElongate:{p:[0,0,0],h:[1,1,1]},opElongateCorrect:{p:[0,0,0],h:[1,1,1]},opRound:{p:[0,0,0],r:1},opOnion:{d:1,thickness:.1},opExtrusion:{d:1,z:0,h:1},opRevolution:{p:[0,0,0],o:1},length4:{p:[0,0,0]},length6:{p:[0,0,0]},length8:{p:[0,0,0]}}};const Rh={p:{human_name:"Point",description:"The 3D point at which to evaluate the operation.",contextual:!0},d:{human_name:"Distance",description:"The signed distance input to the primitive operation.",contextual:!0},d1:{human_name:"First Distance",description:"The first signed distance input for the boolean/displacement operation.",contextual:!0},d2:{human_name:"Second Distance",description:"The second signed distance input for the boolean/displacement operation.",contextual:!0}},my={DISTANCE_FUNCTIONS:{sdSphere:{r:{human_name:"Radius",description:"Radius of the sphere.",contextual:!1}},sdEllipsoid:{r:{human_name:"Radii",description:"Ellipsoid radii along X, Y and Z axes.",contextual:!1}},sdBox:{b:{human_name:"Half-size",description:"Half-sizes of the box on each axis.",contextual:!1}},sdRoundBox:{b:{human_name:"Half-size",description:"Half-sizes of the box on each axis.",contextual:!1},r:{human_name:"Corner Radius",description:"Radius used to round the box edges.",contextual:!1}},sdBoxFrame:{b:{human_name:"Half-size",description:"Half-sizes of the box on each axis.",contextual:!1},e:{human_name:"Edge Thickness",description:"Thickness of the frame edges.",contextual:!1}},sdGyroid:{h:{human_name:"Threshold",description:"Threshold parameter controlling the gyroid.",contextual:!1}},sdTorus:{R:{human_name:"Major Radius",description:"Distance from the centre of the tube to torus centre.",contextual:!1},r:{human_name:"Minor Radius",description:"Radius of the tube itself.",contextual:!1}},sdCappedTorus:{R:{human_name:"Major Radius",description:"Distance from the centre of the tube to torus centre.",contextual:!1},r:{human_name:"Minor Radius",description:"Radius of the tube itself.",contextual:!1},sincos:{human_name:"Sine/Cosine",description:"Precomputed sine and cosine for cap orientation.",contextual:!1}},sdLink:{R:{human_name:"Link Radius",description:"Main radius of the link shape.",contextual:!1},r:{human_name:"Tube Radius",description:"Radius of the linking tube.",contextual:!1},le:{human_name:"Extension",description:"Length extension beyond the ring.",contextual:!1}},sdCapsule:{a:{human_name:"Endpoint A",description:"First endpoint of the capsule.",contextual:!1},b:{human_name:"Endpoint B",description:"Second endpoint of the capsule.",contextual:!1},r:{human_name:"Radius",description:"Radius around the line segment.",contextual:!1}},sdVerticalCapsule:{h:{human_name:"Height",description:"Height of the vertical capsule.",contextual:!1},r:{human_name:"Radius",description:"Radius of the vertical capsule.",contextual:!1}},sdCylinder:{a:{human_name:"Base Point",description:"One end of the cylinder's axis.",contextual:!1},b:{human_name:"Top Point",description:"Other end of the cylinder's axis.",contextual:!1},r:{human_name:"Radius",description:"Radius of the cylinder.",contextual:!1}},sdVerticalCylinder:{h:{human_name:"Half-height",description:"Half the height of the vertical cylinder.",contextual:!1},r:{human_name:"Radius",description:"Radius of the vertical cylinder.",contextual:!1}},sdRoundedCylinder:{h:{human_name:"Half-height",description:"Half the height of the cylinder.",contextual:!1},r:{human_name:"Radius",description:"Radius of the cylinder.",contextual:!1},re:{human_name:"Edge Radius",description:"Radius for the rounded edges.",contextual:!1}},sdInfiniteCylinder:{c:{human_name:"Axis Center",description:"XY center and Z-radius for infinite cylinder.",contextual:!1}},sdCone:{h:{human_name:"Height",description:"Height of the cone from apex to base.",contextual:!1},sincos:{human_name:"Sine/Cosine",description:"Sine and cosine of the cone angle.",contextual:!1}},sdConeBound:{h:{human_name:"Height",description:"Height of the cone from apex to base.",contextual:!1},sincos:{human_name:"Sine/Cosine",description:"Sine and cosine of the cone bound angle.",contextual:!1}},sdInfiniteCone:{sincos:{human_name:"Sine/Cosine",description:"Sine and cosine for the infinite cone angle.",contextual:!1}},sdCappedVerticalCone:{h:{human_name:"Height",description:"Height of the vertical cone.",contextual:!1},r1:{human_name:"Base Radius",description:"Radius at the base of the cone.",contextual:!1},r2:{human_name:"Top Radius",description:"Radius at the tip of the cone.",contextual:!1}},sdCappedCone:{a:{human_name:"Point A",description:"First apex point of the capped cone.",contextual:!1},b:{human_name:"Point B",description:"Second apex point of the capped cone.",contextual:!1},ra:{human_name:"Radius A",description:"Radius at point A.",contextual:!1},rb:{human_name:"Radius B",description:"Radius at point B.",contextual:!1}},sdRoundVerticalCone:{h:{human_name:"Height",description:"Height of the vertical cone.",contextual:!1},r1:{human_name:"Base Radius",description:"Radius at the base.",contextual:!1},r2:{human_name:"Tip Radius",description:"Radius at the tip.",contextual:!1}},sdRoundCone:{a:{human_name:"Point A",description:"First control point of the round cone.",contextual:!1},b:{human_name:"Point B",description:"Second control point of the round cone.",contextual:!1},r1:{human_name:"Radius A",description:"Radius at point A.",contextual:!1},r2:{human_name:"Radius B",description:"Radius at point B.",contextual:!1}},sdSolidAngle:{sincos:{human_name:"Sine/Cosine",description:"Sine and cosine defining the solid angle.",contextual:!1},r:{human_name:"Radius",description:"Threshold radius for the solid angle.",contextual:!1}},sdPlane:{n:{human_name:"Normal",description:"Unit normal vector of the plane.",contextual:!1},h:{human_name:"Offset",description:"Signed distance from origin along the normal.",contextual:!1}},sdOctahedron:{s:{human_name:"Size",description:"Scale of the octahedron.",contextual:!1}},sdOctahedronBound:{s:{human_name:"Size",description:"Scale of the octahedron bound.",contextual:!1}},sdPyramid:{h:{human_name:"Height",description:"Height of the pyramid.",contextual:!1}},sdHexPrism:{h:{human_name:"Heights",description:"XY half-heights for the hexagonal prism.",contextual:!1}},sdTriPrism:{h:{human_name:"Heights",description:"Half-height & half-thickness for triangular prism.",contextual:!1}},sdBezier:{A:{human_name:"Control A",description:"First control point of the quadratic Bézier.",contextual:!1},B:{human_name:"Control B",description:"Second control point of the quadratic Bézier.",contextual:!1},C:{human_name:"Control C",description:"End point of the quadratic Bézier.",contextual:!1}},udTriangle:{a:{human_name:"Vertex A",description:"First vertex of the triangle.",contextual:!1},b:{human_name:"Vertex B",description:"Second vertex of the triangle.",contextual:!1},c:{human_name:"Vertex C",description:"Third vertex of the triangle.",contextual:!1}}},BOOLEAN_OPS:{opChamferUnion:{r:{human_name:"Radius",description:"Chamfer radius for union.",contextual:!1}},opChamferSubtract:{r:{human_name:"Radius",description:"Chamfer radius for subtraction.",contextual:!1}},opChamferIntersect:{r:{human_name:"Radius",description:"Chamfer radius for intersection.",contextual:!1}},opSmoothUnion:{k:{human_name:"Blend Factor",description:"Smoothness factor for union.",contextual:!1}},opSmoothSubtract:{k:{human_name:"Blend Factor",description:"Smoothness factor for subtraction.",contextual:!1}},opSmoothIntersect:{k:{human_name:"Blend Factor",description:"Smoothness factor for intersection.",contextual:!1}}},DISPLACEMENT_OPS:{opTwist:{k:{human_name:"Twist Strength",description:"Twist applied per unit Y.",contextual:!1}},opCheapBend:{k:{human_name:"Bend Strength",description:"Bend applied per unit X.",contextual:!1}}},POSITIONING_OPS:{opTranslate:{t:{human_name:"Translation",description:"Vector by which to translate.",contextual:!1}},opRotateX:{a:{human_name:"Angle",description:"Rotation angle around X-axis (rad).",contextual:!1}},opRotateY:{a:{human_name:"Angle",description:"Rotation angle around Y-axis (rad).",contextual:!1}},opRotateZ:{a:{human_name:"Angle",description:"Rotation angle around Z-axis (rad).",contextual:!1}},opRotateE:{e:{human_name:"Axis",description:"Unit vector defining rotation axis.",contextual:!1},a:{human_name:"Angle",description:"Rotation angle about axis (rad).",contextual:!1}},opScale:{s:{human_name:"Scale Factor",description:"Uniform scale to apply.",contextual:!1}},opTransform:{transform:{human_name:"Matrix",description:"4×4 transform matrix to apply.",contextual:!1}},opInfArray:{c:{human_name:"Spacing",description:"Vector spacing for infinite repetition.",contextual:!1}},opLimArray:{c:{human_name:"Spacing",description:"Step distance for repetition.",contextual:!1},lim:{human_name:"Limits",description:"Max repeats along each axis.",contextual:!1}}},PRIMITIVE_OPS:{opElongate:{h:{human_name:"Limits",description:"Extent vector for elongation.",contextual:!1}},opElongateCorrect:{h:{human_name:"Limits",description:"Extent vector for elongation.",contextual:!1}},opRound:{r:{human_name:"Radius",description:"Amount to round the primitive.",contextual:!1}},opOnion:{thickness:{human_name:"Thickness",description:"Onion shell thickness.",contextual:!1}},opExtrusion:{z:{human_name:"Z-offset",description:"Starting Z value for extrusion.",contextual:!1},h:{human_name:"Half-height",description:"Half-height of the extrusion.",contextual:!1}},opRevolution:{o:{human_name:"Radius",description:"Radius of revolution around Y-axis.",contextual:!1}}}};Object.keys(Io).forEach(e=>{Object.keys(Io[e]).forEach(t=>{const n=Io[e][t];n.meta=n.meta||{},n.getInstance=function(){const o={};for(const[r,i]of Object.entries(n.args))Xr[e]?.has(r)||n.defaults&&r in n.defaults&&(o[r]=JSON.parse(JSON.stringify(n.defaults[r])));return{op:t,args:o,material:e==="DISTANCE_FUNCTIONS"?{r:5,g:1,b:0,a:1}:void 0,modifiers:e==="DISTANCE_FUNCTIONS"?[{op:"opTranslate",args:{t:[0,-.5,0]}},{op:"opRotateY",args:{a:0}},{op:"opRotateX",args:{a:0}},{op:"opRotateZ",args:{a:0}},{op:"opScale",args:{s:1}}]:void 0,children:e==="BOOLEAN_OPS"?[]:void 0}},Object.keys(n.args).forEach(o=>{if(!Xr[e]?.has(o)){const a=py[e]?.[t]?.[o];a!==void 0?(n.defaults=n.defaults||{},o in n.defaults||(n.defaults[o]=a)):console.warn(`No default for ${e}.${t}.${o}`)}if(Xr[e]?.has(o))Rh[o]&&(n.meta[o]=Rh[o]);else{const a=my[e]?.[t]?.[o];a&&(n.meta[o]=a)}})})});class vy{constructor(){Object.assign(this,Io),Object.entries(Io).forEach(([o,a])=>{Object.values(a).forEach(s=>{const r=hy[s.fn_name];s.GLSL={args:r.args,returns:r.returns||s.returns,body:r.body},s.category=o,this[s.fn_name]=s})});const t={},n={};for(const o of Object.keys(Io)){t[o]=this[o];for(const a of Object.keys(this[o]))n[a]=this[a]}Object.defineProperty(this,"_categories",{value:t,writable:!1,enumerable:!1,configurable:!1}),Object.defineProperty(this,"_functions",{value:n,writable:!1,enumerable:!1,configurable:!1})}get $categories(){return this._categories}get $functions(){return this._functions}}let eo=new vy;const gy=["ul","ol"],Ks=Ot({name:"QList",props:{...Kn,bordered:Boolean,dense:Boolean,separator:Boolean,padding:Boolean,tag:{type:String,default:"div"}},setup(e,{slots:t}){const n=wt(),o=Yn(e,n.proxy.$q),a=D(()=>gy.includes(e.tag)?null:"list"),s=D(()=>"q-list"+(e.bordered===!0?" q-list--bordered":"")+(e.dense===!0?" q-list--dense":"")+(e.separator===!0?" q-list--separator":"")+(o.value===!0?" q-list--dark":"")+(e.padding===!0?" q-list--padding":""));return()=>ae(e.tag,{class:s.value,role:a.value},Ft(t.default))}});function yy(e){const t=document.createElement("textarea");t.value=e,t.contentEditable="true",t.style.position="fixed";const n=()=>{};b0(n),document.body.appendChild(t),t.focus(),t.select();const o=document.execCommand("copy");return t.remove(),Ec(n),o}function S0(e){return navigator.clipboard!==void 0?navigator.clipboard.writeText(e):new Promise((t,n)=>{const o=yy(e);o?t(!0):n(o)})}function k0(){return Rt(ug)}/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ah=e=>e==="";/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=e=>{const t=_y(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zi={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=({name:e,iconNode:t,absoluteStrokeWidth:n,"absolute-stroke-width":o,strokeWidth:a,"stroke-width":s,size:r=Zi.width,color:i=Zi.stroke,...l},{slots:c})=>ae("svg",{...Zi,...l,width:r,height:r,stroke:i,"stroke-width":Ah(n)||Ah(o)||n===!0||o===!0?Number(a||s||Zi["stroke-width"])*24/Number(r):a||s||Zi["stroke-width"],class:xy("lucide",l.class,...e?[`lucide-${Oh(wy(e))}-icon`,`lucide-${Oh(e)}`]:["lucide-icon"]),...!c.default&&!by(l)&&{"aria-hidden":"true"}},[...t.map(d=>ae(...d)),...c.default?[c.default()]:[]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=(e,t)=>(n,{slots:o,attrs:a})=>ae(Sy,{...a,...n,iconNode:t,name:e},o);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=Le("box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=Le("camera-off",[["path",{d:"M14.564 14.558a3 3 0 1 1-4.122-4.121",key:"1rnrzw"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175",key:"1x3arw"}],["path",{d:"M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344",key:"1i84u0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=Le("camera",[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=Le("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ff=Le("chevron-right",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=Le("circle-check",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=Le("circle-dashed",[["path",{d:"M10.1 2.182a10 10 0 0 1 3.8 0",key:"5ilxe3"}],["path",{d:"M13.9 21.818a10 10 0 0 1-3.8 0",key:"11zvb9"}],["path",{d:"M17.609 3.721a10 10 0 0 1 2.69 2.7",key:"1iw5b2"}],["path",{d:"M2.182 13.9a10 10 0 0 1 0-3.8",key:"c0bmvh"}],["path",{d:"M20.279 17.609a10 10 0 0 1-2.7 2.69",key:"1ruxm7"}],["path",{d:"M21.818 10.1a10 10 0 0 1 0 3.8",key:"qkgqxc"}],["path",{d:"M3.721 6.391a10 10 0 0 1 2.7-2.69",key:"1mcia2"}],["path",{d:"M6.391 20.279a10 10 0 0 1-2.69-2.7",key:"1fvljs"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=Le("circle-question-mark",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0=Le("circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=Le("code",[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=Le("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=Le("database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=Le("eye-off",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=Le("eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=Le("file-plus",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M9 15h6",key:"cctwl0"}],["path",{d:"M12 18v-6",key:"17g6i2"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=Le("file-up",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=Le("file-x",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m14.5 12.5-5 5",key:"b62r18"}],["path",{d:"m9.5 12.5 5 5",key:"1rk7el"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=Le("files",[["path",{d:"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8",key:"14sh0y"}],["path",{d:"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z",key:"1970lx"}],["path",{d:"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1",key:"l4dndm"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=Le("focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=Le("folder-lock",[["rect",{width:"8",height:"5",x:"14",y:"17",rx:"1",key:"19aais"}],["path",{d:"M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5",key:"1w6v7t"}],["path",{d:"M20 17v-2a2 2 0 1 0-4 0v2",key:"pwaxnr"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=Le("folder-open",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0=Le("folder-sync",[["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5",key:"1dkoa9"}],["path",{d:"M12 10v4h4",key:"1czhmt"}],["path",{d:"m12 14 1.535-1.605a5 5 0 0 1 8 1.5",key:"lvuxfi"}],["path",{d:"M22 22v-4h-4",key:"1ewp4q"}],["path",{d:"m22 18-1.535 1.605a5 5 0 0 1-8-1.5",key:"14ync0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=Le("folder-x",[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}],["path",{d:"m9.5 10.5 5 5",key:"ra9qjz"}],["path",{d:"m14.5 10.5-5 5",key:"l2rkpq"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=Le("globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=Le("grip-vertical",[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=Le("history",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=Le("layout-grid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qm=Le("list-tree",[["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"M3 10a2 2 0 0 0 2 2h3",key:"1npucw"}],["path",{d:"M3 5v12a2 2 0 0 0 2 2h3",key:"x1gjn2"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=Le("maximize-2",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=Le("menu",[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=Le("memory-stick",[["path",{d:"M12 12v-2",key:"fwoke6"}],["path",{d:"M12 18v-2",key:"qj6yno"}],["path",{d:"M16 12v-2",key:"heuere"}],["path",{d:"M16 18v-2",key:"s1ct0w"}],["path",{d:"M2 11h1.5",key:"15p63e"}],["path",{d:"M20 18v-2",key:"12ehxp"}],["path",{d:"M20.5 11H22",key:"khsy7a"}],["path",{d:"M4 18v-2",key:"1c3oqr"}],["path",{d:"M8 12v-2",key:"1mwtfd"}],["path",{d:"M8 18v-2",key:"qcmpov"}],["rect",{x:"2",y:"6",width:"20",height:"10",rx:"2",key:"1qcswk"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=Le("monitor-off",[["path",{d:"M12 17v4",key:"1riwvh"}],["path",{d:"M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826",key:"cv7jms"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M8 21h8",key:"1ev6f3"}],["path",{d:"M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042",key:"z8ni2w"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=Le("monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=Le("move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=Le("panel-left",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=Le("panel-right",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=Le("pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=Le("redo-2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=Le("refresh-cw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=Le("rotate-3d",[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",key:"10n0gc"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814",key:"16shm9"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",key:"1lxi77"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=Le("rotate-ccw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=Le("save-all",[["path",{d:"M10 2v3a1 1 0 0 0 1 1h5",key:"1xspal"}],["path",{d:"M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6",key:"1ra60u"}],["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z",key:"1yve0x"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=Le("save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=Le("scaling",[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M14 15H9v-5",key:"pi4jk9"}],["path",{d:"M16 3h5v5",key:"1806ms"}],["path",{d:"M21 3 9 15",key:"15kdhq"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=Le("scan-eye",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0",key:"11ak4c"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=Le("settings",[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Im=Le("shapes",[["path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",key:"1bo67w"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1",key:"1bkyp8"}],["circle",{cx:"17.5",cy:"17.5",r:"3.5",key:"w3z12y"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=Le("sliders-horizontal",[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0=Le("sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=Le("trash-2",[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=Le("triangle-alert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=Le("undo-2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=Le("video",[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]]);/**
 * @license lucide-vue-next v1.0.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=Le("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function ii(e,t){e.selection=t?[t]:[],e.selected_shape_id=t||0}function R0(e,t){if(t){if(e.selected_shape_id===t){e.selection=e.selection.filter(n=>n!==t),e.selected_shape_id=0;return}e.selection.includes(t)||(e.selection=[...e.selection,t]),e.selected_shape_id=t}}function ib(e,t){e.selection=[...new Set([...e.selection,...t])],e.selected_shape_id=t.at(-1)??e.selected_shape_id}function lb(e,t){const n=[];t.traverse(o=>o.parent&&n.push(o.id)),e.selection=n,n.includes(e.selected_shape_id)||(e.selected_shape_id=n.at(-1)??0)}function Nf(e){ii(e,0)}function Ir(e,t,n=!1){const o=new Set(e.selection);return[...o].map(s=>t.findNodeById(s)).filter(s=>s&&(n||s.parent)).filter(s=>{for(let r=s.parent;r;r=r.parent)if(o.has(r.id))return!1;return!0})}function cb(e,t){t&&!e.selection.includes(t)&&(e.selection=[t])}function db(e,t,n){let o=null,a=[];const s=()=>Ir(t,n,!0).map(c=>e.getMeshByName("node_"+c.id)).filter(Boolean);function r(){const c=s();return c.length<2?c[0]??null:(o??=Object.assign(yl.CreateBox("selection",{size:1},e),{isVisible:!1,isPickable:!1}),a.length||(o.rotationQuaternion=Qt.Identity(),o.scaling.setAll(1),o.position=c.reduce((d,u)=>d.addInPlace(u.getAbsolutePosition()),ce.Zero()).scaleInPlace(1/c.length),o.computeWorldMatrix(!0)),o)}function i(){if(!(a.length||r()!==o)){a=s();for(const c of a)c.setParent(o)}}function l(){for(const c of a)c.setParent(null);a=[]}return{handle:r,hold:i,release:l}}const Nm=(e,t)=>e.selection.map(n=>t.findNodeById(n)).filter(Boolean),Gf=e=>[...new Set(e.filter(t=>t?.parent).map(t=>t.id))],Gm=e=>e.children.flatMap(t=>[t,...Gm(t)]);function ll(e,t,n=!1){const o=n?[...new Set([...e.selection,...t])]:t;e.selection=o,o.includes(e.selected_shape_id)||(e.selected_shape_id=o.at(-1)??0)}const Vm={children:{label:"Children",of:e=>e.flatMap(Gm)},immediate:{label:"Immediate Children",of:e=>e.flatMap(t=>t.children)},parent:{label:"Parent",of:e=>e.map(t=>t.parent)},siblings:{label:"Siblings",of:e=>e.flatMap(t=>t.parent?.children??[])},type:{label:"Type",of:(e,t)=>{const n=new Set(e.map(a=>a.op)),o=[];return t.traverse(a=>n.has(a.op)&&o.push(a)),o}}},ub=(e,t,n)=>ll(e,Gf(Vm[n].of(Nm(e,t),t)),!0);function Um(e,t,n){const o=e.key.toLowerCase(),a=e.ctrlKey||e.metaKey,s=()=>Nm(t,n),r=o==="a"&&!a&&!e.shiftKey?()=>e.altKey?Nf(t):lb(t,n):o==="i"&&a?()=>{const i=[];n.traverse(l=>l.parent&&!t.selection.includes(l.id)&&i.push(l.id)),ll(t,i)}:(e.code==="BracketLeft"||e.code==="BracketRight")&&!a?()=>{const i=e.code==="BracketLeft";ll(t,Gf(s().flatMap(l=>i?[l.parent]:l.children)),e.shiftKey)}:a&&(o==="+"||o==="="||e.code==="NumpadAdd")?()=>ll(t,Gf(s().flatMap(i=>[i.parent,...i.children])),!0):a&&(o==="-"||e.code==="NumpadSubtract")?()=>{const i=new Set(t.selection);ll(t,s().filter(l=>(!l.parent?.parent||i.has(l.parent.id))&&l.children.every(c=>i.has(c.id))).map(l=>l.id))}:o==="g"&&e.shiftKey&&!a&&!e.altKey?()=>t.selectGrouped=(t.selectGrouped??0)+1:null;return r?(e.preventDefault(),r(),!0):!1}const Yt=(e,t,n)=>({r:e,g:t,b:n}),fb=e=>"default"in e,Ph=e=>e&&typeof e=="object"&&"r"in e,$h=e=>e&&typeof e=="object"&&"x"in e,zr=(e,t)=>Number.isFinite(e)?e:t;function A0(e,t){if(!fb(e))return Object.fromEntries(Object.entries(e).map(([o,a])=>[o,A0(a,t?.[o])]));const n=e.default;return e.choices?e.choices.includes(t)?t:n:typeof n=="boolean"?typeof t=="boolean"?t:n:$h(n)?$h(t)?{x:zr(t.x,n.x),y:zr(t.y,n.y)}:{...n}:Ph(n)?Ph(t)?{r:zr(t.r,n.r),g:zr(t.g,n.g),b:zr(t.b,n.b)}:{...n}:Math.min(e.max,Math.max(e.min,zr(t,n)))}const Vf=Math.PI/180,O0=["solid","gradient","sky"],hb={sky:{kind:{default:"solid",choices:O0},zenith:{default:Yt(.28,.29,.31)},horizon:{default:Yt(.28,.29,.31)},ground:{default:Yt(.28,.29,.31)}},sun:{elevation:{default:50,min:-90,max:90},azimuth:{default:135,min:-360,max:360},colour:{default:Yt(1,1,1)},strength:{default:1,min:0,max:20},size:{default:.53,min:0,max:30},visible:{default:!1}},ambient:{default:.3,min:0,max:2},fog:{colour:{default:Yt(.28,.29,.31)},density:{default:0,min:0,max:1}}},Xa=e=>A0(hb,e),pb=({r:e,g:t,b:n})=>{const o=.2126*e+.7152*t+.0722*n,a=s=>+(.45*(o+.4*(s-o))).toFixed(3);return Yt(a(e),a(t),a(n))},Ll=(e,t,n)=>({kind:e,zenith:t,horizon:n,ground:pb(n)}),mb={studio:{title:"Studio grey",world:Xa({})},clearDay:{title:"Clear day",world:Xa({sky:Ll("sky",Yt(.18,.42,.85),Yt(.7,.82,.95)),sun:{elevation:45,azimuth:150,colour:Yt(1,.96,.88),strength:1.2,size:2,visible:!0},ambient:.35,fog:{colour:Yt(.7,.82,.95),density:0}})},sunset:{title:"Sunset",world:Xa({sky:Ll("sky",Yt(.16,.18,.42),Yt(.98,.55,.28)),sun:{elevation:6,azimuth:200,colour:Yt(1,.62,.34),strength:1.1,size:3,visible:!0},ambient:.25,fog:{colour:Yt(.9,.55,.38),density:.01}})},overcast:{title:"Overcast",world:Xa({sky:Ll("gradient",Yt(.62,.65,.68),Yt(.78,.8,.82)),sun:{elevation:70,azimuth:120,colour:Yt(.92,.94,1),strength:.45,size:0,visible:!1},ambient:.65,fog:{colour:Yt(.78,.8,.82),density:.02}})},night:{title:"Night",world:Xa({sky:Ll("gradient",Yt(.01,.02,.06),Yt(.06,.09,.18)),sun:{elevation:35,azimuth:230,colour:Yt(.62,.72,1),strength:.5,size:1.5,visible:!0},ambient:.12})}};function vb({elevation:e,azimuth:t}){const n=e*Vf,o=t*Vf;return[Math.cos(n)*Math.sin(o),Math.sin(n),Math.cos(n)*Math.cos(o)]}const Ji=({r:e,g:t,b:n},o=1)=>[e*o,t*o,n*o];function Sl(e){const t=Xa(e);return{skyKind:O0.indexOf(t.sky.kind),zenith:Ji(t.sky.zenith),horizon:Ji(t.sky.horizon),ground:Ji(t.sky.ground),sunDirection:vb(t.sun),sunColour:Ji(t.sun.colour,t.sun.strength),sunDisc:t.sun.visible&&t.sun.size>0?Math.cos(t.sun.size/2*Vf):1,ambient:t.ambient,fogColour:Ji(t.fog.colour),fogDensity:t.fog.density}}const Ih=(e,t,n)=>e.map((o,a)=>o+(t[a]-o)*n),Dh=e=>e*e*(3-2*e);function Lm(e,[t,n,o],{disc:a=!0}={}){if(e.skyKind===0)return e.horizon;const s=Math.max(-1,Math.min(1,n));let r=s>=0?Ih(e.horizon,e.zenith,e.skyKind===2?Math.sqrt(s):Dh(s)):Ih(e.horizon,e.ground,Dh(Math.min(1,-s*4)));if(e.skyKind===2&&s>=0){const l=Math.max(0,t*e.sunDirection[0]+n*e.sunDirection[1]+o*e.sunDirection[2]);r=r.map((c,d)=>c+e.sunColour[d]*.25*l**8)}const i=t*e.sunDirection[0]+n*e.sunDirection[1]+o*e.sunDirection[2];return a&&e.sunDisc<1&&i>e.sunDisc?e.sunColour.map(l=>Math.max(l,1)):r}const gb={glsl:{v:e=>`vec3(${e.map(t=>t.toFixed(4)).join(", ")})`,constant:(e,t,n)=>`const ${{v:"vec3",f:"float"}[e]} ${t} = ${n};`,light:e=>`vec3 skyLight(vec3 d) {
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
`,up:"let up = clamp(d.y, -1.0, 1.0);",blend:(e,t,n,o)=>`var c = select(mix(${e}, ${n}, smoothstep(0.0, 1.0, min(1.0, -up * 4.0))), mix(${e}, ${t}, ${o?"sqrt(max(up, 0.0))":"smoothstep(0.0, 1.0, up)"}), up >= 0.0);`,max1:"max(SUN_COLOUR, vec3f(1.0))"}},cl={wgsl:`fn filmic(c: vec3f) -> vec3f {
  let l = max(dot(c, vec3f(0.2126, 0.7152, 0.0722)), 1e-6);
  let curve = l * (2.51 * l + 0.03) / (l * (2.43 * l + 0.59) + 0.14);
  return pow(clamp(c * (curve / l), vec3f(1e-9), vec3f(1.0)), vec3f(1.0 / 2.2));
}`,glsl:`vec3 filmic(vec3 c) {
  float l = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
  float curve = l * (2.51 * l + 0.03) / (l * (2.43 * l + 0.59) + 0.14);
  return pow(clamp(c * (curve / l), 1e-9, 1.0), vec3(1.0 / 2.2));
}`};function yb(e,t){const n=gb[e],o=n.v,a=[n.constant("v","SUN_DIR",o(t.sunDirection)),n.constant("v","SUN_COLOUR",o(t.sunColour)),n.constant("f","AMBIENT",t.ambient.toFixed(4)),n.constant("v","FOG_COLOUR",o(t.fogColour)),n.constant("f","FOG_DENSITY",t.fogDensity.toFixed(5))],s=t.skyKind===0?`  return ${o(t.horizon)};`:[`  ${n.up}`,`  ${n.blend(o(t.horizon),o(t.zenith),o(t.ground),t.skyKind===2)}`,t.skyKind===2?n.if("up >= 0.0","c += SUN_COLOUR * 0.25 * pow(max(dot(d, SUN_DIR), 0.0), 8.0)").trimEnd():"","  return c;"].filter(Boolean).join(`
`),r=t.sunDisc<1?n.if(`dot(d, SUN_DIR) > ${t.sunDisc.toFixed(6)}`,`c = ${n.max1}`):"";return[...a,n.light(s),n.colour(r),cl[e]].join(`
`)}const Kr=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:rd,sin:Qa,cos:li,round:Yr}=Math;function bb(e,t,n,o,a,s,r){const i=t-a,l=n-s,c=o-r;return e[0]=i,e[1]=l,e[2]=c,e}function xb(e,t,n,o){return e[0]=t,e[1]=o,e[2]=-n,e}function _b(e,t,n,o){return e[0]=-o,e[1]=n,e[2]=t,e}function wb(e,t,n,o){return e[0]=n,e[1]=-t,e[2]=o,e}function Sb(e,t,n,o,a){const s=Qa(a),r=li(a),i=t,l=r*n+s*o,c=-s*n+r*o;return e[0]=i,e[1]=l,e[2]=c,e}function kb(e,t,n,o,a){const s=Qa(a),r=li(a),i=r*t-s*o,l=n,c=s*t+r*o;return e[0]=i,e[1]=l,e[2]=c,e}function zb(e,t,n,o,a){const s=Qa(a),r=li(a),i=r*t+s*n,l=-s*t+r*n,c=o;return e[0]=i,e[1]=l,e[2]=c,e}function Tb(e,t,n,o,a,s,r,i){const l=li(i),c=a*((a*t+s*n+r*o)*(1-l)),d=s*((a*t+s*n+r*o)*(1-l)),u=r*((a*t+s*n+r*o)*(1-l)),h=s*o-r*n,f=r*t-a*o,p=a*n-s*t,m=h*Qa(i),v=f*Qa(i),g=p*Qa(i),x=c-m,w=d-v,z=u-g,y=t*l,T=n*l,A=o*l,P=x+y,_=w+T,C=z+A;return e[0]=P,e[1]=_,e[2]=C,e}function Mb(e,t,n,o,a){const s=t/a,r=n/a,i=o/a;return e[0]=s,e[1]=r,e[2]=i,e}function Cb(e,t,n,o,a,s,r,i,l,c,d,u,h,f,p,m,v,g,x,w){const z=a*t,y=s*t,T=r*t,A=l*n,P=c*n,_=d*n,C=z+A,M=y+P,b=T+_,O=h*o,k=f*o,$=p*o,I=C+O,X=M+k,N=b+$,q=I+v,V=X+g,j=N+x;return e[0]=q,e[1]=V,e[2]=j,e}function Rb(e,t,n,o){const a=rd(t),s=n,r=o;return e[0]=a,e[1]=s,e[2]=r,e}function Ab(e,t,n,o){const a=t,s=rd(n),r=o;return e[0]=a,e[1]=s,e[2]=r,e}function Ob(e,t,n,o){const a=t,s=n,r=rd(o);return e[0]=a,e[1]=s,e[2]=r,e}function Eb(e,t,n,o,a,s,r){const i=t/a,l=n/s,c=o/r,d=Yr(i),u=Yr(l),h=Yr(c),f=a*d,p=s*u,m=r*h,v=t-f,g=n-p,x=o-m;return e[0]=v,e[1]=g,e[2]=x,e}function qb(e,t,n,o,a,s,r,i){const l=t/a,c=n/a,d=o/a,u=Yr(l),h=Yr(c),f=Yr(d),p=Kr(u,-s,s),m=Kr(h,-r,r),v=Kr(f,-i,i),g=p*a,x=m*a,w=v*a,z=t-g,y=n-x,T=o-w;return e[0]=z,e[1]=y,e[2]=T,e}function Pb(e,t,n,o,a,s,r){const i=Kr(t,-a,a),l=Kr(n,-s,s),c=Kr(o,-r,r),d=t-i,u=n-l,h=o-c;return e[0]=d,e[1]=u,e[2]=h,e}function $b(e,t,n,o,a){const s=Qa(a*n),r=li(a*n),i=r*t-s*o,l=s*t+r*o,c=n;return e[0]=i,e[1]=l,e[2]=c,e}function Ib(e,t,n,o,a){const s=Qa(a*t),r=li(a*t),i=r*t-s*n,l=s*t+r*n,c=o;return e[0]=i,e[1]=l,e[2]=c,e}function Db(e,t){return e-t}function Bb(e,t){return rd(e)-t}function Fb(e,t,n,o,a,s,r,i,l,c,d,u,h,f,p,m){const v=a*t+s*n+r*o+i,g=l*t+c*n+d*o+u,x=h*t+f*n+p*o+m;return e[0]=v,e[1]=g,e[2]=x,e}const jm=Object.freeze(Object.defineProperty({__proto__:null,op90RotateX:xb,op90RotateY:_b,op90RotateZ:wb,opAffine:Fb,opCheapBend:Ib,opElongate:Pb,opInfArray:Eb,opLimArray:qb,opOnion:Bb,opRotateE:Tb,opRotateX:Sb,opRotateY:kb,opRotateZ:zb,opRound:Db,opScale:Mb,opSymmetryX:Rb,opSymmetryY:Ab,opSymmetryZ:Ob,opTransform:Cb,opTranslate:bb,opTwist:$b},Symbol.toStringTag,{value:"Module"})),Qo=e=>Math.hypot(...e),jl=(e,t)=>e.map((n,o)=>(n+t[o])/2),Bh=(e,t=0)=>{const n=e.reduce((o,a)=>o.map((s,r)=>s+a[r]/e.length),[0,0,0]);return[...n,Math.max(...e.map(o=>Qo(o.map((a,s)=>a-n[s]))))+t]},Fh={sdSphere:({r:e})=>[0,0,0,Math.abs(e)],sdBox:({b:e})=>[0,0,0,Qo(e)],sdRoundBox:({b:e,r:t})=>[0,0,0,Qo(e)+Math.abs(t)],sdBoxFrame:({b:e})=>[0,0,0,Qo(e)],sdTorus:({R:e,r:t})=>[0,0,0,Math.abs(e)+Math.abs(t)],sdCappedTorus:({R:e,r:t})=>[0,0,0,Math.abs(e)+Math.abs(t)],sdLink:({R:e,r:t,le:n})=>[0,0,0,Math.abs(e)+Math.abs(t)+Math.abs(n)],sdCapsule:({a:e,b:t,r:n})=>[...jl(e,t),Qo(e.map((o,a)=>o-t[a]))/2+Math.abs(n)],sdVerticalCapsule:({h:e,r:t})=>[0,e/2,0,Math.abs(e)/2+Math.abs(t)],sdCylinder:({a:e,b:t,r:n})=>[...jl(e,t),Qo(e.map((o,a)=>o-t[a]))/2+Math.abs(n)],sdVerticalCylinder:({h:e,r:t})=>[0,0,0,Math.hypot(e,t)],sdRoundedCylinder:({h:e,r:t,re:n})=>[0,0,0,Math.hypot(Math.abs(e)+Math.abs(n),2*Math.abs(t))],sdCappedVerticalCone:({h:e,r1:t,r2:n})=>[0,0,0,Math.hypot(e,Math.max(Math.abs(t),Math.abs(n)))],sdCappedCone:({a:e,b:t,ra:n,rb:o})=>[...jl(e,t),Qo(e.map((a,s)=>a-t[s]))/2+Math.max(Math.abs(n),Math.abs(o))],sdRoundVerticalCone:({h:e,r1:t,r2:n})=>[0,e/2,0,Math.abs(e)/2+Math.max(Math.abs(t),Math.abs(n))],sdRoundCone:({a:e,b:t,r1:n,r2:o})=>[...jl(e,t),Qo(e.map((a,s)=>a-t[s]))/2+Math.max(Math.abs(n),Math.abs(o))],sdTaperedBox:({b1:e,b2:t,o:n,h:o,r:a})=>[n[0]/2,o/2,n[1]/2,Math.hypot(Math.max(e[0],t[0])+Math.abs(n[0])/2,o/2,Math.max(e[1],t[1])+Math.abs(n[1])/2)+Math.abs(a)],sdSolidAngle:({r:e})=>[0,0,0,Math.abs(e)],sdOctahedron:({s:e})=>[0,0,0,Math.abs(e)],sdPyramid:({h:e})=>[0,0,0,Math.hypot(Math.abs(e),.75)],sdHexPrism:({h:e})=>[0,0,0,Math.hypot(e[0]*1.155,e[1])],sdTriPrism:({h:e})=>[0,0,0,Math.hypot(e[0],e[1])],sdBezier:({A:e,B:t,C:n})=>Bh([e,t,n]),udTriangle:({a:e,b:t,c:n})=>Bh([e,t,n]),sdBunny:()=>[0,0,0,1],sdLpBox:({b:e})=>[0,0,0,Qo(e)],sdLpCone:({r:e,h:t})=>[0,0,0,Math.hypot(e,t)]},Nb={};function Wm(e,t){if(!e||!t)return null;const n=Qo([t[0]-e[0],t[1]-e[1],t[2]-e[2]]);if(n+t[3]<=e[3])return e;if(n+e[3]<=t[3])return t;const o=(n+e[3]+t[3])/2,a=(o-e[3])/n;return[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a,o]}const Ln=e=>({default:e,min:0,max:1}),Lu={default:Yt(1,1,1)},bc={r:Ln(1),g:Ln(1),b:Ln(1),a:Ln(1),metallic:Ln(0),roughness:Ln(.5),emissiveColor:{default:Yt(0,0,0)},emissiveIntensity:{default:1,min:0,max:100},clearCoat:{isEnabled:{default:!1},intensity:Ln(1),roughness:Ln(0),indexOfRefraction:{default:1.5,min:1,max:3},isTintEnabled:{default:!1},tintColor:Lu,tintThickness:{default:1,min:0,max:10}},sheen:{isEnabled:{default:!1},intensity:Ln(1),color:Lu,roughness:Ln(.5)},anisotropy:{isEnabled:{default:!1},intensity:Ln(1),direction:{default:{x:1,y:0}}},iridescence:{isEnabled:{default:!1},intensity:Ln(1),indexOfRefraction:{default:1.3,min:1,max:3},minimumThickness:{default:100,min:0,max:2e3},maximumThickness:{default:400,min:0,max:2e3}},subSurface:{isRefractionEnabled:{default:!1},refractionIntensity:Ln(1),indexOfRefraction:{default:1.5,min:1,max:3},isTranslucencyEnabled:{default:!1},translucencyIntensity:Ln(1),tintColor:Lu,tintColorAtDistance:{default:1,min:.001,max:100},minimumThickness:{default:0,min:0,max:10},maximumThickness:{default:1,min:0,max:10}}},E0=e=>A0(bc,e),Hm=new Set(["r","g","b","a","metallic","roughness"]),Xm=e=>Object.fromEntries(Object.entries(E0(e)).filter(([t])=>!Hm.has(t))),Gb=e=>!e||Object.keys(e).every(t=>Hm.has(t)),Vb=JSON.stringify(Xm({})),Ub=e=>Gb(e)?Vb:JSON.stringify(Xm(e)),Tr=(e,t)=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):t,Lb=(e={})=>[Tr(e.r,1),Tr(e.g,1),Tr(e.b,1),Tr(e.a,1),Tr(e.metallic,0),Tr(e.roughness,.5)],q0=new Set(["opTranslate","op90RotateX","op90RotateY","op90RotateZ","opRotateX","opRotateY","opRotateZ","opRotateE","opScale","opTransform"]),jb=e=>[...new Set([...e].map(t=>q0.has(t)?"opAffine":t))],vn=16,xc=1024,P0={f32:1,vec2:2,vec3:3,vec4:4},ci=e=>Je[e].kind==="combine"?0:Je[e].params.reduce((t,[,n])=>t+P0[n],0)+(Je[e].kind==="shape"?1:0),di=e=>Math.ceil(ci(e)/4),ju={m:[1,0,0,0,0,1,0,0,0,0,1,0],scale:1,folded:!1},Za=-2,no=-3,Wn=-4,id=3e38,Wb={opUnion:{below:()=>0,beyond:()=>0},opSmoothUnion:{below:e=>e/4,beyond:e=>e},opChamferUnion:{below:e=>e/2,beyond:e=>e},opSubtract:{below:()=>0,beyond:()=>0,cut:!0},opIntersect:{below:()=>0},opSmoothSubtract:{below:e=>e/4,beyond:e=>e,cut:!0},opSmoothIntersect:{below:e=>e/4},opChamferSubtract:{below:()=>0,beyond:e=>e,cut:!0},opChamferIntersect:{below:()=>0}},Hb=new Set(["opSubtract","opSmoothSubtract","opChamferSubtract"]),Xb=new Set(["opIntersect","opSmoothIntersect","opChamferIntersect"]),Km=e=>e.op?.startsWith("bjs"),_c=e=>Km(e)||Je[e.op]?.kind==="combine"&&(e.children??[]).every(_c),Kb={op:"sdSphere",args:{r:0},modifiers:[{op:"opTranslate",args:{t:[0,0,1e9]}}]},Yb=(e,t)=>e?t?e[3]<=t[3]?e:t:e:t,Wu=[0,0,0,3e38],Bn=3,Uf=3e38,Qb=new Set(["opSymmetryX","opSymmetryY","opSymmetryZ","opElongate"]),Nh=(e,t,n)=>e==="opDisplace"?t+n:Math.max(t,n),Hu=e=>e<Uf?e:Uf;function Gh({m:e,scale:t}){const n=[0,1,2].map(i=>[e[i],e[4+i],e[8+i]]),o=(i,l)=>i[0]*l[0]+i[1]*l[1]+i[2]*l[2],a=n.map(i=>Math.sqrt(o(i,i))),s=[[0,1],[1,2],[0,2]].map(([i,l])=>Math.abs(o(n[i],n[l]))/(a[i]*a[l])),r=Math.max(...s)<1e-6;return t*(r?Math.max(...a):Math.hypot(...a))}const Vc=new Set([Za,no,Wn]),Zb={sdEllipsoid:({r:e})=>[0,0,0,Math.max(...e.map(Math.abs))]},Xu=(e,t)=>Wm(e,e.map((n,o)=>o===t?-n:n)),Vh={opSymmetryX:e=>Xu(e,0),opSymmetryY:e=>Xu(e,1),opSymmetryZ:e=>Xu(e,2),opElongate:(e,t)=>[...e.slice(0,3),e[3]+Math.hypot(...t)]};function Ku(e,t){if(!e)return null;const[n,o,a,s,r,i,l,c,d,u,h,f]=t.m,p=n*(i*h-l*u)-o*(r*h-l*d)+a*(r*u-i*d),m=e[0]-s,v=e[1]-c,g=e[2]-f;return[((i*h-l*u)*m+(a*u-o*h)*v+(o*l-a*i)*g)/p,((l*d-r*h)*m+(n*h-a*d)*v+(a*r-n*l)*g)/p,((r*u-i*d)*m+(o*d-n*u)*v+(n*i-o*r)*g)/p,e[3]*t.scale]}function Yu(e,t){let n=0;return Object.fromEntries(Je[e].params.map(([o,a])=>{const s=t.slice(n,n+=P0[a]);return[o,s.length===1?s[0]:s]}))}const Jb=(e,t)=>(Array.isArray(e)?e:[e??0]).slice(0,P0[t]),wc=(e,t={})=>e==="opTransform"?t.transform:Je[e].params.flatMap(([n,o])=>Jb(t[n],o)),ex=e=>({m:[e[0],e[4],e[8],e[12],e[1],e[5],e[9],e[13],e[2],e[6],e[10],e[14]],scale:1/Math.hypot(e[0],e[1],e[2])}),Wl=new Float64Array(3);function Uc(e,t){const n=wc(e,t),o=(i,l,c)=>(jm[e](Wl,i,l,c,...n),[Wl[0],Wl[1],Wl[2]]),a=o(0,0,0),s=[o(1,0,0),o(0,1,0),o(0,0,1)].map(i=>i.map((l,c)=>l-a[c]));return{m:[0,1,2].flatMap(i=>[s[0][i],s[1][i],s[2][i],a[i]]),scale:1/Math.hypot(...s[0])}}function Lf(e,t){const n=[];for(let o=0;o<3;o++)for(let a=0;a<4;a++){let s=a===3?t.m[4*o+3]:0;for(let r=0;r<3;r++)s+=t.m[4*o+r]*e.m[4*r+a];n.push(s)}return{m:n,scale:e.scale*t.scale,folded:!0}}function ui(e){Km(e)&&(e={op:"opUnion",args:{},modifiers:[],children:[]});const t=[],n=[],o=[],a=[],s=k=>a.includes(k)?a.indexOf(k):a.push(k)-1,r=[],i=new Set;let l=0,c=0,d=1,u=0;const h=k=>{const $=k==="point"?d++:u++;if($>=vn)throw new Error(`a scene this deep needs more than ${vn} ${k} registers`);return $},f=(k,$,I,X,N)=>{const q={bound:Za,cut:no,first:Wn}[k];for(q===void 0&&i.add(k),["shape","combine"].includes(Je[k]?.kind)&&c++,r.push(`${k} ${$} ${I}`),t.push(q??Je[k].code,$,I,X,...N);t.length%4;)t.push(0)};let p=-1;const m=(k,$)=>{if(p=-1,!$.folded)return k;const I=h("point");return p=t.length+4,f("opAffine",I,k,0,$.m),I};let v=null,g=!0,x=0;const w=(k,$)=>{for(let I=0;I<$.length;I++)v[k+I]=$[I]},z=(k,$)=>{let I=-1,X=null;const N=$.op==="opTransform"?null:Uc($.op,$.args);return()=>I===x?X:(I=x,X=Lf(k(),N??ex($.args.transform)))};function y(k,$,I,X,N=1,q=()=>ju){const V=d,j=[];for(const J of k.modifiers??[])if(q0.has(J.op))I=Lf(I,Uc(J.op,J.args)),q=z(q,J);else if(Je[J.op]?.kind==="warp"){g=!1,N*=Gh(I)/I.scale*(Qb.has(J.op)?1:1/0),j.push({op:J.op,values:wc(J.op,J.args),move:I}),$=m($,I),I={...ju,scale:I.scale};const re=h("point");f(J.op,re,$,0,j.at(-1).values),$=re}const W=Je[k.op]?.kind;let Q=null,ne=null,ie=null,ee=1/0;const we=(k.children??[]).filter(J=>!_c(J));if(W==="combine"&&we.length){const J=(k.args?.[Je[k.op].params[0]?.[0]]??0)*I.scale,re=Wb[k.op],Be=re?.beyond&&$===0,Ue=(he,ue=re?.cut?"cut":"bound")=>{if(!Be)return he();const Ee=t.length,ke=ee;f(ue,X,0,re.beyond(J),[...Wu,l++,0,0,ue==="first"?-1:Qe]);const Ce=he();return t[Ee+2]=(t.length-Ee)/4-Bn,t.splice(Ee+4,4,...Ce.sphere??Wu),t[Ee+9]=Hu(Ce.lipschitz),ue!=="first"&&(t[Ee+10]=Hu(ke)),{...Ce,refill:()=>{const qe=Ce.refill();return w(Ee+4,qe.sphere??Wu),qe}}},Qe=Be&&!re.cut?l:-1,We=()=>y(we[0],$,I,X,N,q),Ae=Be&&!re.cut?Ue(We,"first"):We();({sphere:ne,holds:ie,lipschitz:ee}=Ae);const L=he=>Ue(()=>{const ue=h("distance"),Ee=y(he,$,I,ue,N,q);return f(k.op,X,ue,J,[]),u--,ee=Nh(k.op,ee,Ee.lipschitz),Ee}),le=Xb.has(k.op)?Yb:Wm,pe=(he,ue)=>({sphere:le(he.sphere,ue.sphere),holds:le(he.holds,ue.holds)}),be=(he,ue)=>({...pe(he,ue),lipschitz:Nh(k.op,he.lipschitz,ue.lipschitz),refill:()=>pe(he.refill(),ue.refill())}),He=he=>{if(he.length<4||re?.cut)return he.map(L).reduce(be);const ue=he.length>>1;return Ue(()=>be(He(he.slice(0,ue)),He(he.slice(ue))))},Re=we.length>1?He(we.slice(1)):{sphere:ne,holds:ie,refill:null},de=(he,ue)=>{const Ee=Hb.has(k.op)?he:le(he,ue);return Ee&&re?[...Ee.slice(0,3),Ee[3]+re.below(J)]:null};ne=de(ne,Re.sphere),ie=de(ie,Re.holds),Q=()=>{const he=Ae.refill(),ue=Re.refill?.()??he;return{sphere:de(he.sphere,ue.sphere),holds:de(he.holds,ue.holds)}}}else if(W==="shape"){const[J,re,Be,Ue,Qe,We]=Lb(k.material),Ae=wc(k.op,k.args);o.push({address:n.length/4,id:k.id??o.length});const L=s(Ub(k.material)),le=n.length+7;n.push(J,re,Be,Ue,k.id??o.length-1,Qe,We,Lh(L,Uh(I))),f(k.op,X,m($,I),o.length-1,[...Ae,I.scale]);const pe=Fh[k.op]?.(Yu(k.op,Ae))??null,be=pe?null:Zb[k.op]?.(Yu(k.op,Ae))??null,He=de=>{const he=Ku(pe,de);return{sphere:he,holds:he??Ku(be,de)}};({sphere:ne,holds:ie}=He(I));const Re=p;o.at(-1).affine=Re,Q=()=>{const de=q();return Re>=0&&w(Re,de.m),v[t.length+le]=Lh(L,Uh(de)),He(de)},ee=Fh[k.op]?N*Gh(I)*(Nb[k.op]?.(Yu(k.op,Ae))??1):1/0}else throw new Error(`no shape or combination ${k.op}`);for(const J of(k.modifiers??[]).filter(re=>Je[re.op]?.kind==="modify")){g=!1;const re=wc(J.op,J.args).map(Ue=>Ue*I.scale);f(J.op,X,0,0,re);const Be=Ue=>Ue&&[...Ue.slice(0,3),Ue[3]+Math.abs(re[0])];[ne,ie]=[Be(ne),Be(ie)]}d=V;for(const{op:J,values:re,move:Be}of j.reverse())ie=ie&&Vh[J]?Ku(Vh[J]([...ie.slice(0,3),ie[3]/Be.scale],re),Be):null;const me=Q;return{sphere:$===0?ne:null,holds:ie,lipschitz:ee,refill:()=>{const J=me();return{sphere:$===0?J.sphere:null,holds:J.holds}}}}const T=h("distance"),A=y(_c(e)?Kb:e,0,ju,T),{lipschitz:P}=A,_=_c(e)?null:A.holds,C=t.length/4;t.push(-1,0,0,0);let M=0;const b=[];for(let k=0;k<4*C;k+=4){const $=t[k];for(;b.length&&b.at(-1)[0]<=k;)b.pop();if(ax.has($)&&(t[k+3]=C+1+2*t[k+3]),Vc.has($)){const I=(b.at(-1)?.[1]??0)+t[k+3];b.push([k+4*(Bn+t[k+2]),I]),M=Math.max(M,I)}k+=4*(Vc.has($)?Bn-1:di(ld[$]))}v=Float32Array.from([...t,...n]);const O={texels:v,length:C,structure:r.join(";"),ops:i,bound:_,bounds:l,nodes:c,shapes:o,slots:a.map(k=>JSON.parse(k)),lipschitz:Hu(P),slack:M};return O.refill=()=>g?(x++,O.bound=A.refill().holds,O):Object.assign(O,ui(e)),O}const Uh=e=>e.folded?[e.m[4],e.m[5],e.m[6]]:[0,1,0],tx=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])+t[3]<=e[3],nx=1.25;function ox(e,t){if(t?.structure!==e.structure)return e;const n=(a,s)=>tx(a,s)?a:[...s.slice(0,3),s[3]*nx],{texels:o}=e;for(let a=0;a<4*e.length;a+=4){const s=o[a];if(Vc.has(s)){const r=t.texels.subarray(a+4,a+8),i=o.subarray(a+4,a+8);i[3]<id&&i.set(n(r,i))}a+=4*(Vc.has(s)?Bn-1:di(ld[s]))}return e.bound&&t.bound&&(e.bound=n(t.bound,e.bound)),e}function Lh(e,[t,n,o]){const a=Math.abs(t)+Math.abs(n)+Math.abs(o)||1;let s=t/a,r=o/a;n<0&&([s,r]=[(1-Math.abs(r))*Math.sign(s||1),(1-Math.abs(s))*Math.sign(r||1)]);const i=l=>Math.round((l*.5+.5)*511);return e+64*(i(s)+512*i(r))}const ld=Object.fromEntries(Object.entries(Je).map(([e,t])=>[t.code,e])),ax=new Set(Object.values(Je).filter(e=>e.kind==="shape").map(e=>e.code));function Ym({texels:e}){const t=Math.ceil(e.length/4/xc),n=new Float32Array(4*xc*t);return n.set(e),{width:xc,height:t,data:n}}const Oo=2,Eo=1024,$0=new Float32Array(1),Qm=new Uint32Array($0.buffer),jh=e=>($0[0]=e,Qm[0]),Lc=e=>(Qm[0]=e,$0[0]);function sx(e,t,n,o){const a=e[4],s=Lc(e[3]);let r=2*s/a;const i=[0,1,2].map(h=>Lc(e[h])-s),l=[t,n,o];let c=l.map((h,f)=>Math.floor((h-i[f])/r));if(!a||c.some(h=>h<0||h>=a))return{record:-1,low:i,side:0};let d=Oo+c[0]+a*(c[1]+a*c[2]);const u=e[5];for(;e[4*d+3];)c.forEach((h,f)=>i[f]+=h*r),r/=u,c=l.map((h,f)=>Math.min(u-1,Math.max(0,Math.floor((h-i[f])/r)))),d=e[4*d+3]+c[0]+u*(c[1]+u*c[2]);return{record:d,low:i.map((h,f)=>h+c[f]*r),side:r}}function rx(e,{record:t,low:n,side:o},a,s,r){const i=Lc(e[4*t]),l=Lc(e[6])*Math.hypot(a-n[0]-o/2,s-n[1]-o/2,r-n[2]-o/2);return i>0?i-l:i+l}const ix=(e,t)=>t<0?[0,2]:[e[4*t+1],e[4*t+2]],lx={wgsl:e=>`fn sdfCellTexel(i: i32) -> vec4u { return textureLoad(sdfCells, vec2i(i % ${e}, i / ${e}), 0); }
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
  var record = ${Oo} + at.x + n * (at.y + n * at.z);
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
  int record = ${Oo} + at.x + n * (at.y + n * at.z);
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
}`},cx=e=>lx[e](Eo);function Qu(e){const t=new Uint32Array(4*Eo);return t.set([0,0,0,0,0,0,0,Oo,0,e]),t}const dx={f32:1,vec2:2,vec3:3,vec4:4},kl="xyzw",Ys=["x","y","z"],Hl="0.0001";function Zm(e,t){const n=Object.assign({},...e.map(s=>s.FUNCTIONS)),o=new Set,a=s=>{o.has(s)||!n[s]||(n[s].uses.forEach(a),o.add(s))};return t.forEach(a),[...e.map(s=>s.CONSTANTS).filter(Boolean),...[...o].map(s=>n[s].code)]}function ux(e,t){let n=0;return Je[t].params.map(([,o])=>{const a=Array.from({length:dx[o]},(r,i)=>n+i);n+=a.length;const s=a[0]>>2;return a.length===4&&a[0]%4===0?`t${s}`:a.every(r=>r>>2===s)?`t${s}.${a.map(r=>kl[r&3]).join("")}`:e.construct(o,a.map(r=>`t${r>>2}.${kl[r&3]}`))})}const Mr=(e,t)=>e.construct("vec3",Ys.map(t));function fx(e,t,n,o,a){return[...px(e,t,n,o,a),"if (pair) {",...hx(e,t,n,o).map(s=>`  ${s}`),"}"]}function hx(e,t,{a:n,b:o,c:a},s){const{kind:r}=Je[t];if(r==="warp")return[`others[${n}] = ${e.call(t,[`others[${o}]`,...s])};`];if(r==="modify")return[`otherDistances[${n}] = ${e.call(t,[`otherDistances[${n}]`,...s])};`];if(r==="shape"){const l=ci(t)-1;return[`otherDistances[${n}] = ${e.call(t,[`others[${o}]`,...s])} * t${l>>2}.${kl[l&3]};`]}const i=Je[t].params.length?[a]:[];return[`otherDistances[${n}] = ${e.call(t,[`otherDistances[${n}]`,`otherDistances[${o}]`,...i])};`]}function px(e,t,{a:n,b:o,c:a},s,r){const{kind:i}=Je[t];if(i==="warp"){const c=u=>e.call(t,[Mr(e,h=>`points[${o}].${h} + ${Hl} * j${u}[${o}].${h}`),...s]),d=r[`${t}Along`]?Ys.map(u=>`j${u}[${n}] = ${e.call(`${t}Along`,[`points[${o}]`,`j${u}[${o}]`,...s])};`):Ys.flatMap(u=>[e.declare(!1,`m${u}`,"vec3",c(u)),`j${u}[${n}] = ${Mr(e,h=>`(m${u}.${h} - q.${h}) / ${Hl}`)};`]);return[e.declare(!1,"q","vec3",e.call(t,[`points[${o}]`,...s])),...d,`points[${n}] = q;`]}if(i==="modify")return[...r[`${t}Weight`]?[`grads[${n}] = ${Mr(e,c=>`grads[${n}].${c} * ${e.call(`${t}Weight`,[`distances[${n}]`,...s])}`)};`]:[],`distances[${n}] = ${e.call(t,[`distances[${n}]`,...s])};`];if(i==="shape"){const c=ci(t)-1,d=s,u=`t${c>>2}.${kl[c&3]}`;return[...r[`${t}Gradient`]?[e.declare(!1,"g","vec4",e.call(`${t}Gradient`,[`points[${o}]`,...d]))]:[e.declare(!1,"g0","f32",e.call(t,[`points[${o}]`,...d])),e.declare(!1,"g","vec4",e.construct("vec4",["g0",...Ys.map(f=>`(${e.call(t,[Mr(e,p=>`points[${o}].${p}${p===f?` + ${Hl}`:""}`),...d])} - g0) / ${Hl}`)]))],`distances[${n}] = g.x * ${u};`,`grads[${n}] = ${Mr(e,f=>`${u} * (g.y * j${f}[${o}].x + g.z * j${f}[${o}].y + g.w * j${f}[${o}].z)`)};`,`ids[${n}] = sdfTexel(${e.int(a)} + 1).x;`]}const l=Je[t].params.length?[a]:[];return[e.declare(!1,"d1","f32",`distances[${n}]`),e.declare(!1,"d2","f32",`distances[${o}]`),r[`${t}Weights`]?e.declare(!1,"w","vec2",e.call(`${t}Weights`,["d1","d2",a])):e.declare(!1,"w","vec2",e.construct("vec2",[e.call(`${t}Share`,["d1","d2",a]),`1.0 - ${e.call(`${t}Share`,["d1","d2",a])}`])),`grads[${n}] = ${Mr(e,c=>`w.x * grads[${n}].${c} + w.y * grads[${o}].${c}`)};`,`ids[${n}] = ${e.pick(`${e.call(`${t}Share`,["d1","d2",a])} < 0.5`,`ids[${o}]`,`ids[${n}]`)};`,`distances[${n}] = ${e.call(t,["d1","d2",...l])};`]}function I0(e,t,{pc:n,a:o,b:a,c:s},r,i=!1,l={}){const{kind:c}=Je[t],d=i&&c!=="warp"?["sdfNodes = sdfNodes + 1.0;"]:[],u=v=>typeof n=="number"?n+v:`${n} + ${v}`,h=Array.from({length:di(t)},(v,g)=>e.declare(!1,`t${g}`,"vec4",`sdfTexel(${u(g+1)})`)),f=ux(e,t);if(r==="near")return[...h,...fx(e,t,{a:o,b:a,c:s},f,l),...d];if(c==="warp")return[...h,`points[${o}] = ${e.call(t,[`points[${a}]`,...f])};`];if(c==="modify")return[...h,`distances[${o}] = ${e.call(t,[`distances[${o}]`,...f])};`,...d];if(c==="shape"){const v=ci(t)-1,g=[...h,`distances[${o}] = ${e.call(t,[`points[${a}]`,...f])} * t${v>>2}.${kl[v&3]};`];return r&&g.push(`colours[${o}] = sdfTexel(${e.int(s)});`,`props[${o}] = sdfTexel(${e.int(s)} + 1);`,`ids[${o}] = props[${o}].x;`),[...g,...d]}const p=Je[t].params.length?[s]:[],m=[e.declare(!1,"d1","f32",`distances[${o}]`),e.declare(!1,"d2","f32",`distances[${a}]`),`distances[${o}] = ${e.call(t,["d1","d2",...p])};`,...d];return r&&m.push(e.declare(!1,"share","f32",e.call(`${t}Share`,["d1","d2",s])),`colours[${o}] = colours[${a}] * (1.0 - share) + colours[${o}] * share;`,`ids[${o}] = ${e.pick("share < 0.5",`ids[${a}]`,`ids[${o}]`)};`,e.declare(!1,"slot","f32",e.pick("share < 0.5",`props[${a}].w`,`props[${o}].w`)),`props[${o}] = props[${a}] * (1.0 - share) + props[${o}] * share;`,`props[${o}].w = slot;`),m}function Jm(e,t){const n=t==="near";return[e.array("vec3","points",vn),e.array("f32","distances",vn),...t===!0?[e.array("vec4","colours",vn),e.array("vec4","props",vn)]:[],...t?[e.array("f32","ids",vn)]:[],...n?[...Ys.map(o=>e.array("vec3",`j${o}`,vn)),e.array("vec3","grads",vn)]:[],...n?[e.array("vec3","others",vn),e.array("f32","otherDistances",vn),"others[0] = pOther;"]:[],...n?[e.declare(!1,"pair","bool","pOther.x != p.x || pOther.y != p.y || pOther.z != p.z")]:[],"points[0] = p;",...n?Ys.map(o=>`j${o}[0] = ${e.construct("vec3",Ys.map(a=>a===o?"1.0":"0.0"))};`):[]]}const ev=(e,t)=>[e.declare(!0,"cell","SdfCell","sdfCellAt(p)"),`if (cell.record >= 0 && ${e.int("sdfCellTexel(cell.record).z")} == 0) {`,...t?[]:[`  ${e.declare(!1,"bound","f32","sdfFarBound(cell, p)")}`,"  if (abs(bound) >= sdfFloor) { return bound; }"],"  cell.record = -1;","}",e.declare(!1,"count","i32",`${e.pick("cell.record < 0","2",e.int("sdfCellTexel(max(cell.record, 0)).z"))}`)],Qr=(e,t,n,o)=>o==="near"?`(${Qr(e,t,n)} && (!pair || ${Wh("others[0]",e,t,n.replaceAll("distances[","otherDistances["))}))`:Wh("points[0]",e,t,n),Wh=(e,t,n,o)=>`sdfBeyond(dot(${e} - ${t}.xyz, ${e} - ${t}.xyz), ${t}.w + ${n} + ${o})`,jf=(e,t,n,o)=>{const[a,s]=[`-distances[${o}]`,t==="near"?`min(distances[${o}], reach)`:`distances[${o}]`];return typeof n=="boolean"?n?a:s:e.pick(n,a,s)},tv=(e,t,n,o)=>[`distances[${o}] = sqrt(dot(points[0] - ${t}.xyz, points[0] - ${t}.xyz)) - ${t}.w - ${n};`,`otherDistances[${o}] = sqrt(dot(others[0] - ${t}.xyz, others[0] - ${t}.xyz)) - ${t}.w - ${n};`,`grads[${o}] = ${e.construct("vec3",["0.0","0.0","0.0"])};`,`ids[${o}] = 0.0;`],mx={false:["sdfDistance","f32"],true:["sdfSurface","SdfSurface"],near:["sdfNear","SdfNear"]},nv=(e,t)=>[`return ${t==="near"?e.construct("SdfNear",[e.construct("vec4",["distances[0]","grads[0].x","grads[0].y","grads[0].z"]),"ids[0]",e.pick("pair","otherDistances[0]","distances[0]")]):t?e.construct("SdfSurface",["colours[0]","ids[0]","props[0]"]):"distances[0]"};`],ov=(e,t,n,o="")=>{const[a,s]=mx[t];return e.define(`${a}${o}`,t==="near"?[["p","vec3"],["pOther","vec3"],["reach","f32"]]:[["p","vec3"]],s,n.map(r=>`  ${r}`))},vx=(e,t)=>{const n=Je[e].kind,o=n==="combine"?[e,`${e}Share`]:[e];return t?[...o,...{combine:[`${e}Weights`],warp:[`${e}Along`],shape:[`${e}Gradient`],modify:[`${e}Weight`]}[n]]:o};function av(e,t,n,{cells:o,count:a,gradient:s}){const r=[...n].flatMap(i=>vx(i,s));return[...e.texels("sdfProgram",xc),...o?[cx(e.language),e.global("f32","sdfFloor")]:[],e.struct("SdfSurface",[["colour","vec4"],["id","f32"],["props","vec4"]]),...s?[e.struct("SdfNear",[["near","vec4"],["id","f32"],["other","f32"]])]:[],...a?[e.global("f32","sdfNodes")]:[],e.define("sdfBeyond",[["dd","f32"],["e","f32"]],"bool",["return e <= 0.0 || dd >= e * e;"]),...Zm(t,r)]}function gx(e,t,n){const o=[...n].filter(s=>Je[s]),a=o.flatMap(s=>Je[s].kind==="combine"?[s,`${s}Share`]:[s]);return{code:[...Zm(t,a),sv(e,o)].join(`
`),dispatch:s=>e.choose(`${e.int("h.x")}`,o.map(r=>[Je[r].code,I0(e,r,{pc:s,a:e.int("h.y"),b:e.int("h.z"),c:"h.w"},!1)]))}}const sv=(e,t)=>e.define("sdfLength",[["op","i32"]],"i32",[...e.choose("op",t.map(n=>[Je[n].code,[`return ${di(n)};`]])),"  return 0;"]),rv=e=>Object.assign({},...e.map(t=>t.FUNCTIONS)),iv=e=>e?[!1,!0,"near"]:[!1,!0];function D0(e,t,n,{cells:o=!1,count:a=!1,gradient:s=!1,subgroups:r=!1}={}){const i=[...n].filter(m=>Je[m]),l=rv(t),c=m=>m==="near"?e.pick(`op == ${Wn}`,Qr("sphere","h.w","reach",m),Qr("sphere","h.w",jf(e,m,`op == ${no}`,"a"),m)):`(op != ${Wn} && ${Qr("sphere","h.w",jf(e,m,`op == ${no}`,"a"),m)})`,d=m=>m==="near"?[`  if (op == ${Wn}) {`,...tv(e,"sphere","h.w","a").map(v=>`    ${v}`),"  }"]:[],u=m=>e.choose("op",i.map(v=>[Je[v].code,I0(e,v,{pc:"pc",a:"a",b:"b",c:"h.w"},m,a,l)])),h=m=>e.until("pc >= end",[e.declare(!1,"h","vec4","sdfTexel(pc)"),e.declare(!1,"op","i32",e.int("h.x")),e.declare(!1,"a","i32",e.int("h.y")),e.declare(!1,"b","i32",e.int("h.z")),`if (op == ${Za} || op == ${no} || op == ${Wn}) {`,`  ${e.declare(!1,"sphere","vec4","sdfTexel(pc + 1)")}`,`  pc = pc + ${Bn};`,...r?[`  ${e.declare(!1,"passes","bool",`pc < until || ${c(m)}`)}`,"  if (passes && pc >= until) {",...d(m).map(v=>`  ${v}`),"    until = pc + b;","  }","  if (subgroupAll(passes)) { pc = pc + b; continue; }"]:[`  if (${c(m)}) {`,...d(m),"    pc = pc + b;","    continue;","  }"],"  continue;","}","if (op < 0) { break; }",...r?["if (pc >= until) {",...u(m).map(v=>`  ${v}`),"}"]:u(m),`pc = pc + 1 + ${e.call("sdfLength",["op"])};`]),f=m=>[e.declare(!1,"list","i32",e.pick("cell.record < 0","0",e.int("sdfCellTexel(max(cell.record, 0)).y"))),...e.until("r >= count",[e.declare(!1,"start","i32","sdfEntry(list + r)"),e.declare(!1,"end","i32","sdfEntry(list + r + 1)"),"r = r + 2;","if (end == 0) {","  if (start >= pc) {",`    ${e.declare(!1,"h","vec4","sdfTexel(start)")}`,`    distances[${e.int("h.y")}] = ${e.float(id)};`,`    pc = start + ${Bn} + ${e.int("h.z")};`,"  }","  continue;","}","pc = max(pc, start);",...h(m)])],p=m=>[...o?ev(e,m):[],...Jm(e,m),e.declare(!0,"pc","i32",e.int("0")),...r?[e.declare(!0,"until","i32",e.int("0"))]:[],...o?[e.declare(!0,"r","i32",e.int("0")),...f(m)]:[e.declare(!1,"end","i32",e.int("1 << 30")),...h(m)],...nv(e,m)];return[...av(e,t,i,{cells:o,count:a,gradient:s}),sv(e,i),...iv(s).map(m=>ov(e,m,p(m)))].join(`
`)}const yx=/\b(points|distances|colours|props|ids)\[(\d+)\]/g,Hh={points:"vec3",distances:"f32",colours:"vec4",props:"vec4",ids:"f32"};function bx(e,t){const n=["points[0] = p;",...t].map(s=>s.replace(yx,"$1_$2")),o=new Set(n.join(`
`).match(/\b(points|distances|colours|props|ids)_\d+\b/g)),a=s=>s==="f32"?"0.0":e.construct(s,["0.0"]);return[...[...o].map(s=>e.declare(!0,s,Hh[s.split("_")[0]],a(Hh[s.split("_")[0]]))),...n]}function B0(e,t,n,{cells:o=!1,count:a=!1,gradient:s=!1,name:r="",shared:i=void 0,skips:l=!0,scalars:c=!1}={}){const d=n.texels,u=rv(t),h=new Set,f=(g,x,w)=>{const z=[];for(;g<x;){const[y,T,A,P]=d.subarray(4*g,4*g+4);if(y===Za||y===no||y===Wn){const M=g+Bn+A,b=f(g+Bn,M,w).map($=>`  ${$}`),O=`sdfTexel(${g+1})`,k=`sdfTexel(${g}).w`;y===Wn&&w==="near"?z.push(`if (${Qr(O,k,"reach",w)}) {`,...tv(e,O,k,T).map($=>`  ${$}`),"} else {",...b,"}"):y===Wn||!l?z.push(...b):z.push(`if (!(${Qr(O,k,jf(e,w,y===no,T),w)})) {`,...b,"}"),g=M;continue}const _=ld[y];h.add(_);const C={pc:g,a:T,b:A,c:Je[_].kind==="combine"?`sdfTexel(${g}).w`:P};z.push("{",...I0(e,_,C,w,a,u).map(M=>`  ${M}`),"}"),g+=1+di(_)}return z},p=g=>{const x=[...f(0,n.length,g),...nv(e,g)],w=c&&g!=="near"?bx(e,x):[...Jm(e,g),...x];return[...o?ev(e,g):[],...w]},m=iv(s).map(g=>ov(e,g,p(g),r)),v=i===void 0?h:i&&new Set([...i].filter(g=>Je[g]));return[...v?av(e,t,v,{cells:o,count:a,gradient:s}):[],...m].join(`
`)}const xx=new Set("alias break case const continue continuing default discard else enable false fn for if let loop override return struct switch true var while select step mix in out inout uniform float int uint bool vec2 vec3 vec4 mat2 mat3 mat4 sampler2D texture sample input output main lowp mediump highp precision flat smooth centroid invariant layout attribute varying f32 i32 u32 vec2f vec3f vec4f mod active filter common partition".split(" ")),Jo=e=>xx.has(e)?`${e}_`:e,jc=e=>{const t=String(e);return/[.e]/.test(t)?t.includes("e")&&!t.includes(".")?t.replace("e",".0e"):t:`${t}.0`},zo={f32:"float",bool:"bool",vec2:"vec2",vec3:"vec3",vec4:"vec4",mat4:"mat4",i32:"int"},F0={language:"glsl",type:e=>zo[e],ident:Jo,float:jc,constant:(e,t)=>`const float ${Jo(e)} = ${jc(t)};`,declare:(e,t,n,o)=>`${zo[n]??n} ${Jo(t)} = ${o};`,pick:(e,t,n)=>`(${e} ? ${t} : ${n})`,construct:(e,t)=>`${zo[e]??e}(${t.join(", ")})`,call:(e,t)=>`${e}(${t.join(", ")})`,fn:(e,t)=>`${zo[e.returns]} ${Jo(e.name)}(${e.params.map(n=>`${zo[n.type]} ${Jo(n.name)}`).join(", ")}) {
${t(e.node.body.body,1).join(`
`)}
}`,define:(e,t,n,o)=>`${zo[n]??n} ${e}(${t.map(([a,s])=>`${zo[s]??s} ${a}`).join(", ")}) {
${o.join(`
`)}
}`,global:(e,t)=>`${zo[e]} ${t};`,int:e=>`int(${e})`,array:(e,t,n)=>`${zo[e]} ${t}[${n}];`,struct:(e,t)=>`struct ${e} { ${t.map(([n,o])=>`${zo[o]} ${n};`).join(" ")} };`,until:(e,t)=>[`while (!(${e})) {`,...t.map(n=>`  ${n}`),"}"],choose:(e,t)=>[`switch (${e}) {`,...t.flatMap(([n,o])=>[`  case ${n}: {`,...o.map(a=>`    ${a}`),"    break;","  }"]),"  default: break;","}"],texels:(e,t)=>[`uniform highp sampler2D ${e};`,`vec4 sdfTexel(int i) { return texelFetch(${e}, ivec2(i % ${t}, i / ${t}), 0); }`],loop:(e,t,n,o,a)=>`for (${zo[t]} ${e} = ${n}; ${o}; ${a})`},To={f32:"f32",bool:"bool",vec2:"vec2f",vec3:"vec3f",vec4:"vec4f",mat4:"mat4x4f",i32:"i32"},oi={language:"wgsl",type:e=>To[e],ident:Jo,float:jc,constant:(e,t)=>`const ${Jo(e)}: f32 = ${jc(t)};`,declare:(e,t,n,o)=>`${e?"var":"let"} ${Jo(t)}: ${To[n]??n} = ${o};`,pick:(e,t,n)=>`select(${n}, ${t}, ${e})`,construct:(e,t)=>`${To[e]??e}(${t.join(", ")})`,call:(e,t)=>`${e}(${t.join(", ")})`,fn:(e,t)=>`fn ${Jo(e.name)}(${e.params.map(n=>`${Jo(n.name)}: ${To[n.type]}`).join(", ")}) -> ${To[e.returns]} {
${t(e.node.body.body,1).join(`
`)}
}`,define:(e,t,n,o)=>`fn ${e}(${t.map(([a,s])=>`${a}: ${To[s]??s}`).join(", ")}) -> ${To[n]??n} {
${o.join(`
`)}
}`,global:(e,t)=>`var<private> ${t}: ${To[e]};`,int:e=>`i32(${e})`,array:(e,t,n)=>`var ${t}: array<${To[e]}, ${n}>;`,struct:(e,t)=>`struct ${e} { ${t.map(([n,o])=>`${n}: ${To[o]}`).join(", ")} }`,until:(e,t)=>["loop {",`  if (${e}) { break; }`,...t.map(n=>`  ${n}`),"}"],choose:(e,t)=>[`switch (${e}) {`,...t.flatMap(([n,o])=>[`  case ${n}: {`,...o.map(a=>`    ${a}`),"  }"]),"  default: {}","}"],texels:(e,t)=>[`fn sdfTexel(i: i32) -> vec4f { return textureLoad(${e}, vec2i(i % ${t}, i / ${t}), 0); }`],loop:(e,t,n,o,a)=>`for (var ${e}: ${To[t]} = ${n}; ${o}; ${a})`},_x="",wx={sdBunny:{code:`float sdBunny(vec3 p) {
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
}`,uses:[]}},Sx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:_x,FUNCTIONS:wx},Symbol.toStringTag,{value:"Module"})),kx="",zx={opUnion:{code:`float opUnion(float d1, float d2) {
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
}`,uses:[]}},Tx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:kx,FUNCTIONS:zx},Symbol.toStringTag,{value:"Module"})),Mx="",Cx={sdLpBox:{code:`float sdLpBox(vec3 p, vec3 b, vec4 r, vec2 e) {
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
}`,uses:["triangle2","extrudeZ"]}},Rx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:Mx,FUNCTIONS:Cx},Symbol.toStringTag,{value:"Module"})),Ax="",Ox={sdSphere:{code:`float sdSphere(vec3 p, float r) {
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
}`,uses:[]}},Ex=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:Ax,FUNCTIONS:Ox},Symbol.toStringTag,{value:"Module"})),qx="",Px={opTranslate:{code:`vec3 opTranslate(vec3 p, vec3 t) {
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
}`,uses:[]}},$x=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:qx,FUNCTIONS:Px},Symbol.toStringTag,{value:"Module"})),Ix="",Dx={opUnionWeights:{code:`vec2 opUnionWeights(float d1, float d2, float k) {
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
}`,uses:[]}},Bx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:Ix,FUNCTIONS:Dx},Symbol.toStringTag,{value:"Module"})),Fx="",Nx={along:{code:`vec3 along(vec3 v) {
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
}`,uses:["along"]}},Gx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:Fx,FUNCTIONS:Nx},Symbol.toStringTag,{value:"Module"})),Vx="",Ux={opTranslateAlong:{code:`vec3 opTranslateAlong(vec3 p, vec3 v, vec3 t) {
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
}`,uses:[]}},Lx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:Vx,FUNCTIONS:Ux},Symbol.toStringTag,{value:"Module"})),lv=[Sx,Tx,Rx,Ex,$x,Bx,Gx,Lx],jx="",Wx={sdBunny:{code:`fn sdBunny(p: vec3f) -> f32 {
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
}`,uses:[]}},Hx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:jx,FUNCTIONS:Wx},Symbol.toStringTag,{value:"Module"})),Xx="",Kx={opUnion:{code:`fn opUnion(d1: f32, d2: f32) -> f32 {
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
}`,uses:[]}},Yx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:Xx,FUNCTIONS:Kx},Symbol.toStringTag,{value:"Module"})),Qx="",Zx={sdLpBox:{code:`fn sdLpBox(p: vec3f, b: vec3f, r: vec4f, e: vec2f) -> f32 {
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
}`,uses:["triangle2","extrudeZ"]}},Jx=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:Qx,FUNCTIONS:Zx},Symbol.toStringTag,{value:"Module"})),e3="",t3={sdSphere:{code:`fn sdSphere(p: vec3f, r: f32) -> f32 {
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
}`,uses:[]}},n3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:e3,FUNCTIONS:t3},Symbol.toStringTag,{value:"Module"})),o3="",a3={opTranslate:{code:`fn opTranslate(p: vec3f, t: vec3f) -> vec3f {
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
}`,uses:[]}},s3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:o3,FUNCTIONS:a3},Symbol.toStringTag,{value:"Module"})),r3="",i3={opUnionWeights:{code:`fn opUnionWeights(d1: f32, d2: f32, k: f32) -> vec2f {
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
}`,uses:[]}},l3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:r3,FUNCTIONS:i3},Symbol.toStringTag,{value:"Module"})),c3="",d3={along:{code:`fn along(v: vec3f) -> vec3f {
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
}`,uses:["along"]}},u3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:c3,FUNCTIONS:d3},Symbol.toStringTag,{value:"Module"})),f3="",h3={opTranslateAlong:{code:`fn opTranslateAlong(p: vec3f, v: vec3f, t: vec3f) -> vec3f {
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
}`,uses:[]}},p3=Object.freeze(Object.defineProperty({__proto__:null,CONSTANTS:f3,FUNCTIONS:h3},Symbol.toStringTag,{value:"Module"})),zl=[Hx,Yx,Jx,n3,s3,l3,u3,p3],Sc={shadertoy:"Shadertoy",computetoys:"compute.toys"},cv={inlined:"Inlined",colours:"Inlined with colours",specialised:"Specialised",interpreter:"Interpreter"},dv={shaded:"Shaded",normals:"Normals",distance:"Distance slice",steps:"Steps"},Xl={target:[0,0,0],alpha:Math.PI/2+Math.PI/7,beta:Math.PI/2,radius:2,fov:.8},m3=100,v3={f32:1,vec2:2,vec3:3,vec4:4},ai={glsl:{target:F0,library:lv,type:{f32:"float",vec2:"vec2",vec3:"vec3",vec4:"vec4",mat3:"mat3"},local:(e,t,n)=>`${e} ${t} = ${n};`,constant:(e,t,n)=>`const ${e} ${t} = ${n};`,fn:(e,t,n,o)=>`${n} ${e}(${t.map(([a,s])=>`${s} ${a}`).join(", ")}) {
${o}
}`,array:(e,t)=>`const vec4 ${e}[${t.length}] = vec4[${t.length}](
${t.join(`,
`)}
);`},wgsl:{target:oi,library:zl,type:{f32:"f32",vec2:"vec2f",vec3:"vec3f",vec4:"vec4f",mat3:"mat3x3f"},local:(e,t,n)=>`let ${t} = ${n};`,constant:(e,t,n)=>`const ${t} = ${n};`,fn:(e,t,n,o)=>`fn ${e}(${t.map(([a,s])=>`${a}: ${s}`).join(", ")}) -> ${n} {
${o}
}`,array:(e,t)=>`var<private> ${e}: array<vec4f, ${t.length}> = array<vec4f, ${t.length}>(
${t.join(`,
`)}
);`}},g3={shadertoy:"glsl",computetoys:"wgsl"};function uv(e,t=0){if(Math.abs(e)<t)return"0.0";const n=String(Number(e.toPrecision(6)));if(n.includes("e")){const[o,a]=n.split("e");return`${o.includes(".")?o:`${o}.0`}e${a.replace("+","")}`}return n.includes(".")?n:`${n}.0`}const $r=1e-6,qo=e=>uv(e,$r),Qs=(e,t)=>{const n=t.map(qo);if(n.length===1)return n[0];const o=n.every(a=>a===n[0]);return`${e.type[`vec${n.length}`]}(${o?n[0]:n.join(", ")})`},y3=new Set(`map colourAt march normalAt occlusion shadow filmic skyLight skyColour render distanceColour heat mainImage main_image main p q d k
  time mouse custom screen dispatch keyboard nearest bilinear trilinear pass_in pass_out channel0 channel1
  iResolution iTime iTimeDelta iFrame iFrameRate iMouse iDate iSampleRate iChannel0 iChannel1 iChannel2 iChannel3
  int uint float bool int2 int3 int4 uint2 uint3 uint4 float2 float3 float4 bool2 bool3 bool4 float2x2 float3x3 float4x4
  ${Object.keys(Je).join(" ")}`.split(/\s+/));function b3(){const e=new Map;return t=>{const n=/^[a-zA-Z]/.test(t)?t:`n${t}`,o=(e.get(n)??0)+1;return e.set(n,o),o===1&&!y3.has(n)&&!F0.ident(n).endsWith("_")?n:`${n}${o===1?2:o}`}}const Kl=e=>(e.name||Pr[e.op]?.title||e.op).replace(/[^a-zA-Z0-9]+/g," ").trim().split(" ").filter(Boolean),Xh=e=>e.map((t,n)=>n?t[0].toUpperCase()+t.slice(1):t[0].toLowerCase()+t.slice(1)).join(""),Kh=e=>e.map(t=>t[0].toUpperCase()+t.slice(1)).join(""),el=(e,t,n="")=>({fn:e,args:t,suffix:n}),N0=e=>typeof e=="string"?e:`${e.fn}(${e.args.map(N0).join(", ")})${e.suffix}`;function fv(e,t,n=0){const o=N0(e);if(typeof e=="string"||t+n+o.length<=m3)return o;const a=" ".repeat(t+2);return`${e.fn}(
${e.args.map(s=>a+fv(s,t+2)).join(`,
`)}
${" ".repeat(t)})${e.suffix}`}function Yh(e,t,n={}){return Je[t].params.map(([o,a])=>{const s=n[o]??0;return Qs(e,(Array.isArray(s)?s:[s]).slice(0,v3[a]))})}function x3(e,t,{colours:n=!1}={}){const o=ai[t],a=o.type,s=b3(),r=[],i=[],l=new Set,c=new Map,d=new Set,u=y=>/^[a-zA-Z_]\w*$/.test(y),h=(y,T)=>{const A=s(y);return i.push(o.local(a.vec3,A,T)),A};function f(y,{m:T,scale:A},P){const _=[0,1,2].map(q=>T.slice(4*q,4*q+3)),C=[T[3],T[7],T[11]],M=1/A,b=_.map(q=>q.map(V=>V/M)),O=[0,1,2].every(q=>[0,1,2].every(V=>Math.abs(b[q].reduce((j,W,Q)=>j+b[q][Q]*b[V][Q],0)-(q===V?1:0))<1e-5)),k=q=>q.every((V,j)=>V.every((W,Q)=>Math.abs(W-(j===Q?1:0))<$r)),$=(q,V)=>{const j=s(`${Xh(Kl(P))}${q}`),W=[0,1,2].map(Q=>V.map(ne=>qo(ne[Q])).join(", "));return r.push(o.constant(a.mat3,j,`${a.mat3}(
  ${W.join(`,
  `)}
)`)),j};if(!O){const q=C.every(V=>Math.abs(V)<$r)?"":` + ${Qs(o,C)}`;return`${$("Transform",_)} * ${y}${q}`}const I=[0,1,2].map(q=>-(b[0][q]*C[0]+b[1][q]*C[1]+b[2][q]*C[2])/M),X=I.every(q=>Math.abs(q)<$r)?y:`${y} - ${Qs(o,I)}`,N=k(b)?X:`${$("Rotation",b)} * ${X===y?y:`(${X})`}`;return Math.abs(M-1)<=$r?N:`${N===X&&X!==y?`(${X})`:N} / ${qo(1/M)}`}const p=y=>{const{r:T=1,g:A=1,b:P=1}=y.material??{},_=Qs(o,[T,A,P]);if(!c.has(_)){const C=s(`${Xh(Kl(y))}Colour`);c.set(_,C),r.push(o.constant(a.vec3,C,_))}return c.get(_)};function m(y,T,A){let P=null;const _=()=>{P&&(T=f(T,P,y),A*=P.scale,P=null)};for(const I of y.modifiers??[])q0.has(I.op)?P=P?Lf(P,Uc(I.op,I.args)):{...Uc(I.op,I.args),folded:!0}:Je[I.op]?.kind==="warp"&&(_(),l.add(I.op),T=h(`p${Kh(Kl(y))}`,N0(el(I.op,[T,...Yh(o,I.op,I.args)]))));_();const C=Je[y.op]?.kind,M=(y.modifiers??[]).filter(I=>Je[I.op]?.kind==="modify"),b=(I,X="")=>M.reduce((N,q)=>(l.add(q.op),X&&d.add(q.op),el(`${q.op}${X}`,[N,...Je[q.op].params.map(([V])=>qo((q.args?.[V]??0)*A))])),I);if(C==="shape"){l.add(y.op);const I=b(el(y.op,[T,...Yh(o,y.op,y.args)],Math.abs(A-1)>$r?` * ${qo(A)}`:""));return n?el(a.vec4,[I,p(y)]):I}if(C!=="combine"||!y.children?.length)throw new Error(`no shape or combination ${y.op}`);y.children.length>1&&l.add(y.op),y.children.length>1&&!u(T)&&(T=h(`p${Kh(Kl(y))}`,T));const[O]=Je[y.op].params,k=O?[qo((y.args?.[O[0]]??0)*A)]:[],$=n?`${y.op}Colour`:y.op;return b(y.children.map(I=>m(I,T,A)).reduce((I,X)=>el($,[I,X,...k])),n?"Colour":"")}const v=m(e,"p",1),g=[...i,`return ${fv(v,0,9)};`].map(y=>y.replace(/^/gm,"  ")).join(`
`),x=[...l].filter(y=>Je[y].kind==="combine"),w=[...l,...n?x.map(y=>`${y}Share`):[]],z=n?[...x.map(y=>_3(o,y)),...[...d].map(y=>w3(o,y)),o.fn("scene",[["p",a.vec3]],a.vec4,g),o.fn("map",[["p",a.vec3]],a.f32,"  return scene(p).x;"),o.fn("colourAt",[["p",a.vec3]],a.vec3,"  return scene(p).yzw;")]:[o.fn("map",[["p",a.vec3]],a.f32,g),o.fn("colourAt",[["p",a.vec3]],a.vec3,`  return ${a.vec3}(0.9);`)];return{library:S3(o,w),scene:[r.join(`
`),...z].filter(Boolean).join(`

`)}}function _3(e,t){const n=e.type,o=Je[t].params.length?["k"]:[],a=`${t}Share(a.x, b.x, ${o[0]??"0.0"})`,s=[e.local(n.f32,"share",a),`  return ${n.vec4}(${t}(a.x, b.x${o.map(r=>`, ${r}`).join("")}), mix(b.yzw, a.yzw, share));`];return e.fn(`${t}Colour`,[["a",n.vec4],["b",n.vec4],...o.map(r=>[r,n.f32])],n.vec4,[`  ${s[0]}`,s[1]].join(`
`))}function w3(e,t){const n=e.type,o=Je[t].params.map(([a])=>a);return e.fn(`${t}Colour`,[["a",n.vec4],...o.map(a=>[a,n.f32])],n.vec4,`  return ${n.vec4}(${t}(a.x, ${o.join(", ")}), a.yzw);`)}function S3(e,t){const n=Object.assign({},...e.library.map(s=>s.FUNCTIONS)),o=new Set,a=s=>{o.has(s)||!n[s]||(n[s].uses.forEach(a),o.add(s))};return t.forEach(a),[...e.library.map(s=>s.CONSTANTS).filter(Boolean),...[...o].map(s=>n[s].code)].join(`

`)}function k3(e,t,n){const o=ai[t],a=ui(e),s=[];for(let d=0;d<a.texels.length;d+=4)s.push(`  ${o.type.vec4}(${[...a.texels.subarray(d,d+4)].map(u=>uv(u)).join(", ")})`);const r={...o.target,texels:()=>[o.array("sdfProgramTexels",s),o.fn("sdfTexel",[["i",t==="glsl"?"int":"i32"]],o.type.vec4,"  return sdfProgramTexels[i];")]},i=n==="interpreter"?D0(r,o.library,a.ops):B0(r,o.library,a),l=o.type,c=[o.fn("map",[["p",l.vec3]],l.f32,"  return sdfDistance(p);"),o.fn("colourAt",[["p",l.vec3]],l.vec3,"  return sdfSurface(p).colour.rgb;")];return{library:i,scene:c.join(`

`)}}function z3(e,t){if(t)return{...Xl,...t};const n=e.bound;return n?{...Xl,target:n.slice(0,3),radius:1.15*n[3]/Math.sin(Xl.fov/2)}:Xl}function hv(e,{platform:t="shadertoy",form:n="colours",view:o="shaded",camera:a,title:s,world:r}={}){const i=g3[t],l=n==="inlined"||n==="colours"?x3(e,i,{colours:n==="colours"}):k3(e,i,n),c=ui(e),d={...z3(c,a),bound:c.bound,view:Object.keys(dv).indexOf(o)},u=`// ${s??"A scene"} from the SDF Editor: ${cv[n]}, for ${Sc[t]}.`,h=`// the world: the sky behind the scene, its sun, ambient light and fog
${yb(i,Sl(r))}`;return[u,T3(i,d.view),Yl("Library"),l.library,Yl("Scene"),l.scene,Yl("World"),h,Yl("Render"),R3[i](d)].join(`

`)+`
`}const Yl=e=>`// ---- ${e} ${"-".repeat(Math.max(0,108-e.length))}`,T3=(e,t)=>`// The view: 0 shaded, 1 normals, 2 distance on a slice (the mouse moves it), 3 march steps
${e==="glsl"?`#define VIEW ${t}`:`const VIEW = ${t};`}`;function Qh(e,{target:t,alpha:n,beta:o,radius:a,fov:s,bound:r}){const i=e.type,[l,c]=r?[r[3],[...r.slice(0,3),r[3]+Zh]]:[1,[0,0,0,Jh]];return["// the camera orbits TARGET at RADIUS from it; drag the mouse to turn it",e.constant(i.vec3,"TARGET",Qs(e,t)),e.constant(i.f32,"RADIUS",qo(a)),e.constant(i.vec2,"ANGLES",Qs(e,[n,o])),e.constant(i.f32,"FOV",qo(s)),"// a sphere holding the scene, where the march starts and ends, and its size",e.constant(i.vec4,"BOUND",Qs(e,c)),e.constant(i.f32,"SIZE",qo(l)),e.constant(e===ai.glsl?"int":"i32","MAX_STEPS",String(M3)),e.constant(i.f32,"EPS",qo(Zh)),e.constant(i.f32,"FAR",qo(Jh)),e.constant(e===ai.glsl?"int":"i32","SHADOW_STEPS",String(C3))].join(`
`)}const M3=70,Zh=.005,Jh=300,C3=32,R3={glsl:e=>`${Qh(ai.glsl,e)}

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
}`,wgsl:e=>`${Qh(ai.wgsl,e)}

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
}`},pv=e=>e?.name||e?.def?.title||e?.op||"Scene";function mv(e){const t=e?.scenes?.[0]?.activeCamera;if(t?.alpha===void 0)return null;const{x:n,y:o,z:a}=t.target;return{target:[n,o,a],alpha:t.alpha,beta:t.beta,radius:t.radius,fov:t.fov}}const ep=(e,t,n)=>hv(e.serialize(!0),{platform:t,title:pv(e),camera:e.parent?null:mv(n),world:e.scene?.world}),Xt=Ot({name:"QCardSection",props:{tag:{type:String,default:"div"},horizontal:Boolean},setup(e,{slots:t}){const n=D(()=>`q-card__section q-card__section--${e.horizontal===!0?"horiz row no-wrap":"vert"}`);return()=>ae(e.tag,{class:n.value},Ft(t.default))}}),vv=Ot({name:"QBtnGroup",props:{unelevated:Boolean,outline:Boolean,flat:Boolean,rounded:Boolean,square:Boolean,push:Boolean,stretch:Boolean,glossy:Boolean,spread:Boolean},setup(e,{slots:t}){const n=D(()=>{const o=["unelevated","outline","flat","rounded","square","push","stretch","glossy"].filter(a=>e[a]===!0).map(a=>`q-btn-group--${a}`).join(" ");return`q-btn-group row no-wrap${o.length!==0?" "+o:""}`+(e.spread===!0?" q-btn-group--spread":" inline")});return()=>ae("div",{class:n.value},Ft(t.default))}}),Wf=Ot({name:"QBtnToggle",props:{...Rl,modelValue:{required:!0},options:{type:Array,required:!0,validator:e=>e.every(t=>("label"in t||"icon"in t||"slot"in t)&&"value"in t)},color:String,textColor:String,toggleColor:{type:String,default:"primary"},toggleTextColor:String,outline:Boolean,flat:Boolean,unelevated:Boolean,rounded:Boolean,push:Boolean,glossy:Boolean,size:String,padding:String,noCaps:Boolean,noWrap:Boolean,dense:Boolean,readonly:Boolean,disable:Boolean,stack:Boolean,stretch:Boolean,spread:Boolean,clearable:Boolean,ripple:{type:[Boolean,Object],default:!0}},emits:["update:modelValue","clear","click"],setup(e,{slots:t,emit:n}){const o=D(()=>e.options.find(h=>h.value===e.modelValue)!==void 0),a=D(()=>({type:"hidden",name:e.name,value:e.modelValue})),s=sd(a),r=D(()=>fg(e)),i=D(()=>({rounded:e.rounded,dense:e.dense,...r.value})),l=D(()=>e.options.map((h,f)=>{const{attrs:p,value:m,slot:v,...g}=h;return{slot:v,props:{key:f,"aria-pressed":m===e.modelValue?"true":"false",...p,...g,...i.value,disable:e.disable===!0||g.disable===!0,color:m===e.modelValue?d(g,"toggleColor"):d(g,"color"),textColor:m===e.modelValue?d(g,"toggleTextColor"):d(g,"textColor"),noCaps:d(g,"noCaps")===!0,noWrap:d(g,"noWrap")===!0,size:d(g,"size"),padding:d(g,"padding"),ripple:d(g,"ripple"),stack:d(g,"stack")===!0,stretch:d(g,"stretch")===!0,onClick(x){c(m,h,x)}}}}));function c(h,f,p){e.readonly!==!0&&(e.modelValue===h?e.clearable===!0&&(n("update:modelValue",null,null),n("clear")):n("update:modelValue",h,f),n("click",p))}function d(h,f){return h[f]===void 0?e[f]:h[f]}function u(){const h=l.value.map(f=>ae(Ne,f.props,f.slot!==void 0?t[f.slot]:void 0));return e.name!==void 0&&e.disable!==!0&&o.value===!0&&s(h,"push"),ri(t.default,h)}return()=>ae(vv,{class:"q-btn-toggle",...r.value,rounded:e.rounded,stretch:e.stretch,glossy:e.glossy,spread:e.spread},u)}});function gv(e,t){const n=se(null),o=D(()=>e.disable===!0?null:ae("span",{ref:n,class:"no-outline",tabindex:-1}));function a(s){const r=t.value;s?.qAvoidFocus!==!0&&(s?.type.indexOf("key")===0?document.activeElement!==r&&r?.contains(document.activeElement)===!0&&r.focus():n.value!==null&&(s===void 0||r?.contains(s.target)===!0)&&n.value.focus())}return{refocusTargetEl:o,refocusTarget:a}}const yv={xs:30,sm:35,md:40,lg:50,xl:60},bv={...Kn,...im,...Rl,modelValue:{required:!0,default:null},val:{},trueValue:{default:!0},falseValue:{default:!1},indeterminateValue:{default:null},checkedIcon:String,uncheckedIcon:String,indeterminateIcon:String,toggleOrder:{type:String,validator:e=>e==="tf"||e==="ft"},toggleIndeterminate:Boolean,label:String,leftLabel:Boolean,color:String,keepColor:Boolean,dense:Boolean,disable:Boolean,tabindex:[String,Number]},xv=["update:modelValue"];function _v(e,t){const{props:n,slots:o,emit:a,proxy:s}=wt(),{$q:r}=s,i=Yn(n,r),l=se(null),{refocusTargetEl:c,refocusTarget:d}=gv(n,l),u=lm(n,yv),h=D(()=>n.val!==void 0&&Array.isArray(n.modelValue)),f=D(()=>{const b=Ha(n.val);return h.value===!0?n.modelValue.findIndex(O=>Ha(O)===b):-1}),p=D(()=>h.value===!0?f.value!==-1:Ha(n.modelValue)===Ha(n.trueValue)),m=D(()=>h.value===!0?f.value===-1:Ha(n.modelValue)===Ha(n.falseValue)),v=D(()=>p.value===!1&&m.value===!1),g=D(()=>n.disable===!0?-1:n.tabindex||0),x=D(()=>`q-${e} cursor-pointer no-outline row inline no-wrap items-center`+(n.disable===!0?" disabled":"")+(i.value===!0?` q-${e}--dark`:"")+(n.dense===!0?` q-${e}--dense`:"")+(n.leftLabel===!0?" reverse":"")),w=D(()=>{const b=p.value===!0?"truthy":m.value===!0?"falsy":"indet",O=n.color!==void 0&&(n.keepColor===!0||(e==="toggle"?p.value===!0:m.value!==!0))?` text-${n.color}`:"";return`q-${e}__inner relative-position non-selectable q-${e}__inner--${b}${O}`}),z=D(()=>{const b={type:"checkbox"};return n.name!==void 0&&Object.assign(b,{".checked":p.value,"^checked":p.value===!0?"checked":void 0,name:n.name,value:h.value===!0?n.val:n.trueValue}),b}),y=sd(z),T=D(()=>{const b={tabindex:g.value,role:e==="toggle"?"switch":"checkbox","aria-label":n.label,"aria-checked":v.value===!0?"mixed":p.value===!0?"true":"false"};return n.disable===!0&&(b["aria-disabled"]="true"),b});function A(b){b!==void 0&&($n(b),d(b)),n.disable!==!0&&a("update:modelValue",P(),b)}function P(){if(h.value===!0){if(p.value===!0){const b=n.modelValue.slice();return b.splice(f.value,1),b}return n.modelValue.concat([n.val])}if(p.value===!0){if(n.toggleOrder!=="ft"||n.toggleIndeterminate===!1)return n.falseValue}else if(m.value===!0){if(n.toggleOrder==="ft"||n.toggleIndeterminate===!1)return n.trueValue}else return n.toggleOrder!=="ft"?n.trueValue:n.falseValue;return n.indeterminateValue}function _(b){(b.keyCode===13||b.keyCode===32)&&$n(b)}function C(b){(b.keyCode===13||b.keyCode===32)&&A(b)}const M=t(p,v);return Object.assign(s,{toggle:A}),()=>{const b=M();n.disable!==!0&&y(b,"unshift",` q-${e}__native absolute q-ma-none q-pa-none`);const O=[ae("div",{class:w.value,style:u.value,"aria-hidden":"true"},b)];c.value!==null&&O.push(c.value);const k=n.label!==void 0?ri(o.default,[n.label]):Ft(o.default);return k!==void 0&&O.push(ae("div",{class:`q-${e}__label q-anchor--skip`},k)),ae("div",{ref:l,class:x.value,...T.value,onClick:A,onKeydown:_,onKeyup:C},O)}}const Ht=Ot({name:"QToggle",props:{...bv,icon:String,iconColor:String},emits:xv,setup(e){function t(n,o){const a=D(()=>(n.value===!0?e.checkedIcon:o.value===!0?e.indeterminateIcon:e.uncheckedIcon)||e.icon),s=D(()=>n.value===!0?e.iconColor:null);return()=>[ae("div",{class:"q-toggle__track"}),ae("div",{class:"q-toggle__thumb absolute flex flex-center no-wrap"},a.value!==void 0?[ae(Hn,{name:a.value,color:s.value})]:void 0)]}return _v("toggle",t)}}),na=Ot({name:"QCardActions",props:{...hg,vertical:Boolean},setup(e,{slots:t}){const n=pg(e),o=D(()=>`q-card__actions ${n.value} q-card__actions--${e.vertical===!0?"vert column":"horiz row"}`);return()=>ae("div",{class:o.value},Ft(t.default))}}),go=Ot({name:"QCard",props:{...Kn,tag:{type:String,default:"div"},square:Boolean,flat:Boolean,bordered:Boolean},setup(e,{slots:t}){const{proxy:{$q:n}}=wt(),o=Yn(e,n),a=D(()=>"q-card"+(o.value===!0?" q-card--dark q-dark":"")+(e.bordered===!0?" q-card--bordered":"")+(e.square===!0?" q-card--square no-border-radius":"")+(e.flat===!0?" q-card--flat no-shadow":""));return()=>ae(e.tag,{class:a.value},Ft(t.default))}});function A3(e,t,n){let o;function a(){o!==void 0&&(lh.remove(o),o=void 0)}return At(()=>{e.value===!0&&a()}),{removeFromHistory:a,addToHistory(){o={condition:()=>n.value===!0,handler:t},lh.add(o)}}}let tl=0,Zu,Ju,dl,ef=!1,tp,np,op,$s=null;function O3(e){E3(e)&&$n(e)}function E3(e){if(e.target===document.body||e.target.classList.contains("q-layout__backdrop"))return!0;const t=mg(e),n=e.shiftKey&&!e.deltaX,o=!n&&Math.abs(e.deltaX)<=Math.abs(e.deltaY),a=n||o?e.deltaY:e.deltaX;for(let s=0;s<t.length;s++){const r=t[s];if(Y1(r,o))return o?a<0&&r.scrollTop===0?!0:a>0&&r.scrollTop+r.clientHeight===r.scrollHeight:a<0&&r.scrollLeft===0?!0:a>0&&r.scrollLeft+r.clientWidth===r.scrollWidth}return!0}function ap(e){e.target===document&&(document.scrollingElement.scrollTop=document.scrollingElement.scrollTop)}function Ql(e){ef!==!0&&(ef=!0,requestAnimationFrame(()=>{ef=!1;const{height:t}=e.target,{clientHeight:n,scrollTop:o}=document.scrollingElement;(dl===void 0||t!==window.innerHeight)&&(dl=n-t,document.scrollingElement.scrollTop=o),o>dl&&(document.scrollingElement.scrollTop-=Math.ceil((o-dl)/8))}))}function sp(e){const t=document.body,n=window.visualViewport!==void 0;if(e==="add"){const{overflowY:o,overflowX:a}=window.getComputedStyle(t);Zu=X1(window),Ju=K1(window),tp=t.style.left,np=t.style.top,op=window.location.href,t.style.left=`-${Zu}px`,t.style.top=`-${Ju}px`,a!=="hidden"&&(a==="scroll"||t.scrollWidth>window.innerWidth)&&t.classList.add("q-body--force-scrollbar-x"),o!=="hidden"&&(o==="scroll"||t.scrollHeight>window.innerHeight)&&t.classList.add("q-body--force-scrollbar-y"),t.classList.add("q-body--prevent-scroll"),document.qScrollPrevented=!0,pn.is.ios===!0&&(n===!0?(window.scrollTo(0,0),window.visualViewport.addEventListener("resize",Ql,Zo.passiveCapture),window.visualViewport.addEventListener("scroll",Ql,Zo.passiveCapture),window.scrollTo(0,0)):window.addEventListener("scroll",ap,Zo.passiveCapture))}pn.is.desktop===!0&&pn.is.mac===!0&&window[`${e}EventListener`]("wheel",O3,Zo.notPassive),e==="remove"&&(pn.is.ios===!0&&(n===!0?(window.visualViewport.removeEventListener("resize",Ql,Zo.passiveCapture),window.visualViewport.removeEventListener("scroll",Ql,Zo.passiveCapture)):window.removeEventListener("scroll",ap,Zo.passiveCapture)),t.classList.remove("q-body--prevent-scroll"),t.classList.remove("q-body--force-scrollbar-x"),t.classList.remove("q-body--force-scrollbar-y"),document.qScrollPrevented=!1,t.style.left=tp,t.style.top=np,window.location.href===op&&window.scrollTo(Zu,Ju),dl=void 0)}function q3(e){let t="add";if(e===!0){if(tl++,$s!==null){clearTimeout($s),$s=null;return}if(tl>1)return}else{if(tl===0||(tl--,tl>0))return;if(t="remove",pn.is.ios===!0&&pn.is.nativeMobile===!0){$s!==null&&clearTimeout($s),$s=setTimeout(()=>{sp(t),$s=null},100);return}}sp(t)}function P3(){let e;return{preventBodyScroll(t){t!==e&&(e!==void 0||t===!0)&&(e=t,q3(t))}}}let Zl=0;const $3={standard:"fixed-full flex-center",top:"fixed-top justify-center",bottom:"fixed-bottom justify-center",right:"fixed-right items-center",left:"fixed-left items-center"},rp={standard:["scale","scale"],top:["slide-down","slide-up"],bottom:["slide-up","slide-down"],right:["slide-left","slide-right"],left:["slide-right","slide-left"]},Do=Ot({name:"QDialog",inheritAttrs:!1,props:{...p0,...hl,transitionShow:String,transitionHide:String,persistent:Boolean,autoClose:Boolean,allowFocusOutside:Boolean,noEscDismiss:Boolean,noBackdropDismiss:Boolean,noRouteDismiss:Boolean,noRefocus:Boolean,noFocus:Boolean,noShake:Boolean,seamless:Boolean,maximized:Boolean,fullWidth:Boolean,fullHeight:Boolean,square:Boolean,backdropFilter:String,position:{type:String,default:"standard",validator:e=>["standard","top","bottom","left","right"].includes(e)}},emits:[...m0,"shake","click","escapeKey"],setup(e,{slots:t,emit:n,attrs:o}){const a=wt(),s=se(null),r=se(!1),i=se(!1);let l=null,c=null,d,u;const h=D(()=>e.persistent!==!0&&e.noRouteDismiss!==!0&&e.seamless!==!0),{preventBodyScroll:f}=P3(),{registerTimeout:p}=ti(),{registerTick:m,removeTick:v}=Wr(),{transitionProps:g,transitionStyle:x}=y0(e,()=>rp[e.position][0],()=>rp[e.position][1]),w=D(()=>x.value+(e.backdropFilter!==void 0?`;backdrop-filter:${e.backdropFilter};-webkit-backdrop-filter:${e.backdropFilter}`:"")),{showPortal:z,hidePortal:y,portalIsAccessible:T,renderPortal:A}=g0(a,s,ie,"dialog"),{hide:P}=v0({showing:r,hideOnRouteChange:h,handleShow:$,handleHide:I,processOnMount:!0}),{addToHistory:_,removeFromHistory:C}=A3(r,P,h),M=D(()=>`q-dialog__inner flex no-pointer-events q-dialog__inner--${e.maximized===!0?"maximized":"minimized"} q-dialog__inner--${e.position} ${$3[e.position]}`+(i.value===!0?" q-dialog__inner--animating":"")+(e.fullWidth===!0?" q-dialog__inner--fullwidth":"")+(e.fullHeight===!0?" q-dialog__inner--fullheight":"")+(e.square===!0?" q-dialog__inner--square":"")),b=D(()=>r.value===!0&&e.seamless!==!0),O=D(()=>e.autoClose===!0?{onClick:W}:{}),k=D(()=>[`q-dialog fullscreen no-pointer-events q-dialog--${b.value===!0?"modal":"seamless"}`,o.class]);Te(()=>e.maximized,ee=>{r.value===!0&&j(ee)}),Te(b,ee=>{f(ee),ee===!0?(b0(ne),Sm(q)):(Ec(ne),Oc(q))});function $(ee){_(),c=e.noRefocus===!1&&document.activeElement!==null?document.activeElement:null,j(e.maximized),z(),i.value=!0,e.noFocus!==!0?(document.activeElement?.blur(),m(X)):v(),p(()=>{if(a.proxy.$q.platform.is.ios===!0){if(e.seamless!==!0&&document.activeElement){const{top:we,bottom:me}=document.activeElement.getBoundingClientRect(),{innerHeight:J}=window,re=window.visualViewport!==void 0?window.visualViewport.height:J;we>0&&me>re/2&&(document.scrollingElement.scrollTop=Math.min(document.scrollingElement.scrollHeight-re,me>=J?1/0:Math.ceil(document.scrollingElement.scrollTop+me-re/2))),document.activeElement.scrollIntoView()}u=!0,s.value.click(),u=!1}z(!0),i.value=!1,n("show",ee)},e.transitionDuration)}function I(ee){v(),C(),V(!0),i.value=!0,y(),c!==null&&(((ee?.type.indexOf("key")===0?c.closest('[tabindex]:not([tabindex^="-"])'):void 0)||c).focus(),c=null),p(()=>{y(!0),i.value=!1,n("hide",ee)},e.transitionDuration)}function X(ee){Cl(()=>{let we=s.value;if(we!==null){if(ee!==void 0){const me=we.querySelector(ee);if(me!==null){me.focus({preventScroll:!0});return}}we.contains(document.activeElement)!==!0&&(we=we.querySelector("[autofocus][tabindex], [data-autofocus][tabindex]")||we.querySelector("[autofocus] [tabindex], [data-autofocus] [tabindex]")||we.querySelector("[autofocus], [data-autofocus]")||we,we.focus({preventScroll:!0}))}})}function N(ee){ee&&typeof ee.focus=="function"?ee.focus({preventScroll:!0}):X(),n("shake");const we=s.value;we!==null&&(we.classList.remove("q-animate--scale"),we.classList.add("q-animate--scale"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,s.value!==null&&(we.classList.remove("q-animate--scale"),X())},170))}function q(){e.seamless!==!0&&(e.persistent===!0||e.noEscDismiss===!0?e.maximized!==!0&&e.noShake!==!0&&N():(n("escapeKey"),P()))}function V(ee){l!==null&&(clearTimeout(l),l=null),(ee===!0||r.value===!0)&&(j(!1),e.seamless!==!0&&(f(!1),Ec(ne),Oc(q))),ee!==!0&&(c=null)}function j(ee){ee===!0?d!==!0&&(Zl<1&&document.body.classList.add("q-body--dialog"),Zl++,d=!0):d===!0&&(Zl<2&&document.body.classList.remove("q-body--dialog"),Zl--,d=!1)}function W(ee){u!==!0&&(P(ee),n("click",ee))}function Q(ee){e.persistent!==!0&&e.noBackdropDismiss!==!0?P(ee):e.noShake!==!0&&N()}function ne(ee){e.allowFocusOutside!==!0&&T.value===!0&&em(s.value,ee.target)!==!0&&X('[tabindex]:not([tabindex="-1"])')}Object.assign(a.proxy,{focus:X,shake:N,__updateRefocusTarget(ee){c=ee||null}}),At(V);function ie(){return ae("div",{role:"dialog","aria-modal":b.value===!0?"true":"false",...o,class:k.value},[ae(Jr,{name:"q-transition--fade",appear:!0},()=>b.value===!0?ae("div",{class:"q-dialog__backdrop fixed-full",style:w.value,"aria-hidden":"true",tabindex:-1,onClick:Q}):null),ae(Jr,g.value,()=>r.value===!0?ae("div",{ref:s,class:M.value,style:x.value,tabindex:-1,...O.value},Ft(t.default)):null)])}return A}}),I3=new Set("if else for while loop break continue return const let var fn struct switch case default discard in out inout uniform select true false".split(" ")),D3=/^(void|bool|int|uint|float|[iu]?vec[234][fiu]?|mat[234](x[234])?f?|f32|i32|u32|array|vec[234]|sampler2D|texture_\w+)$/,B3=/(\/\/[^\n]*)|(#\w+)|(\b\d+\.?\d*(?:e[+-]?\d+)?[fu]?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/g,kc=e=>e.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),Cr=(e,t)=>`<span class="hl-${e}">${kc(t)}</span>`;function F3(e){let t="",n=0;for(const o of e.matchAll(B3)){t+=kc(e.slice(n,o.index));const[a,s,r,i,l,c]=o,d=l??c;s?t+=Cr("comment",a):r?t+=Cr("directive",a):i?t+=Cr("number",a):D3.test(d)?t+=Cr("type",a):I3.has(d)?t+=Cr("keyword",a):t+=l?Cr("call",a):kc(a),n=o.index+a.length}return t+kc(e.slice(n))}const N3={class:"text-subtitle1"},G3={class:"export-note"},V3={key:0,class:"text-negative"},U3=["innerHTML"],L3={__name:"ExportDialog",props:{node:{type:Object,default:null}},emits:["close"],setup(e){const t=e,n=k0(),o=Rt("engine",null),a={shadertoy:"https://www.shadertoy.com/new",computetoys:"https://compute.toys/new"},s=se("shadertoy"),r=se("colours"),i=se("shaded"),l=se(!0),c=[{label:"Platform",model:s,names:Sc},{label:"Form",model:r,names:cv},{label:"View",model:i,names:dv}],d={inlined:"Readable: library, nested scene, render; one grey material.",colours:"Readable: library, nested scene with its colours, render.",specialised:"The editor's shader for this structure, its numbers in a constant array.",interpreter:"The editor's interpreter for any program of these ops, the program in a constant array."},u=z=>Object.entries(z).map(([y,T])=>({value:y,label:T})),h=D(()=>pv(t.node)),f=D(()=>t.node?.parent?null:mv(o?.value)),p=D(()=>{try{const z=l.value?f.value:null;return{code:hv(t.node.serialize(!0),{platform:s.value,form:r.value,view:i.value,camera:z,title:h.value,world:t.node.scene?.world})}}catch(z){return{failure:`This node cannot be exported: ${z.message}`}}}),m=D(()=>p.value.code),v=D(()=>p.value.failure),g=D(()=>m.value?.split(`
`).length??0),x=D(()=>F3(m.value??""));function w(){S0(m.value).then(()=>n.notify({message:`Copied for ${Sc[s.value]}`}))}return(z,y)=>(F(),xe(Do,{"model-value":!!e.node,"onUpdate:modelValue":y[1]||(y[1]=T=>!T&&z.$emit("close"))},{default:E(()=>[e.node?(F(),xe(go,{key:0,dark:"",class:"export-card"},{default:E(()=>[S(Xt,{class:"row items-center q-gutter-sm q-pb-sm"},{default:E(()=>[B("div",N3,"Export "+ye(h.value),1),S(wl),je(S(Ne,{flat:"",round:"",dense:"",icon:"mdi-close"},null,512),[[ut]])]),_:1}),S(Xt,{class:"q-pt-none export-options"},{default:E(()=>[(F(),te(Ve,null,ot(c,T=>B("div",{key:T.label,class:"export-choice"},[B("span",null,ye(T.label),1),S(Wf,{modelValue:T.model.value,"onUpdate:modelValue":A=>T.model.value=A,options:u(T.names),spread:"",dense:"",dark:"","no-caps":"",unelevated:"","toggle-color":"primary",class:"segmented"},null,8,["modelValue","onUpdate:modelValue","options"])])),64)),B("div",G3,[B("span",null,ye(d[r.value])+" "+ye(g.value)+" lines.",1),S(Ht,{modelValue:l.value,"onUpdate:modelValue":y[0]||(y[0]=T=>l.value=T),disable:!f.value,dense:"",dark:"",size:"sm",label:"Editor's camera"},null,8,["modelValue","disable"])])]),_:1}),S(Xt,{class:"q-pt-none code-section"},{default:E(()=>[v.value?(F(),te("div",V3,ye(v.value),1)):(F(),te("pre",{key:1,class:"export-code",innerHTML:x.value},null,8,U3))]),_:1}),S(na,{align:"right"},{default:E(()=>[S(Ne,{flat:"","no-caps":"",icon:"mdi-open-in-new",label:`Open ${H(Sc)[s.value]}`,href:a[s.value],target:"_blank"},null,8,["label","href"]),S(Ne,{unelevated:"","no-caps":"",color:"primary",icon:"mdi-content-copy",label:"Copy",disable:!!v.value,onClick:w},null,8,["disable"])]),_:1})]),_:1})):Ie("",!0)]),_:1},8,["model-value"]))}},wv=zt(L3,[["__scopeId","data-v-364aff5b"]]),Hf=64*256,ip=64,tf=8,lp=32,j3=(e,t)=>{const{code:n,dispatch:o}=gx(oi,zl,e),a=s=>`(${s} == ${Za} || ${s} == ${no} || ${s} == ${Wn})`;return`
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
var<private> stack: array<vec4f, ${ip}>;
fn openAt(i: i32) -> i32 { return i32(stack[i].x); }
fn sdfTexel(i: i32) -> vec4f { return sdfProgram[i]; }
${n}
fn entry(i: u32) -> i32 { return i32(cells[4u * params.poolTexel + i]); }
// a bound's end: past its header and what it guards
fn past(at: i32) -> i32 { return at + ${Bn} + i32(sdfTexel(at).z); }
fn boundIndex(at: i32) -> u32 { return u32(sdfTexel(at + 2).x); }
// the bounds pruned over the cell at hand, a bit each
var<private> mask: array<u32, ${t}>;
fn masked(i: u32) -> bool { return ((mask[i / 32u] >> (i % 32u)) & 1u) == 1u; }
fn prune(i: u32) { mask[i / 32u] = mask[i / 32u] | (1u << (i % 32u)); }
fn keep(i: u32) { mask[i / 32u] = mask[i / 32u] & ~(1u << (i % 32u)); }

// the parent's list run at p, setting in the mask each bound pruned over the cell (h_ its half diagonal). One loop
// walks the list's ranges and closes the bounds that end as it passes them, at a pruned first or at the end
fn centre(list: u32, count: u32, p: vec3f, h_: f32) -> f32 {
  var points: array<vec3f, ${vn}>;
  var distances: array<f32, ${vn}>;
  points[0] = p;
  var open = 0;
  var other = 0;
  // a bound that did not fit the open stack: no reset may run after it, as it could prune what is still open
  var overflowed = false;
  var resetUnion: array<i32, ${tf}>;
  var resetTo: array<i32, ${tf}>;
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
      distances[i32(sdfTexel(start).y)] = ${oi.float(id)};
      at = past(start);
      r = r + 2u;
      read = false;
      continue;
    }
    let h = sdfTexel(at);
    let op = i32(h.x);
    if (op == ${Wn}) {
      at = at + ${Bn};
      continue;
    }
    if (op == ${Za} || op == ${no}) {
      let sphere = sdfTexel(at + 1);
      let info = sdfTexel(at + 2);
      let soFar = select(1.0, -1.0, op == ${no}) * distances[i32(h.y)];
      if (length(p - sphere.xyz) - sphere.w - h_ - h.w > soFar + info.z * h_) {
        prune(u32(info.x));
        at = past(at);
      } else {
        if (open < ${ip}) {
          let next = i32(sdfTexel(at + ${Bn}).x);
          stack[open] = vec4f(f32(at), soFar, select(1.0, 0.0, next == ${Za} || next == ${no}), f32(past(at)));
          open = open + 1;
        } else {
          overflowed = true;
        }
        at = at + ${Bn};
      }
      continue;
    }
    if (op < 0) { r = count; continue; }
    let size = 1 + sdfLength(op);
    let isCombine = ${W3(e)};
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
        if (slot < 0 && resets < ${tf}) { slot = resets; resets = resets + 1; }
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
        at = at + ${Bn};
      } else {
        putRange(kept, at);
        if (op == ${Wn}) { putFirst(at); }
        at = past(at);
        kept = at;
      }
    }
  }
  return listed;
}

fn record(i: u32, distance: f32, list: u32, count: u32, kids: u32) {
  let at = 4u * (${Oo}u + i);
  cells[at] = bitcast<u32>(distance);
  cells[at + 1u] = list;
  cells[at + 2u] = count;
  cells[at + 3u] = kids;
}

@compute @workgroup_size(64) fn level(@builtin(global_invocation_id) id: vec3u) {
  let s = params.split;
  let total = atomicLoad(&counters[2u + params.level]) * s * s * s;
  for (var t = id.x; t < total; t = t + ${Hf}u) {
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
        kids = ${Oo}u + k;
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
  for (var t = id.x; t < total; t = t + ${Hf}u) {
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
    let was = 4u * (${Oo}u + at);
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
      var k = oldKids - ${Oo}u;
      if (oldKids == 0u) { k = atomicAdd(&counters[0], 64u); }
      if (k + 64u <= params.records) {
        kids = ${Oo}u + k;
        children[atomicAdd(&counters[3u + params.level], 1u)] = Parent(list, n, k, select(0u, 1u, same && oldKids != 0u), low, side);
      }
    }
    record(at, distance, list, n, kids);
  }
}
`},W3=e=>[...e].filter(t=>Je[t]?.kind==="combine").map(t=>`op == ${Je[t].code}`).join(" || ")||"false";function cp(e,{rows:t=4096,n=16,depth:o=2}={}){const a=new Map,s=(_,C)=>{const M=[..._].sort().join()+C;if(!a.has(M)){const b=e.createShaderModule({code:j3(_,C)}),O=k=>e.createComputePipeline({layout:"auto",compute:{module:b,entryPoint:k}});a.set(M,{module:b,pipeline:O("level"),patching:O("refresh")})}return a.get(M)},r=Eo*t,i=Math.floor((r-Oo)/5/64)*64,l=Oo+i,c=4*(r-l),d=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,u=e.createBuffer({size:16*r,usage:d}),h=e.createBuffer({size:16*4,usage:d}),f=[0,1].map(()=>e.createBuffer({size:(i/64+1)*lp,usage:d})),p=e.createTexture({size:[Eo,t],format:"rgba32uint",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC});let m=null;const v=Array.from({length:o+1},()=>e.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}));let g=null;const x=_=>{(!m||m.size<_.texels.byteLength)&&(m?.destroy(),m=e.createBuffer({size:_.texels.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),e.queue.writeBuffer(m,0,_.texels)},w=(_,C,M,b,O,k=0)=>{for(let $=0;$<=o;$++){const I=new ArrayBuffer(48);new Float32Array(I,0,5).set([...C,_.lipschitz]),new Uint32Array(I,20,7).set([$?4:n,$,o,i,c,l,k]),e.queue.writeBuffer(v[$],0,I);const X=O.beginComputePass();X.setPipeline(M);const N=[m,u,h,f[$%2],f[($+1)%2],v[$],...k?[g]:[]];X.setBindGroup(0,e.createBindGroup({layout:M.getBindGroupLayout(0),entries:N.map((q,V)=>({binding:V,resource:{buffer:q}}))})),X.dispatchWorkgroups(Hf/64),X.end()}return O.copyBufferToTexture({buffer:u,bytesPerRow:16*Eo},{texture:b},[Eo,t]),e.queue.submit([O.finish()]),b},z=([_,C,M,b],O)=>{const k=new ArrayBuffer(lp);return new Uint32Array(k,0,4).set([0,2,0,O]),new Float32Array(k,16,4).set([_-b,C-b,M-b,2*b]),k};function y(_,{region:C=_.bound,into:M=p,encoder:b=e.createCommandEncoder()}={}){return x(_),e.queue.writeBuffer(u,0,Uint32Array.from([...C.map(jh),n,4,jh(_.lipschitz),l])),e.queue.writeBuffer(u,16*l,Uint32Array.from([0,_.length])),e.queue.writeBuffer(h,0,Uint32Array.from([n**3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0])),e.queue.writeBuffer(f[0],0,z(C,0)),w(_,C,s(_.ops,Math.max(1,Math.ceil(_.bounds/32))).pipeline,M,b)}function T(_,C,{region:M=_.bound,into:b=p,encoder:O=e.createCommandEncoder()}={}){return C.length?(x(_),(!g||g.size<C.byteLength)&&(g?.destroy(),g=e.createBuffer({size:Math.max(256,2*C.byteLength),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),e.queue.writeBuffer(g,0,C),e.queue.writeBuffer(h,8,Uint32Array.from([1,0,0,0,0,0,0,0,0,0,0,0,0,0])),e.queue.writeBuffer(f[0],0,z(M,1)),w(_,M,s(_.ops,Math.max(1,Math.ceil(_.bounds/32))).patching,b,O,C.length)):b}async function A(){const _=e.createBuffer({size:8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),C=e.createCommandEncoder();C.copyBufferToBuffer(h,0,_,0,8),e.queue.submit([C.finish()]),await _.mapAsync(GPUMapMode.READ);const[M,b]=new Uint32Array(_.getMappedRange());return _.destroy(),Math.max(M/i,b/c)}function P(){for(const _ of[u,h,...f,...v,m,g])_?.destroy();p.destroy()}return{build:y,patch:T,needed:A,destroy:P,rows:t,depth:o,texture:p,cells:u,counters:h,compilation:_=>s(_.ops,Math.max(1,Math.ceil(_.bounds/32))).module.getCompilationInfo()}}function H3(e){if(e._asyncPipelines)return e._asyncPipelines;const t=e._cacheRenderPipeline,n=e._device,o=new Map,a=t.getRenderPipeline.bind(t);function s(r,i,l,c){const d=n.createRenderPipeline;let u=null;n.createRenderPipeline=h=>(u=h,null);try{t._setVertexState(r),t._createRenderPipeline(r,t.constructor._GetTopology(i),l)}finally{n.createRenderPipeline=d,t._setVertexState(c)}return u}return t.getRenderPipeline=(r,i,l,c)=>{const d=a(r,i,l,c);for(const[u,h]of o){if(h.beside!==i||!u.isReady())continue;o.delete(u);const f=s(u,r,d?l:1,i);n.createRenderPipelineAsync(f).then(()=>h.done(!0),()=>h.done(!1))}return d},e._asyncPipelines=(r,i)=>new Promise(l=>o.set(r,{beside:i,done:l}))}const Xf=`fn trace(origin: vec3f, dir: vec3f, near: f32, far: f32, eps: f32, radius: f32, spread: f32, steps: f32, relax: f32, taps: f32, h: f32, samples: f32, reach: f32, light: vec3f, shadows: f32, every: f32, phase: f32) -> mat4x4f {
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
        let overshot: bool = omega > 1.0 && d + previous < stride;
        if (overshot) {
          stride = stride - omega * stride;
          omega = 1.0;
        } else {
          stride = d * omega;
        }
        previous = d;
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
          along = along + clamp(d, 0.02, 0.5);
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
  return mat4x4f(t, hit, taken, open, normal.x, normal.y, normal.z, clamp(lit, 0.0, 1.0), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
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
}`,dp=`mat4 trace(vec3 origin, vec3 dir, float near, float far, float eps, float radius, float spread, float steps, float relax, float taps, float h, float samples, float reach, vec3 light, float shadows, float every, float phase) {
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
        bool overshot = omega > 1.0 && d + previous < stride;
        if (overshot) {
          stride = stride - omega * stride;
          omega = 1.0;
        } else {
          stride = d * omega;
        }
        previous = d;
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
          along = along + clamp(d, 0.02, 0.5);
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
  return mat4(t, hit, taken, open, normal.x, normal.y, normal.z, clamp(lit, 0.0, 1.0), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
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
}`,Sv=["skyKind","zenith","horizon","ground","sunDirection","sunColour","sunDisc"],kv=["skyKind","zenith","horizon","ground","sunDirection","sunColour","ambient","fogColour","fogDensity"],Kf=new Set(["camPosition","camForward","camRight","camUp","light","zenith","horizon","ground","sunDirection","sunColour","fogColour"]),X3={solid:0,wireframe:1,rendered:2},K3={skyKind:0,zenith:[.2,.2,.2],horizon:[.2,.2,.2],ground:[.2,.2,.2],sunDirection:[.4,.8,.45],sunColour:[1,1,1],sunDisc:1,ambient:.3,fogColour:[.5,.5,.5],fogDensity:0},Y3=[57/255,57/255,57/255],Jl={wgsl:`fn skyLight(d: vec3f) -> vec3f {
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
}`},Q3=.18,Z3=32,Yf=32,zv=1,J3=new Set([0,zv,2]),Qf=["camInverse","camPosition","camForward","camRight","camUp","ortho","orthoHalf","near","far","eps","pixel","steps","relax","aoSamples","aoEvery","aoPhase","light","bound","slice","jitter","refine","warm","volume","volumeBox","region","baseRegion","shading","shadows","rim","pbr","thick","rays","raySizes","raySteps","meshShadow",...kv],e_=(e,t)=>!!e?.bound&&e.structure===t.structure&&e.lipschitz===t.lipschitz&&t.bound?.every((n,o)=>n===e.bound[o]);function t_(e,t){const n=[];for(let o=0;o<t.length;o++)for(let a=4*o;a<4*o+4;a++)if(e.texels[a]!==t.texels[a]){n.push(o);break}return Int32Array.from(n)}const n_=1e4,up=5e3,fp=(e,t)=>e.includes("sdfFloor")?`  sdfFloor = ${t};`:"",nf=2048,Rr="1.0, 0.667, 0.251",Ar="0.945, 0.345, 0.0",zn=256,hp={wgsl:`const FEEDBACK_LEAST = 0.08;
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
}`},o_=["region","view","jitter","eyeInverse","eye","eyeForward","previous","fresh"],a_=["blank","selectionShown","hiddenOn","selected","hovered","outline","debugScale","region","accumRegion","view","edges","eyeInverse","eye","eyeForward","gridAxis","gridBehind","grid","shading","background","wire",...Sv],Zf=["sdfProgram","sdfCells","sdfBase","sdfVolume"],s_=[...Zf,"sdfHit","sdfHitSurface","meshDepth"],r_=[0,0,0,5],Wc={steps:"m.z",nodes:"sdfNodes"},i_=300,l_=3,Vt=256,Sa=16,of=Vt/Sa,c_=e=>({width:Sa*Vt/(e?1:4),height:Vt/Sa*Vt}),d_=[0,0,1,0],Yo={width:48,height:48},u_=.002,nl=[{label:"as made"},{label:"scalars",scalars:!0},{label:"no bound skips",skips:!1},{label:"no cells",cells:!1},{label:"plain",scalars:!0,skips:!1,cells:!1}];function pp(e,t){let n=0;for(let o=0;o<e.length;o+=4)(e[o+2]!==t[o+2]||e[o+2]>.5&&(f_(e[o],t[o])>12||Math.abs(e[o+3]-t[o+3])>.01*Math.abs(e[o+3])+.001))&&n++;return n}function ec(e,t){let n=1,o=0;for(;e>0;e=Math.floor(e/t))n/=t,o+=n*(e%t);return o}const f_=(e,t)=>Math.max(Math.abs(e%256-t%256),Math.abs(Math.floor(e/256)%256-Math.floor(t/256)%256),Math.abs(Math.floor(e/65536)-Math.floor(t/65536))),h_={wgsl:{target:oi,library:zl,raymarch:Xf,march:(e,t,n=!1)=>`varying vUV: vec2f;
${[...new Set(Qf)].map(o=>`uniform ${o}: ${Kf.has(o)?"vec3f":{camInverse:"mat4x4f",rays:"mat4x4f",raySizes:"vec4f",orthoHalf:"vec2f",bound:"vec4f",volumeBox:"vec4f",slice:"vec4f",jitter:"vec2f",region:"vec2f",baseRegion:"vec2f"}[o]??"f32"};`).join(`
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
${fp(e,"max(uniforms.eps, sdfCone.x + sdfCone.y * length(p - sdfRay))")}
  let g = (p - uniforms.volumeBox.xyz) / uniforms.volumeBox.w;
  let n = f32(${Vt} - 1);
  if (fine > 0.5 || uniforms.volume < 0.5 || any(g < vec3f(0.0)) || any(g > vec3f(n))) { return sdfExact(p); }
  // the texture filters between voxel centres: one fetch
  return textureSampleLevel(sdfVolume, sdfVolumeSampler, (g + 0.5) / f32(${Vt}), 0.0).r;
}
fn sdfDistance(p: vec3f) -> f32 { return sdfAt(p, 1.0); }
${n?`// a bake's texel, at a fragment's position in the target: the program's distance at its voxel, the slices tiled
// VOLUME_TILES a row (copied into the volume)
fn baked(at: vec2f) -> vec4f {
  let px = vec2i(floor(at));
  let z = px.x / ${Vt} + (px.y / ${Vt}) * ${Sa};
  return vec4f(sdfExact(uniforms.volumeBox.xyz + vec3f(f32(px.x % ${Vt}), f32(px.y % ${Vt}), f32(z)) * uniforms.volumeBox.w), 0.0, 0.0, 0.0);
}`:""}
${Xf}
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
${Jl.wgsl}
${cl.wgsl}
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
  for (var i = 0; i < 48 + 4 * ${Yf}; i++) {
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
  if (span.x < span.y && meshAt < 0.0) { r = trace(origin, dir, span.x, span.y, uniforms.eps, cone.x, cone.y, uniforms.steps, uniforms.relax, ${t?"0.0":"4.0"}, 0.001, ${t?"0.0":"uniforms.aoSamples"}, 0.1, uniforms.sunDirection, ${t?"0.0":"uniforms.shadows"}, uniforms.aoEvery, uniforms.aoPhase); }
  let m = r[0];
${t?`  return sdfOut(vec4f(${Wc[t]}, 1.0, 1.0, 0.0), vec4f(0.0));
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
  return sdfLit(vec4f(packColour(colour), s.colour.a, s.id, m.x * dot(dir, uniforms.camForward)), vec4f(packNormal(r[1].xyz), packColour(vec3f(s.props.y, s.props.z, m.w)), s.props.w, 0.0), shares, thickness);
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
${hp.wgsl}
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
${Jl.wgsl}
${cl.wgsl}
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
  if (id < 0.5 || i >= i32(textureDimensions(sdfFrames).y) * ${zn}) { return p; }
  let at = vec2i(3 * (i % ${zn}), i / ${zn});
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
  return vec4f(select(vec3f(${Ar}), vec3f(${Rr}), picked(h.z, true) > 0.5), 1.0);
}
// whether a shape is the primary one, or (not primary) any selected one
fn picked(id: f32, primary: bool) -> f32 {
  let i = i32(id);
  let mark = select(0.0, textureLoad(sdfSelection, vec2i(i % ${zn}, i / ${zn}), 0).r, id > 0.5 && i < i32(textureDimensions(sdfSelection).y) * ${zn});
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
  // a count on a log scale from black through blue, green and yellow to red
  let t = clamp(log2(1.0 + m.x) / log2(1.0 + uniforms.debugScale), 0.0, 1.0);
  var shown: FragmentOutputs;
  shown.color = vec4f(clamp(vec3f(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), vec3f(0.0), vec3f(1.0)) * min(1.0, 4.0 * t), 1.0);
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
      let ink = select(select(vec3f(0.85), vec3f(${Ar}), picked(c.z, false) > 0.5), vec3f(${Rr}), picked(c.z, true) > 0.5);
      colour = vec4f(mix(colour.rgb, ink, max(wires(q, c), contour * 0.45)), 1.0);
    }
    if (uniforms.hiddenOn > 0.5) {
      let hidden = hiddenOutline(input.vUV, q);
      colour = vec4f(mix(colour.rgb, hidden.rgb, hidden.a * 0.9), 1.0);
    }
  }
  if (!wireframe && (uniforms.shading < 1.5 || uniforms.selectionShown > 0.5)) {
    colour = mix(colour, vec4f(${Ar}, 1.0), outlineAt(input.vUV, false));
    colour = mix(colour, vec4f(${Rr}, 1.0), outlineAt(input.vUV, true));
  }
  var out: FragmentOutputs;
  out.color = colour;
  return out;
#endif
}`},glsl:{target:F0,library:lv,raymarch:dp,march:(e,t,n=!1,o=!1)=>`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
varying vec2 vUV;
${[...new Set(Qf)].map(a=>`uniform ${Kf.has(a)?"vec3":{camInverse:"mat4",rays:"mat4",raySizes:"vec4",orthoHalf:"vec2",bound:"vec4",volumeBox:"vec4",slice:"vec4",jitter:"vec2",region:"vec2",baseRegion:"vec2"}[a]??"float"} ${a};`).join(`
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
  int x = (i.z % ${Sa}) * ${Vt} + i.x;
  int y = (i.z / ${Sa}) * ${Vt} + i.y;
  return uintBitsToFloat(texelFetch(sdfVolume, ivec2(x / 4, y), 0))[x % 4];
}
// the scene's distance: within the volume (volume > 0.5), unless asked fine, its voxels' trilinear blend, else the
// program's own
float sdfAt(vec3 p, float fine) {
${fp(e,"max(eps, sdfCone.x + sdfCone.y * length(p - sdfRay))")}
  vec3 g = (p - volumeBox.xyz) / volumeBox.w;
  float n = float(${Vt} - 1);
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
  for (int i = 0; i < 48 + 4 * ${Yf}; i++) {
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
    int z = (x / ${Vt}) + (px.y / ${Vt}) * ${Sa};
    out4[c] = sdfExact(volumeBox.xyz + vec3(float(x % ${Vt}), float(px.y % ${Vt}), float(z)) * volumeBox.w);
  }
  return out4;
}`:""}
${dp}
// the march's values as the bits of an unsigned target, which every WebGL 2 device renders to (many phones render
// to no float target)
layout(location = 0) out highp uvec4 sdfOut;
layout(location = 1) out highp uvec4 sdfSurfaceOut;
#define SDF_OUT(v) sdfOut = floatBitsToUint(v); sdfSurfaceOut = uvec4(0u)
${Jl.glsl}
${cl.glsl}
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
  mat4 r = span.x < span.y ? trace(origin, dir, span.x, span.y, eps, cone.x, cone.y, steps, relax, ${t?"0.0":"4.0"}, 0.001, ${t?"0.0":"aoSamples"}, 0.1, sunDirection, ${t?"0.0":"shadows"}, aoEvery, aoPhase) : mat4(0.0);
  vec4 m = r[0];
${t?`  SDF_OUT(vec4(${Wc[t]}, 1.0, 1.0, 0.0));
}`:`  if (m.y < 0.5) {
    SDF_OUT(vec4(0.0, 0.0, 0.0, 3.0e38));
    return;
  }
  SdfSurface s = sdfSurface(origin + dir * m.x);
  // Babylon's materials light the surface (pbr): the picture keeps its own colour, unlit; the light pass reads the rest
  vec3 colour = pbr > 0.5 ? s.colour.rgb : shade(s.colour.rgb, r[1], dir, m.w, m.x);
  sdfOut = floatBitsToUint(vec4(packColour(colour), s.colour.a, s.id, m.x * dot(dir, camForward)));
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
${hp.glsl}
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
  if (id < 0.5 || i >= textureSize(sdfFrames, 0).y * ${zn}) return p;
  ivec2 at = ivec2(3 * (i % ${zn}), i / ${zn});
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
${Jl.glsl}
${cl.glsl}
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
  float mark = id > 0.5 && i < textureSize(sdfSelection, 0).y * ${zn} ? texelFetch(sdfSelection, ivec2(i % ${zn}, i / ${zn}), 0).r : 0.0;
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
  return vec4(picked(h.z, true) > 0.5 ? vec3(${Rr}) : vec3(${Ar}), 1.0);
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
  gl_FragColor = vec4(clamp(vec3(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), 0.0, 1.0) * min(1.0, 4.0 * t), 1.0);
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
      vec3 ink = picked(c.z, true) > 0.5 ? vec3(${Rr}) : picked(c.z, false) > 0.5 ? vec3(${Ar}) : vec3(0.85);
      colour = vec4(mix(colour.rgb, ink, max(wires(q, c), contour * 0.45)), 1.0);
    }
    if (hiddenOn > 0.5) {
      vec4 hidden = hiddenOutline(vUV, q);
      colour = vec4(mix(colour.rgb, hidden.rgb, hidden.a * 0.9), 1.0);
    }
  }
  if (!wireframe && (shading < 1.5 || selectionShown > 0.5)) {
    colour = mix(colour, vec4(${Ar}, 1.0), outlineAt(vUV, false));
    colour = mix(colour, vec4(${Rr}, 1.0), outlineAt(vUV, true));
  }
  gl_FragColor = colour;
#endif
}`}};function p_({B:e,scene:t,camera:n,settings:o,light:a=new e.Vector3(0,1,0),ops:s=Object.keys(Je),size:r,own:i=!0,refines:l=!0,edges:c=()=>!0,temporal:d=()=>!1,warm:u=()=>!1,volume:h=()=>!1,pbr:f=()=>!1,pbrReady:p=()=>!0}){const{Matrix:m,EffectRenderer:v,EffectWrapper:g,PostProcess:x,ShaderStore:w,ShaderLanguage:z,Constants:y,Camera:T,Vector3:A,Viewport:P}=e,_=t.getEngine(),C=h_[_.isWebGPU?"wgsl":"glsl"],M=_.isWebGPU?z.WGSL:z.GLSL,b=new v(_),O=new P(0,0,1,1);let k=O;b.setViewport=()=>_.setViewport(k);let $=null;const I=()=>$??r();let X=!1,N=null;const q=()=>{const R=n.getProjectionMatrix().m.slice(),Y=_.getAspectRatio(n,!0);return n.mode===T.PERSPECTIVE_CAMERA&&(n.fovMode===T.FOVMODE_VERTICAL_FIXED?R[0]=R[5]/Y:R[5]=R[0]*Y),{inverse:n.getViewMatrix().multiply(m.FromArray(R)).invert(),lens:R}},V=(R,Y,ve=!0,ge=r())=>{N=q(),$=ge,k=ve instanceof P?ve:ve?new P(0,0,ge.width/Y.width,ge.height/Y.height):O,b.render(R,Y),k=O,$=null},j=_.isWebGPU?w.ShadersStoreWGSL:w.ShadersStore,W=R=>{let Y=2166136261;for(let ge=0;ge<R.length;ge++)Y=Math.imul(Y^R.charCodeAt(ge),16777619);const ve=`sdf${(Y>>>0).toString(36)}${R.length.toString(36)}`;return j[`${ve}FragmentShader`]??=R,ve},Q=R=>{const Y=new g({engine:_,shaderLanguage:M,...R,fragmentShader:W(R.fragmentShader),useShaderStore:!0});return Y.stored=Y.options.fragmentShader,Y},ne=R=>{const{effect:Y}=R;if(R.onApplyObservable.clear(),R.onEffectCreatedObservable.clear(),Y&&!Y.isReady())return Y.executeWhenCompiled(()=>ne(R));setTimeout(()=>{Y?.dispose(),(!Y||Y._isDisposed)&&delete j[`${R.stored}FragmentShader`]},n_)},ie=(R,Y,ve=!1,ge=!1)=>{const ze=Q({name:ve?"sdfBake":ge?"sdfLight":"sdfMarch",fragmentShader:C.march(R,Y,ve,ge),uniformNames:[...Qf],samplerNames:[...ge?s_:ee?Zf:[...Zf,"meshDepth"]],shaderLanguage:M});return ze.onApplyObservable.add(()=>Oa(ze.effect)),ze.sdf=R,ze},ee=!_.isWebGPU,we=R=>R.light??=ie(R.sdf,void 0,!1,!0),me=R=>!!R?.effect?.isReady()&&R.compiled!==!1,J=()=>o().shading==="rendered"&&f(),re=()=>J()&&p()&&(!ee||!!Re?.general&&me(we(Re.general))),Be=R=>[R.getTypeID(),R.getAbsolutePosition().asArray(),R.direction?.asArray()??[],R.radius].join(),Ue=()=>t.lights.filter(R=>R.isEnabled()&&R.shadowEnabled&&J3.has(R.getTypeID())).slice(0,4),Qe=R=>{const Y=()=>{const ge=R.effect?.getPipelineContext();return!ge?.program||ge.isReady};if(R?.light&&Qe(R.light),!R||Y())return R&&ne(R);const ve=setInterval(()=>Y()&&(clearInterval(ve),ne(R)),250)};let We=new Set(jb(s));const Ae=R=>{const Y=D0(C.target,C.library,We,{cells:!0,count:R in Wc});return{debug:R,sdf:Y,general:ie(Y,R),bake:null,own:null,ownOf:null,tried:null,since:0,trusted:null,checking:null}},L=R=>{Qe(R?.general),Qe(R?.bake),Qe(R?.own)};let le=0;const pe=({label:R,...Y},ve)=>ie(B0(C.target,C.library,ue,{cells:!0,count:ve in Wc,...Y}),ve),be=typeof i=="function"?i:()=>i;function He(R){if(be()&&!(!_.isWebGPU&&J()&&!re()&&R.tried!==he))if(R.ownOf!==he&&(Qe(R.own),R.own=R.ownOf=null),R.tried!==he&&me(R.general)&&ue.length<=nf){const Y=R.own=pe(nl[le],R.debug);R.ownOf=R.tried=he,R.since=performance.now(),_.isWebGPU&&(Y.compiled=!1,H3(_)(Y.effect,R.general.effect).then(ve=>{Y.compiled=ve,ve&&t.onNeedsRedrawObservable?.notifyObservers?.(!0)}))}else R.own&&R.own.compiled!==!1&&!me(R.own)&&performance.now()-R.since>up&&(Qe(R.own),R.own=R.ownOf=null)}let Re=Ae(),de=null,he="",ue=null,Ee=null,ke=null,Ce=null,qe=null,at=0,mt=!1,dt=!0,st=_.isWebGPU?cp(_._device):null;const fe=st&&Math.min(_._device.limits.maxTextureDimension2D,Math.floor(_._device.limits.maxStorageBufferBindingSize/16/Eo)),Oe=(R,Y)=>(st.destroy(),st=cp(_._device,{rows:R,depth:Y}));let De=null;function Ze(R,Y,ve){De||(De=new Worker(new URL("/sdf-editor/assets/prune.worker-B3ZYhAEZ.js",import.meta.url),{type:"module"}),De.onmessage=({data:ze})=>{ze.id===at&&(K(ze.cells),dt=!0,tn="")});const ge=Object.fromEntries(Object.entries(R).filter(([,ze])=>typeof ze!="function"));De.postMessage({id:ve,program:ge,options:{region:Y}})}let ct=null;function Tt(R,Y){const ve=R.bound??r_,ge=++at;if(Y&&st&&e_(ct,R)){st.patch(R,t_(ct,R),{region:ve,into:ke._hardwareTexture.underlyingResource}),ct=R,tn="",st.needed().then(ze=>ze>1&&ge===at&&!mt&&(ct=null,Tt(R,Y)),()=>{});return}ct=null,dt=R.length<=nf,dt||(Ce??=U(1),_.updateRawTexture(Ce,Qu(R.length),y.TEXTUREFORMAT_RGBA_INTEGER,!1,null,y.TEXTURETYPE_UNSIGNED_INTEGER)),!Y&&dt||R.lipschitz>=Uf?(dt=!0,K(Qu(R.length))):st?Nt(R,ve,ge):(K(Qu(R.length)),Ze(R,ve,ge))}function Nt(R,Y,ve){ke?.height!==st.texture.height&&(ke=ht(st.texture.height)),qe=null,st.build(R,{region:Y,into:ke._hardwareTexture.underlyingResource}),st.needed().then(ge=>{if(ve!==at||mt)return;if(ge<=1)return dt=!0,ct=R,tn="";const ze=Math.ceil(st.rows*ge*1.1/64)*64;if(ze<=fe)return Nt(R,Y,ve,Oe(ze,st.depth));if(st.depth>0)return Nt(R,Y,ve,Oe(st.rows,st.depth-1));Ze(R,Y,ve)},()=>{})}function ht(R){return ke?.dispose(),U(R)}function U(R){return _.createRawTexture(null,Eo,R,y.TEXTUREFORMAT_RGBA_INTEGER,!1,!1,y.TEXTURE_NEAREST_SAMPLINGMODE,null,y.TEXTURETYPE_UNSIGNED_INTEGER)}let G=null;function K(R){qe=R;const Y=2**Math.ceil(Math.log2(R.length/4/Eo));ke?.height!==Y&&(ke=ht(Y)),G?.length!==4*Eo*ke.height&&(G=new Uint32Array(4*Eo*ke.height)),G.set(R),G.fill(0,R.length),_.updateRawTexture(ke,G,y.TEXTUREFORMAT_RGBA_INTEGER,!1,null,y.TEXTURETYPE_UNSIGNED_INTEGER)}let oe=null,Pe=null,pt=[];function Zt(R,Y){const ve=[R,Re.general].map(we).find(me);return ve?(bn=!0,V(ve,Y),bn=!1,!0):!1}let rt=null,Se=!1,Xe=null,et=!1,gt=null,bn=!1,xn="",mn=[],On=!1,In=!0,oo=!1,Et=0,Mt=null,qt="",yt=0,En=!1,cn=[0,0],qn=0,tn="",_n=0,Wt=null;const Fo=()=>o().occluded!==!1&&_.getCaps().textureFloatRender,No=()=>re()&&_.getCaps().textureFloatRender?t.meshes.filter(R=>R.receiveShadows&&!R.metadata?.sdfSurface&&R.isEnabled()&&R.isVisible):[];let Go=null;function aa(R,{prune:Y=!0}={}){if(mt)return;ue=ox(ui(R),ue),Uo=performance.now();const{width:ve,height:ge,data:ze}=Ym(ue);!Ee||Ee.height!==ge?(Ee?.dispose(),Ee=_.createRawTexture(ze,ve,ge,y.TEXTUREFORMAT_RGBA,!1,!1,y.TEXTURE_NEAREST_SAMPLINGMODE,null,y.TEXTURETYPE_FLOAT)):_.updateRawTexture(Ee,ze,y.TEXTUREFORMAT_RGBA,!1,null,y.TEXTURETYPE_FLOAT),ha(ue),he=ue.structure,[...ue.ops].every(Me=>We.has(Me))||(We=new Set([...We,...ue.ops]),L(Re),L(de),Re=Ae(),de=null),Tt(ue,Y),In=!0,tn="",uo++}r??=()=>({width:_.getRenderWidth(!0),height:_.getRenderHeight(!0)});const sa=r;r=()=>{const R=sa(),Y=dt?1:Math.sqrt(nf/ue.length);return Y>=1?R:{width:Math.max(1,Math.floor(R.width*Y)),height:Math.max(1,Math.floor(R.height*Y))}};function ra(){const{width:R,height:Y}=r();if(oe&&oe.width>=R&&oe.height>=Y)return;const ve=Math.max(R,l?_.getRenderWidth(!0):0,oe?.width??0),ge=Math.max(Y,l?_.getRenderHeight(!0):0,oe?.height??0);for(const Me of[oe,Pe,rt,Xe,gt,...pt,...mn])Me?.dispose();Xe=gt=null;const ze=()=>_.createRenderTargetTexture({width:ve,height:ge},Qn());ao=()=>{const Me=Qn(),Ye=(ee?[0,1]:[0,1,2,3]).map(()=>Me.type);return _.createMultipleRenderTarget({width:ve,height:ge},{types:Ye,formats:Ye.map(()=>Me.format),samplingModes:Ye.map(()=>Me.samplingMode),generateMipMaps:!1,generateDepthBuffer:!1,textureCount:Ye.length},!0)},oe=ao(),Pe=l?ze():_.createRenderTargetTexture({width:1,height:1},Qn()),l&&(rt=ao(),pt=[ze(),ze()],mn=[ze(),ze()]),In=!0,tn=""}let ao=null;const Qn=()=>({..._.isWebGPU?{type:y.TEXTURETYPE_FLOAT,format:y.TEXTUREFORMAT_RGBA}:{type:y.TEXTURETYPE_UNSIGNED_INTEGER,format:y.TEXTUREFORMAT_RGBA_INTEGER},samplingMode:y.TEXTURE_NEAREST_SAMPLINGMODE,generateDepthBuffer:!1,generateMipMaps:!1}),Dn=()=>{const R=o();return[n.getViewMatrix().asArray().join(),n.getProjectionMatrix().asArray().join(),R.epsilon,R.adaptive_epsilon,R.max_steps,R.max_dist,R.relax,R.debug,R.slice,R.shading,JSON.stringify(R.world),a.asArray().join(),Gt()?.name,re()?Ue().map(Be).join(";"):""].join("|")},ia=()=>`${Dn()}|${o().ao_samples}|${o().ao_every??1}|${jo()}|${re()}`;let Pn=null,Vo=null,yo=[0,0,0,1],so=!1,ro=null,io=null,Nn=null,bo=0,Uo=0,lo=null,Zn=null;const co=c_(_.isWebGPU),xo=()=>_.isWebGPU?lo:Pn?.texture,_o=()=>Vo??=_.isWebGPU?_.createRawTexture3D(new Uint16Array(1),1,1,1,y.TEXTUREFORMAT_R,!1,!1,y.TEXTURE_BILINEAR_SAMPLINGMODE,null,y.TEXTURETYPE_HALF_FLOAT):_.createRenderTargetTexture({width:1,height:1},Qn()).texture,Lo=()=>!!(h()&&ue?.bound&&!(It(Re)&&be())&&(o().debug??"none")==="none"),jo=()=>Lo()&&ro===ue,Ra=()=>_.isWebGPU?{type:y.TEXTURETYPE_HALF_FLOAT,format:y.TEXTUREFORMAT_R,samplingMode:y.TEXTURE_NEAREST_SAMPLINGMODE,generateDepthBuffer:!1,generateMipMaps:!1}:Qn(),la=()=>Re.bake??=ie(Re.sdf,void 0,!0);function ca(){if(Zn&&(Aa(),ro=Zn,Zn=null),!(!Lo()||ro===ue||Zn===ue||!me(la()))&&!(performance.now()-Uo<i_)){if(io!==ue){const[R,Y,ve,ge]=ue.bound;yo=[R-ge,Y-ge,ve-ge,2*ge/(Vt-1)],io=ue,bo=0}Pn??=_.createRenderTargetTexture(co,Ra()),so=!0,V(la(),Pn,new P(0,bo/of,1,1/of),co),so=!1,!(++bo<of)&&(io=null,_.isWebGPU?Zn=ue:ro=ue)}}function Aa(){lo??=_.createRawTexture3D(null,Vt,Vt,Vt,y.TEXTUREFORMAT_R,!1,!1,y.TEXTURE_BILINEAR_SAMPLINGMODE,null,y.TEXTURETYPE_HALF_FLOAT);const R=_._device,Y=R.createCommandEncoder(),ve=Pn.texture._hardwareTexture.underlyingResource,ge=lo._hardwareTexture.underlyingResource;for(let ze=0;ze<Vt;ze++)Y.copyTextureToTexture({texture:ve,origin:{x:ze%Sa*Vt,y:Math.floor(ze/Sa)*Vt}},{texture:ge,origin:{x:0,y:0,z:ze}},[Vt,Vt,1]);R.queue.submit([Y.finish()])}let da="",uo=0;function Oa(R){const Y=o(),ve=n.getWorldMatrix();R.setMatrix("camInverse",N.inverse);const{lens:ge}=N,ze=[((n.orthoRight??0)-(n.orthoLeft??0))/2,((n.orthoTop??0)-(n.orthoBottom??0))/2],Me=n.mode===T.ORTHOGRAPHIC_CAMERA?n.globalPosition.subtract(A.TransformNormal(A.Right(),ve).normalize().scale(ge[12]*ze[0])).subtract(A.TransformNormal(A.Up(),ve).normalize().scale(ge[13]*ze[1])):n.globalPosition;R.setVector3("camPosition",Me),R.setVector3("camForward",A.TransformNormal(A.Forward(),ve).normalize()),R.setVector3("camRight",A.TransformNormal(A.Right(),ve).normalize()),R.setVector3("camUp",A.TransformNormal(A.Up(),ve).normalize()),R.setFloat("ortho",n.mode===T.ORTHOGRAPHIC_CAMERA?1:0),R.setFloat2("orthoHalf",((n.orthoRight??0)-(n.orthoLeft??0))/2,((n.orthoTop??0)-(n.orthoBottom??0))/2),R.setFloat("near",n.minZ),R.setFloat("far",Y.max_dist),R.setFloat("eps",Y.epsilon);const Ye=n.mode===T.ORTHOGRAPHIC_CAMERA?(n.orthoTop??0)-(n.orthoBottom??0):2*Math.tan(n.fov/2);R.setFloat("pixel",Y.adaptive_epsilon?Ye/I().height:0),R.setFloat("steps",Y.max_steps),R.setFloat("relax",Y.relax??1),R.setFloat("aoSamples",Y.ao_samples??16);const it=Y.ao_every??1;R.setFloat("aoEvery",it),R.setFloat("aoPhase",(it-1)/2),R.setVector3("light",a),R.setFloat4("slice",...Y.slice??d_),R.setFloat2("jitter",...cn),ua(R,kv),R.setFloat("shadows",Y.shading==="rendered"&&!re()?Z3:0),R.setFloat("pbr",re()?1:0);const St=new Float32Array(16),dn=[0,0,0,0];re()&&Ue().forEach((Sn,Vn)=>{const kn=Sn.getTypeID()!==zv,ko=kn?Sn.getAbsolutePosition():(Sn.transformedDirection??Sn.direction).scale(-1);St.set([ko.x,ko.y,ko.z,kn?2:1],4*Vn),dn[Vn]=Sn.radius}),R.setMatrix("rays",m.FromArray(St)),R.setFloat4("raySizes",...dn),R.setFloat("raySteps",Yf),R.setFloat("meshShadow",et?1:0),bn&&(R._bindTexture("sdfHit",oe.textures[0]),R._bindTexture("sdfHitSurface",oe.textures[1])),(bn||!ee)&&(Go??=_.createRawTexture(new Float32Array(4),1,1,y.TEXTUREFORMAT_RGBA,!1,!1,y.TEXTURE_NEAREST_SAMPLINGMODE,null,y.TEXTURETYPE_FLOAT),R._bindTexture("meshDepth",et?Wt.getDepthMap().getInternalTexture():Go)),R.setFloat("thick",re()?(ue?.slots??[]).reduce((Sn,Vn,kn)=>Vn.subSurface?.isTranslucencyEnabled||Vn.subSurface?.isRefractionEnabled?Sn+2**kn:Sn,0):0),R.setFloat("rim",Y.rim??Q3),R.setFloat("refine",En||X?1:0),R.setFloat("warm",u()?1:0),R.setFloat2("region",I().width,I().height),R.setFloat2("baseRegion",r().width,r().height),R._bindTexture("sdfBase",(En||X?oe:Pe).texture);const Cn=ue.bound;R.setFloat4("bound",...Cn?[Cn[0],Cn[1],Cn[2],Cn[3]+Y.epsilon]:[0,0,0,3e38]),R._bindTexture("sdfProgram",Ee),R.setFloat("volume",so?-1:jo()?1:0),R.setFloat4("volumeBox",...yo),R._bindTexture("sdfVolume",!so&&xo()||_o()),R._bindTexture("sdfCells",dt?ke:Ce)}function ua(R,Y){const ve=o();R.setFloat("shading",X3[ve.shading]??0);const ge=ve.world??K3;for(const ze of Y)Kf.has(ze)?R.setVector3(ze,new A(...ge[ze])):R.setFloat(ze,ge[ze])}function Gt(){const R=o().debug??"none";R!=="none"&&de?.debug!==R&&(L(de),de=Ae(R));const Y=R==="none"?Re:de;He(Y),me(Y.own)&&me(Y.general)&&Y.checking!==he&&Ea(Y);const ve=It(Y)&&be()?Y.own:me(Y.general)?Y.general:null;return ve&&{w:ve,name:`${R} ${ve===Y.own?"own":"general"}`}}const It=R=>me(R.own)&&R.trusted===he;let Lt="none yet";async function Dt(R){const Y=_.createRenderTargetTexture(Yo,Qn()),ve=cn;cn=[0,0],V(R,Y,!1,Yo),cn=ve;const ge=await Gn(Y.texture,0,0,Yo.width,Yo.height);return Y.dispose(),ge}async function Wo(){if(!me(Re.general))return[["interpreter","not ready"]];const R=await Dt(Re.general),Y=[];for(const ve of nl){const ge=pe(ve),ze=performance.now();for(;!me(ge)&&!ge.effect?.getCompilationError?.()&&performance.now()-ze<up;)await new Promise(Ye=>setTimeout(Ye,50));const Me=ge.effect?.getCompilationError?.();Y.push([ve.label,me(ge)?`${pp(R,await Dt(ge))} of ${Yo.width*Yo.height} pixels differ`:Me?`failed to compile: ${Me.slice(0,120)}`:"not made in time"]),Qe(ge)}return Y}async function Ea(R){R.checking=he;const Y=he,[ve,ge]=await Promise.all([Dt(R.general),Dt(R.own)]);if(R.ownOf!==Y||!ve||!be())return;const ze=pp(ve,ge),Me=ze>u_*Yo.width*Yo.height,Ye=Me&&le<nl.length-1;Lt=`${nl[le].label}: ${ze} of ${Yo.width*Yo.height} pixels differ${Me?Ye?`, trying ${nl[le+1].label}`:": the interpreter draws":""}`,Ye&&(le++,R.tried=R.checking=null),!Me&&(R.trusted=Y,tn="")}function fa(R=!1){if(!ue)return;os(o().selection??{}),Ho(wn.debug,Fo()),ra();const Y=Dn();Y!==da&&uo++,da=Y;const ve=ia(),{width:ge,height:ze}=r(),Me=`${ve}|${ge}|${ze}`;if(Me===tn&&!R)return Nn&&ca(),++qa>=l_&&es();qa=0;const Ye=Gt();if(!Ye)return;Nn=Ye,ca(),Ho(o().debug??"none",Fo());const it={width:_.getRenderWidth(!0),height:_.getRenderHeight(!0)},St=ge<it.width||ze<it.height,dn=l&&St&&d()&&(o().debug??"none")==="none"&&Jn.effect.isReady(),Cn=ve.slice(ve.indexOf("|",ve.indexOf("|")+1));(Cn!==qt||!On)&&(In=!0),qt=Cn,oo=dn&&!In,Et=oo?Et+1:0,cn=oo?[(2*ec(1+Et%16,2)-1)/ge,(2*ec(1+Et%16,3)-1)/ze]:[0,0],V(Ye.w,oe),ee&&re()&&(o().debug??"none")==="none"&&Zt(Ye.w,gt??=ao());const Sn=cn;cn=[0,0],l&&Ia(1),On=dn,dn&&ts(Sn),Se=l&&c()&&St&&(o().debug??"none")==="none",Se&&(X=!0,V(Ye.w,rt,!0,it),X=!1),yt=0,tn=Me,qn++}let qa=0;function es(){const R=o();if(!l||!dt||yt>=(R.samples??0)||(R.debug??"none")!=="none")return;const Y=Gt();if(!Y)return;yt++;const{width:ve,height:ge}=r();cn=[(2*ec(yt,2)-1)/ve,(2*ec(yt,3)-1)/ge],En=!0,V(Y.w,Pe),En=!1,Ia(1/(yt+1))}const wo=Q({name:"sdfAccumulate",fragmentShader:C.accumulate,uniformNames:["weight","region"],samplerNames:["sdfBase","sdfSample","sdfPrevious"]});let Pa=1;wo.onApplyObservable.add(()=>{const R=wo.effect;R.setFloat("weight",Pa),R.setFloat2("region",r().width,r().height),R._bindTexture("sdfBase",oe.texture),R._bindTexture("sdfSample",Pe.texture),R._bindTexture("sdfPrevious",pt[0].texture)});const Jn=Q({name:"sdfResolve",fragmentShader:C.resolve,uniformNames:[...o_],samplerNames:["sdfMarch","sdfHistory"]});let $a=null;Jn.onApplyObservable.add(()=>{const R=Jn.effect,Y=n.getTransformationMatrix();R.setFloat2("region",r().width,r().height),R.setFloat2("view",_.getRenderWidth(!0),_.getRenderHeight(!0)),R.setFloat2("jitter",...$a),R.setMatrix("eyeInverse",Y.clone().invert()),R.setVector3("eye",n.globalPosition),R.setVector3("eyeForward",A.TransformNormal(A.Forward(),n.getWorldMatrix()).normalize()),R.setMatrix("previous",Mt??Y),R.setFloat("fresh",In||!Mt?1:0),R._bindTexture("sdfMarch",oe.texture),R._bindTexture("sdfHistory",mn[0].texture)});function ts(R){$a=R,V(Jn,mn[1],!0,{width:_.getRenderWidth(!0),height:_.getRenderHeight(!0)}),mn.reverse(),Mt=n.getTransformationMatrix().clone(),In=!1}function Ia(R){wo.effect.isReady()&&(Pa=R,V(wo,pt[1]),pt.reverse())}j.sdfComposeFragmentShader=C.compose;const Da=({debug:R,over:Y})=>[Y?"#define SDF_OVER":"",R==="none"?"":"#define SDF_DEBUG"].join(`
`),So=new x("sdfCompose","sdfCompose",{uniforms:[...a_],samplers:["sceneDepth","sdfMarch","sdfAccum","sdfEdges","sdfSelection","sdfHidden","sdfFrames"],size:1,camera:n,engine:_,shaderLanguage:M,defines:Da({debug:"none",over:!0})});let wn={debug:"none",over:!0};function Ho(R,Y){const ve=No().length>0;(Y||ve)&&!Wt&&(Wt=t.enableDepthRenderer(n,!1,!0,void 0,!0),Wt.getDepthMap().renderListPredicate=ge=>!ge.metadata?.sdfSurface),Wt&&(Wt.enabled=ho&&(Y||ve)),!(R===wn.debug&&Y===!wn.over)&&(wn={debug:R,over:!Y},So.updateEffect(Da(wn)))}const Ba=()=>o().max_steps*(wn.debug==="nodes"?ue.nodes:1);So.onApplyObservable.add(R=>{wn.debug!=="none"&&R.setFloat("debugScale",Ba()),R.setFloat("selected",o().selected??0),R.setFloat2("region",r().width,r().height),R.setFloat2("view",_.getRenderWidth(!0),_.getRenderHeight(!0)),R.setFloat2("accumRegion",...On?[_.getRenderWidth(!0),_.getRenderHeight(!0)]:[r().width,r().height]),R.setFloat("blank",re()?1:0),R.setFloat("selectionShown",o().rendered_selection===!1?0:1),R.setFloat("edges",Se&&dt?1:0);const Y=n.getWorldMatrix();R.setMatrix("eyeInverse",n.getTransformationMatrix().clone().invert()),R.setVector3("eye",n.globalPosition),R.setVector3("eyeForward",A.TransformNormal(A.Forward(),Y).normalize()),R.setFloat("gridAxis",as(Y)),R.setFloat("gridBehind",Fa(Y)?1:0),R.setFloat("grid",o().grid===!1?0:1),R.setVector3("background",new A(...Y3));const ve=o().wireframe??{};R.setFloat4("wire",ve.contour??.25,Math.cos((ve.crease??30)*Math.PI/180),ve.xray===!1?0:1,ve.outlines===!1?0:1),ua(R,Sv),R.setFloat("hovered",_n),R.setFloat("outline",(o().outline??4)*r().width/_.getRenderingCanvas().clientWidth),wn.over||R.setTexture("sceneDepth",Wt.getDepthMap()),R._bindTexture("sdfMarch",oe?.texture),R._bindTexture("sdfAccum",(On?mn[0]:pt[0])?.texture),R._bindTexture("sdfEdges",rt?.texture),R._bindTexture("sdfSelection",Mn),R._bindTexture("sdfFrames",fo);const ge=o().hidden?.();R.setFloat("hiddenOn",ge?1:0),R._bindTexture("sdfHidden",ge??oe?.texture)});let fo=null;const ns=[1,0,0,0,0,1,0,0,0,0,1,0];function ha({shapes:R,texels:Y}){const ve=Math.max(1,Math.ceil((Math.max(0,...R.map(ze=>ze.id))+1)/zn)),ge=new Float32Array(12*zn*ve);for(const{id:ze,affine:Me}of R)ge.set(Me>=0?Y.subarray(Me,Me+12):ns,12*ze);fo?.height===ve?_.updateRawTexture(fo,ge,y.TEXTUREFORMAT_RGBA,!1,null,y.TEXTURETYPE_FLOAT):(fo?.dispose(),fo=_.createRawTexture(ge,3*zn,ve,y.TEXTUREFORMAT_RGBA,!1,!1,y.TEXTURE_NEAREST_SAMPLINGMODE,null,y.TEXTURETYPE_FLOAT))}let Mn=null,Xo="";function os({ids:R=[],active:Y=[]}){const ve=`${R}|${Y}`;if(Mn&&ve===Xo)return Mn;Xo=ve;const ge=Math.max(1,Math.ceil((Math.max(0,...R,...Y)+1)/zn)),ze=new Float32Array(4*zn*ge);for(const Me of R)ze[4*Me]=1;for(const Me of Y)ze[4*Me]=2;return Mn?.height===ge?_.updateRawTexture(Mn,ze,y.TEXTUREFORMAT_RGBA,!1,null,y.TEXTURETYPE_FLOAT):(Mn?.dispose(),Mn=_.createRawTexture(ze,zn,ge,y.TEXTUREFORMAT_RGBA,!1,!1,y.TEXTURE_NEAREST_SAMPLINGMODE,null,y.TEXTURETYPE_FLOAT)),Mn}function as(R){if(!Fa(R))return 1;const Y=A.TransformNormal(A.Forward(),R).normalize().asArray().map(Math.abs);return Y.indexOf(Math.max(...Y))}function Fa(R){return n.mode===T.ORTHOGRAPHIC_CAMERA&&Math.max(...A.TransformNormal(A.Forward(),R).normalize().asArray().map(Math.abs))>.999}let ho=!0;const ss=t.onBeforeRenderObservable.add(()=>ho&&fa()),rs=t.onAfterRenderTargetsRenderObservable.add(()=>{const R=No();if(!ho||!R.length||!Wt?.enabled||!Nn||!oe||!tn)return;const Y=`${qn}|${R.map(ge=>ge.getWorldMatrix().asArray().join()).join(";")}`;if(Y===xn)return;Xe??=ao(),et=!0;const ve=ee?Zt(Nn.w,Xe):(V(Nn.w,Xe),!0);et=!1,ve&&(xn=Y),t._bindFrameBuffer(n,!1)}),po=[];async function pa(R,Y,ve,ge,ze){const Me=_._device,Ye=Math.ceil(16*ge/256)*256,it=Ye*ze,St=po.findIndex(kn=>kn.size>=it),dn=St>=0?po.splice(St,1)[0]:Me.createBuffer({size:it,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});_.flushFramebuffer();const Cn=Me.createCommandEncoder();Cn.copyTextureToBuffer({texture:R._hardwareTexture.underlyingResource,origin:{x:Y,y:ve}},{buffer:dn,bytesPerRow:Ye},[ge,ze,1]),Me.queue.submit([Cn.finish()]);try{await dn.mapAsync(GPUMapMode.READ,0,it)}catch{return dn.destroy(),null}const Sn=new Float32Array(dn.getMappedRange(0,it)),Vn=new Float32Array(4*ge*ze);for(let kn=0;kn<ze;kn++)Vn.set(Sn.subarray(kn*Ye/4,kn*Ye/4+4*ge),4*ge*kn);return dn.unmap(),po.push(dn),Vn}async function Gn(R,Y,ve,ge,ze){if(_.isWebGPU)return pa(R,Y,ve,ge,ze);const Me=_._gl,Ye=Me.createFramebuffer();Me.bindFramebuffer(Me.FRAMEBUFFER,Ye),Me.framebufferTexture2D(Me.FRAMEBUFFER,Me.COLOR_ATTACHMENT0,Me.TEXTURE_2D,R._hardwareTexture.underlyingResource,0);const it=new Uint32Array(4*ge*ze),St=_._readPixelsAsync(Y,ve,ge,ze,Me.RGBA_INTEGER,Me.UNSIGNED_INT,it)?.then(()=>new Float32Array(it.buffer));return Me.bindFramebuffer(Me.FRAMEBUFFER,_._currentFramebuffer),Me.deleteFramebuffer(Ye),St}let mo=!1;async function Na(){if(o().transforming&&(_n=0),!(mo||!oe||o().transforming)){mo=!0;try{_n=await ma(t.pointerX,t.pointerY)??_n}finally{mo=!1}}}const ma=async(R,Y)=>(await Ga(R,Y))?.id;async function Ga(R,Y){if(!oe)return;const{width:ve,height:ge}=r(),ze=_.getRenderingCanvas(),Me=Math.min(ve-1,Math.max(0,Math.floor(R*ve/ze.clientWidth))),Ye=Math.min(ge-1,Math.max(0,Math.floor(ge-1-Y*ge/ze.clientHeight))),it=await Gn(oe.texture,Me,Ye,1,1);return it&&{id:it[2],depth:it[3]}}const is=t.onPointerObservable.add(()=>Na());return{setTree:aa,march:fa,pickAt:ma,hitAt:Ga,setEnabled(R){R!==ho&&(ho=R,Wt&&(Wt.enabled=R&&!wn.over),R?n.attachPostProcess(So):n.detachPostProcess(So))},hovered:()=>_n,async idPicture(){if(!oe)return null;const{width:R,height:Y}=r(),ve=await Gn(oe.texture,0,0,R,Y);if(!ve)return null;const ge=new Uint32Array(R*Y);for(let ze=0;ze<Y;ze++)for(let Me=0;Me<R;Me++)ge[(Y-1-ze)*R+Me]=ve[4*(ze*R+Me)+2];return{width:R,height:Y,ids:ge}},testVariants:Wo,marched:()=>oe?.texture??null,size:()=>r(),occluding:()=>!wn.over,drawing:()=>dt?It(Re)&&be()?"own":me(Re.general)?"general":"none":"preparing",debugView:()=>({view:wn.debug,scale:wn.debug==="none"?0:Ba()}),compiled:()=>me(Re.general)&&[Re.own,Re.bake].every(R=>!R||me(R)||!!R.effect?.getCompilationError?.()),stats:()=>({marches:qn,texels:ue?.length??0,cells:qe?qe[7]-2:0,pool:qe?qe.length/4-qe[7]:0,shader:It(Re)&&be()?"own":me(Re.general)?"interpreter":"compiling",check:Lt,error:[Re.own,Re.general].map(R=>R?.effect?.getCompilationError?.()).find(Boolean)??null,size:r(),edged:Se,resolved:On,gpu:{march:oe?.gpuTimeInFrame?.counter.current,light:ee&&re()?gt?.gpuTimeInFrame?.counter.current:void 0,depth:Wt?.getDepthMap().renderTarget?.gpuTimeInFrame?.counter.current}}),program:()=>ue,gpuTime(){const R=[oe?.gpuTimeInFrame,Se&&rt?.gpuTimeInFrame,ee&&re()&&gt?.gpuTimeInFrame,_.gpuTimeInFrameForMainPass].filter(Boolean).map(Y=>Y.counter.current);return R.length>1&&R.every(Number.isFinite)?R.reduce((Y,ve)=>Y+ve,0)/1e6:null},marches:()=>qn,changes:()=>uo,surface:()=>{const{width:R,height:Y}=r(),[ve,ge]=[_.getRenderWidth(!0),_.getRenderHeight(!0)];return{on:re()&&!!oe?.textures&&(!ee||!!gt),wanted:ho&&J()&&!!oe?.textures,march:oe?.textures??[],shares:(ee?gt?.textures:oe?.textures?.slice(2))??null,edges:Se&&rt?.textures?rt.textures:null,scale:[R/ve,Y/ge],view:[ve,ge],slots:ue?.slots??[],lights:Ue(),meshes:re()&&xn&&Xe?.textures?Xe.textures[ee?0:2]:null}},volume:()=>({texture:Pn,box:yo,on:jo(),read:(R,Y,ve,ge)=>Pn&&Gn(Pn.texture,R,Y,ve,ge)}),refined:()=>yt,pixels:async()=>{const{width:R,height:Y}=r();return{width:R,height:Y,data:await Gn(oe.texture,0,0,R,Y)}},dispose(){t.onBeforeRenderObservable.remove(ss),t.onAfterRenderTargetsRenderObservable.remove(rs),t.onPointerObservable.remove(is),So.dispose(n),Wt&&(Wt.enabled=!1),L(Re),L(de),mt=!0,De?.terminate(),st?.destroy(),ke?.dispose(),Ce?.dispose(),Mn?.dispose(),fo?.dispose();for(const R of[oe,Pe,rt,...pt,...mn,Pn,Vo,lo])R?.dispose();ne(Jn);for(const R of po.splice(0))R.destroy();ne(wo),Ee?.dispose(),b.dispose()}}}const m_={Matrix:en,EffectRenderer:c0,EffectWrapper:d0,PostProcess:Cg,ShaderStore:Pf,ShaderLanguage:bl,Constants:jn,Camera:Ro,Vector3:ce,Viewport:Mg},Hc=e=>p_({B:m_,...e}),{sqrt:v_,sin:tt}=Math;function g_(e,t,n){if(e*e+t*t+n*n>1)return v_(e*e+t*t+n*n)-.8;const o=e,a=t,s=n,r=1,i=-3.02*o+3.08*a+-.29*s+-.71*r,l=1.95*o+.85*a+1.16*s+4.5*r,c=-3.42*o+-2.25*a+-3.74*s+-3.24*r,d=-.6*o+-.24*a+2.89*s+-3.5*r,u=tt(i),h=tt(l),f=tt(c),p=tt(d),m=u,v=h,g=f,x=p,w=-.4*o+-.36*a+2.9*s+7.02*r,z=-3.61*o+3.64*a+-.54*s+-5.41*r,y=3.23*o+-3.91*a+-2.75*s+-1.12*r,T=-.14*o+2.66*a+2.71*s+-7.41*r,A=tt(w),P=tt(z),_=tt(y),C=tt(T),M=A,b=P,O=_,k=C,$=-1.77*o+-3.49*a+3.15*s+-2.07*r,I=-1.28*o+-2.81*a+2.14*s+4.49*r,X=-4.29*o+-.64*a+-3.85*s+5.33*r,N=-3.2*o+2.79*a+1.83*s+-2.17*r,q=tt($),V=tt(I),j=tt(X),W=tt(N),Q=q,ne=V,ie=j,ee=W,we=-.49*o+-2.87*a+-2.65*s+-3.24*r,me=.68*o+.78*a+.33*s+-5.9*r,J=3.05*o+3.78*a+.07*s+1.14*r,re=.42*o+-3.41*a+-.64*s+-4.71*r,Be=tt(we),Ue=tt(me),Qe=tt(J),We=tt(re),Ae=Be,L=Ue,le=Qe,pe=We,be=-.34*m+.1*v+.64*g+-.16*x,He=.06*m+-.19*v+-.02*g+.21*x,Re=-.59*m+-.12*v+-.26*g+.91*x,de=-.76*m+.44*v+.15*g+.15*x,he=.01*M+.06*b+-.18*O+.33*k,ue=.54*M+-.14*b+.08*O+-.49*k,Ee=-.77*M+.43*b+.39*O+-.1*k,ke=.11*M+.51*b+.2*O+.19*k,Ce=be+he,qe=He+ue,at=Re+Ee,mt=de+ke,dt=.27*Q+.18*ne+-.14*ie+-.13*ee,st=.22*Q+-.17*ne+.02*ie+-.06*ee,fe=.43*Q+.23*ne+-.1*ie+-.04*ee,Oe=.53*Q+-.64*ne+.16*ie+-.36*ee,De=Ce+dt,Ze=qe+st,ct=at+fe,Tt=mt+Oe,Nt=-.13*Ae+1.13*L+-.32*le+.14*pe,ht=.29*Ae+.02*L+.04*le+-.03*pe,U=-.29*Ae+-.83*L+-.31*le+-.2*pe,G=.08*Ae+.32*L+-.16*le+.39*pe,K=De+Nt,oe=Ze+ht,Pe=ct+U,pt=Tt+G,Zt=K+.73,rt=oe+-4.28,Se=Pe+-1.56,Xe=pt+-1.8,et=tt(Zt),gt=tt(rt),bn=tt(Se),xn=tt(Xe),mn=et+m,On=gt+v,In=bn+g,oo=xn+x,Et=mn,Mt=On,qt=In,yt=oo,En=-1.11*m+.16*v+-.01*g+-.29*x,cn=.55*m+.15*v+.01*g+.38*x,qn=-.12*m+-.3*v+.31*g+-.04*x,tn=-1*m+.31*v+-.42*g+.71*x,_n=.96*M+-.14*b+.02*O+-.06*k,Wt=-.02*M+.6*b+-.15*O+-.25*k,Fo=.86*M+.44*b+-.49*O+-.03*k,No=.52*M+.43*b+-.05*O+-.22*k,Go=En+_n,aa=cn+Wt,sa=qn+Fo,ra=tn+No,ao=.52*Q+-.56*ne+-.04*ie+-.02*ee,Qn=.44*Q+-.1*ne+.55*ie+.28*ee,Dn=-.05*Q+-.61*ne+.32*ie+.26*ee,ia=-.11*Q+-.4*ne+-.07*ie+-.49*ee,Pn=Go+ao,Vo=aa+Qn,yo=sa+Dn,so=ra+ia,ro=.02*Ae+-.59*L+-.06*le+-.12*pe,io=-.32*Ae+0*L+.13*le+-.14*pe,Nn=.06*Ae+-.24*L+-.21*le+.58*pe,bo=-.17*Ae+.6*L+-.27*le+-.55*pe,Uo=Pn+ro,lo=Vo+io,Zn=yo+Nn,co=so+bo,xo=Uo+-2.24,_o=lo+-3.48,Lo=Zn+-.8,jo=co+1.41,Ra=tt(xo),la=tt(_o),ca=tt(Lo),Aa=tt(jo),da=Ra+M,uo=la+b,Oa=ca+O,ua=Aa+k,Gt=da,It=uo,Lt=Oa,Dt=ua,Wo=.44*m+.05*v+.35*g+.4*x,Ea=-.06*m+-.6*v+.12*g+-.26*x,fa=-.79*m+.3*v+.02*g+.63*x,qa=-.46*m+.36*v+.12*g+-.21*x,es=-.48*M+.11*b+-.25*O+.32*k,wo=.43*M+-.01*b+.25*O+-.02*k,Pa=-.73*M+.71*b+-.28*O+-.84*k,Jn=-.4*M+.05*b+-.2*O+.16*k,$a=Wo+es,ts=Ea+wo,Ia=fa+Pa,Da=qa+Jn,So=.39*Q+-.38*ne+.48*ie+-0*ee,wn=-.07*Q+-.27*ne+-.2*ie+-.21*ee,Ho=.9*Q+-1.86*ne+-.05*ie+.29*ee,Ba=.36*Q+-.39*ne+.1*ie+.63*ee,fo=$a+So,ns=ts+wn,ha=Ia+Ho,Mn=Da+Ba,Xo=.46*Ae+.72*L+.9*le+-.16*pe,os=-.32*Ae+-.47*L+.02*le+.22*pe,as=.06*Ae+.81*L+-.21*le+.32*pe,Fa=.09*Ae+.78*L+.08*le+-.13*pe,ho=fo+Xo,ss=ns+os,rs=ha+as,po=Mn+Fa,pa=ho+3.38,Gn=ss+1.2,mo=rs+.84,Na=po+1.41,ma=tt(pa),Ga=tt(Gn),is=tt(mo),R=tt(Na),Y=ma+Q,ve=Ga+ne,ge=is+ie,ze=R+ee,Me=Y,Ye=ve,it=ge,St=ze,dn=-.41*m+-.24*v+-.27*g+-.01*x,Cn=-.24*m+-.75*v+-.42*g+.51*x,Sn=-.71*m+-.09*v+.02*g+-.12*x,Vn=-.25*m+.02*v+.03*g+-1.24*x,kn=.64*M+-.34*b+.22*O+.02*k,ko=.31*M+.11*b+-.16*O+-.37*k,ls=-1.36*M+.14*b+-.29*O+.49*k,Va=.61*M+.79*b+-.7*O+.39*k,ar=dn+kn,sr=Cn+ko,rr=Sn+ls,cs=Vn+Va,ds=.79*Q+-1.13*ne+-.67*ie+-.07*ee,us=.47*Q+-.35*ne+-.26*ie+-.73*ee,ir=.54*Q+-1.03*ne+.1*ie+-.11*ee,fs=-.47*Q+-.22*ne+.21*ie+.72*ee,hs=ar+ds,ps=sr+us,ms=rr+ir,lr=cs+fs,cr=.43*Ae+1.38*L+.39*le+-.57*pe,dr=-.23*Ae+-.63*L+-.14*le+-.08*pe,ur=.13*Ae+1.57*L+.42*le+-.21*pe,fr=.09*Ae+-.2*L+.13*le+.21*pe,hr=hs+cr,pr=ps+dr,mr=ms+ur,vr=lr+fr,gr=hr+-.34,yr=pr+-3.28,fi=mr+.43,hi=vr+-.52,pi=tt(gr),mi=tt(yr),vi=tt(fi),gi=tt(hi),yi=pi+Ae,bi=mi+L,xi=vi+le,_i=gi+pe,nn=yi,on=bi,an=xi,Ct=_i,Ua=-.72*Et+.38*Mt+.26*qt+.29*yt,vs=.23*Et+.19*Mt+-.37*qt+-.72*yt,gs=-.89*Et+-.16*Mt+.09*qt+.3*yt,ys=.52*Et+-.88*Mt+.63*qt+-.95*yt,bs=-.22*Gt+-.32*It+-.2*Lt+-.41*Dt,La=-.51*Gt+0*It+-.03*Lt+.09*Dt,xs=-.42*Gt+-1.03*It+-.13*Lt+.36*Dt,_s=-.73*Gt+1.17*It+-.16*Lt+-.84*Dt,ws=Ua+bs,Ss=vs+La,Ko=gs+xs,va=ys+_s,ks=-.21*Me+.05*Ye+.13*it+.01*St,zs=.01*Me+.2*Ye+.12*it+-.34*St,wi=.33*Me+-.44*Ye+-.13*it+.41*St,Ts=.47*Me+-1.04*Ye+.31*it+-.34*St,br=ws+ks,xr=Ss+zs,Si=Ko+wi,ki=va+Ts,_r=-.13*nn+.48*on+-.34*an+-.44*Ct,zi=-.06*nn+.25*on+.14*an+.05*Ct,Ms=-.39*nn+.24*on+.42*an+.09*Ct,Cs=-.22*nn+-.97*on+-0*an+-.95*Ct,Rs=br+_r,As=xr+zi,Ti=Si+Ms,Mi=ki+Cs,Ci=Rs+.48,hd=As+.87,pd=Ti+-.87,md=Mi+-2.06,vd=tt(Ci),gd=tt(hd),Ri=tt(pd),Ai=tt(md),Oi=vd/1.4,Ei=gd/1.4,yd=Ri/1.4,bd=Ai/1.4,xd=Oi+Et,_d=Ei+Mt,qi=yd+qt,Pi=bd+yt,$i=xd,Ii=_d,wd=qi,Sd=Pi,kd=-.27*Et+.34*Mt+-1.15*qt+-.12*yt,zd=.29*Et+-.23*Mt+-.24*qt+-.73*yt,Td=-.21*Et+.85*Mt+-.05*qt+-.17*yt,Md=.15*Et+-.09*Mt+-.25*qt+-.37*yt,Cd=-1.11*Gt+-.79*It+.6*Lt+-.03*Dt,Rd=.35*Gt+-.03*It+-.37*Lt+-.21*Dt,Ad=-.93*Gt+-.46*It+-.14*Lt+.02*Dt,Od=-.06*Gt+-.37*It+.45*Lt+.59*Dt,Ed=kd+Cd,qd=zd+Rd,Pd=Td+Ad,$d=Md+Od,Id=-.92*Me+.58*Ye+-.8*it+.08*St,Dd=-.17*Me+.6*Ye+-.16*it+.16*St,Bd=-.58*Me+.83*Ye+.23*it+.76*St,Fd=-.18*Me+-1.04*Ye+-.11*it+.61*St,Nd=Ed+Id,Gd=qd+Dd,Al=Pd+Bd,Ol=$d+Fd,El=.29*nn+-.91*on+.21*an+1.1*Ct,Vd=.45*nn+.66*on+.16*an+-.38*Ct,Ud=.3*nn+-.35*on+-.54*an+.2*Ct,Ld=.39*nn+-.35*on+-.63*an+.15*Ct,jd=Nd+El,Wd=Gd+Vd,Hd=Al+Ud,Xd=Ol+Ld,Kd=jd+-1.72,Yd=Wd+-.14,Qd=Hd+1.92,Zd=Xd+2.08,Jd=tt(Kd),eu=tt(Yd),Os=tt(Qd),Di=tt(Zd),Bi=Jd/1.4,Fi=eu/1.4,tu=Os/1.4,nu=Di/1.4,ou=Bi+Gt,au=Fi+It,su=tu+Lt,ru=nu+Dt,iu=ou,lu=au,cu=su,du=ru,uu=1*Et+.88*Mt+-.68*qt+.46*yt,fu=.66*Et+.25*Mt+-.08*qt+1.15*yt,ql=1.3*Et+-.67*Mt+-.12*qt+.38*yt,Pl=-.51*Et+.03*Mt+-.14*qt+-.1*yt,$l=.51*Gt+.68*It+.2*Lt+-.09*Dt,hu=-.57*Gt+-.5*It+.44*Lt+-.37*Dt,Ni=.41*Gt+-.04*It+-.6*Lt+-1.3*Dt,Gi=-.09*Gt+-1.01*It+.46*Lt+.04*Dt,Z0=uu+$l,J0=fu+hu,eh=ql+Ni,th=Pl+Gi,nh=.14*Me+-.65*Ye+.71*it+-1.68*St,oh=.29*Me+.33*Ye+-.07*it+-.2*St,ah=-.45*Me+-.37*Ye+1*it+-0*St,sh=-.06*Me+-.95*Ye+-.6*it+-.7*St,rh=Z0+nh,pu=J0+oh,mu=eh+ah,vu=th+sh,gu=-.31*nn+.95*on+-.63*an+1.23*Ct,yu=.69*nn+.36*on+.52*an+.72*Ct,bu=.56*nn+.56*on+-.3*an+.95*Ct,xu=.13*nn+.59*on+.17*an+.75*Ct,Un=rh+gu,ja=pu+yu,Es=mu+bu,qs=vu+xu,Vi=Un+-.9,Ui=ja+-3.26,wr=Es+-.44,Li=qs+-3.11,ji=tt(Vi),Wi=tt(Ui),Hi=tt(wr),Sr=tt(Li),Xi=ji/1.4,Ki=Wi/1.4,Yi=Hi/1.4,Qi=Sr/1.4,Ps=Xi+Me,Il=Ki+Ye,Dl=Yi+it,_u=Qi+St,wu=Ps,Bl=Il,Su=Dl,ku=_u,zu=.51*Et+-.22*Mt+.7*qt+.78*yt,Tu=-.98*Et+-.17*Mt+-.15*qt+.67*yt,Mu=-.28*Et+-1.03*Mt+.12*qt+-.85*yt,Cu=.16*Et+.22*Mt+.43*qt+-.25*yt,Ru=.81*Gt+-1.03*It+-.06*Lt+.73*Dt,Au=.6*Gt+-.33*It+.01*Lt+.69*Dt,Ou=-.89*Gt+.6*It+-.02*Lt+1.02*Dt,Eu=.61*Gt+-.11*It+-.44*Lt+.62*Dt,qu=zu+Ru,Pu=Tu+Au,c1=Mu+Ou,d1=Cu+Eu,u1=-.1*Me+.4*Ye+.03*it+-.03*St,f1=.52*Me+-.75*Ye+.05*it+.22*St,h1=.8*Me+.47*Ye+.08*it+-1.63*St,p1=-.65*Me+1.56*Ye+.31*it+.07*St,m1=qu+u1,v1=Pu+f1,g1=c1+h1,y1=d1+p1,b1=-.18*nn+-.01*on+.24*an+.23*Ct,x1=-.07*nn+.56*on+.25*an+-.08*Ct,_1=-1.22*nn+.07*on+-.09*an+.2*Ct,w1=.48*nn+.15*on+-.54*an+.36*Ct,S1=m1+b1,k1=v1+x1,z1=g1+_1,T1=y1+w1,M1=S1+-1.11,C1=k1+-4.28,R1=z1+1.02,A1=T1+-.23,O1=tt(M1),E1=tt(C1),q1=tt(R1),P1=tt(A1),$1=O1/1.4,I1=E1/1.4,D1=q1/1.4,B1=P1/1.4,F1=$1+nn,N1=I1+on,G1=D1+an,V1=B1+Ct,U1=F1,L1=N1,j1=G1,W1=V1;return $i*.09+Ii*.12+wd*-.07+Sd*-.03+(iu*-.04+lu*.07+cu*-.08+du*.05)+(wu*-.01+Bl*.06+Su*-.02+ku*.07)+(U1*-.05+L1*.07+j1*.03+W1*.04)-.16}const y_=Object.freeze(Object.defineProperty({__proto__:null,sdBunny:g_},Symbol.toStringTag,{value:"Module"})),Tv=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:b_,min:Xc,max:oa}=Math;function x_(e,t){return Xc(e,t)}function __(e,t){return oa(e,-t)}function w_(e,t){return oa(e,t)}function S_(e,t,n){return Xc(Xc(e,t),(e-n+t)*.5)}function k_(e,t,n){return oa(oa(e,-t),(e+n-t)*.5)}function z_(e,t,n){return oa(oa(e,t),(e+n+t)*.5)}function cd(e,t){const n=oa(t-b_(e),0);return n*n*.25/oa(t,1e-30)}function T_(e,t,n){return Xc(e,t)-cd(e-t,n)}function M_(e,t,n){return oa(e,-t)+cd(e+t,n)}function C_(e,t,n){return oa(e,t)+cd(e-t,n)}function R_(e,t){return e+t}function A_(e,t,n){return e<t?1:0}function O_(e,t,n){return 1}function E_(e,t,n){return e>t?1:0}function q_(e,t,n){return Tv(.5+.5*(t-e)/n,0,1)}function P_(e,t,n){return 1}function $_(e,t,n){return Tv(.5-.5*(t-e)/n,0,1)}function I_(e,t,n){return e<t?1:0}function D_(e,t,n){return 1}function B_(e,t,n){return e>t?1:0}function F_(e,t,n){return 1}const N_=Object.freeze(Object.defineProperty({__proto__:null,blend:cd,opChamferIntersect:z_,opChamferIntersectShare:B_,opChamferSubtract:k_,opChamferSubtractShare:D_,opChamferUnion:S_,opChamferUnionShare:I_,opDisplace:R_,opDisplaceShare:F_,opIntersect:w_,opIntersectShare:E_,opSmoothIntersect:C_,opSmoothIntersectShare:$_,opSmoothSubtract:M_,opSmoothSubtractShare:P_,opSmoothUnion:T_,opSmoothUnionShare:q_,opSubtract:__,opSubtractShare:O_,opUnion:x_,opUnionShare:A_},Symbol.toStringTag,{value:"Module"})),Ao=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:za,sqrt:hn,sin:G0,cos:G_,acos:V_,floor:U_,min:Ja,max:rn}=Math,af=new Float64Array(2),sf=new Float64Array(2);function L_(e,t,n,o,a,s,r,i,l,c,d,u){const h=e>0,f=h?r:l,p=h?i:c,m=f,v=p,g=n>0?m:v,x=za(e),w=za(n),z=x-o,y=w-s,T=z+g,A=y+g,P=T,_=A,C=rn(P,0),M=rn(_,0),b=Ja(rn(P,_),0)+hn(C*C+M*M)-g,O=t>0?d:u,k=b+O,$=za(t)-(a-O),I=k,X=$,N=rn(I,0),q=rn(X,0);return Ja(rn(I,X),0)+hn(N*N+q*q)-O}function j_(e,t,n,o,a){const s=hn(e*e+n*n)-o,r=t+a,i=s,l=r,c=-o,d=2*a,u=c,h=d,f=u*Ao((i*u+l*h)/(u*u+h*h),0,1),p=h*Ao((i*u+l*h)/(u*u+h*h),0,1),m=i-f,v=l-p,g=m,x=v,w=hn(g*g+x*x);return rn(g,x)>0?w:-Ja(w,l)}function dd(e,t,n){const o=rn(n-za(e-t),0)/n;return(Ja(e,t)-o*o*o*n*(1/6))/rn(1,n)}function W_(e,t,n){return-dd(-e,-t,n)}function H_(e,t,n){return-dd(-e,t,n)}function X_(e,t,n){return Ao(.5+.5*(t-e)/n,0,1)}function K_(e,t,n){return Ao(.5-.5*(t-e)/n,0,1)}function Y_(e,t,n){return 1}function Mv(e,t,n){const o=n>0?V_(Ao(e/n,-1,1)):0;return t<0?2*3.14159-o:o}function V0(e,t,n){const o=hn(t*t+n*n),a=Mv(t,n,o),s=a-1.0472*U_(a/1.0472),r=s>.5*1.0472?1.0472-s:s,i=o*G_(r),l=o*G0(r);return e[0]=i,e[1]=l,e}function Q_(e,t,n,o){V0(af,t,n);const a=af[0],s=af[1];return e[0]=a,e[1]=s,e[2]=o,e}function Z_(e,t,n,o,a,s,r){const i=t,l=n,c=o-G0((n+a)*s)*r;return e[0]=i,e[1]=l,e[2]=c,e}function Cv(e,t,n,o,a,s,r){return hn(e*e+n*n)-o-G0(t*s+r)*a}function J_(e,t,n,o,a,s,r,i){return za(Cv(e,t,n,o,a,s,r))-i}function Jf(e,t,n,o,a,s){const r=e-n,i=t-o,l=za(r),c=za(i),d=l-a,u=c-s,h=d,f=u,p=rn(h,0),m=rn(f,0);return hn(p*p+m*m)+Ja(rn(h,f),0)}function ew(e,t,n,o,a,s,r,i,l,c,d,u,h){const f=e-o,p=t-a,m=n-s,v=f,g=p,x=m,w=za(r*v+i*g+l*x),y=hn(v*v+g*g+x*x-w*w),T=w,A=0,P=c-h/2,_=u,C=h/2;return Ja(Jf(y,T,0,0,d,c),Jf(y,T,A,P,_,C))}function tw(e,t,n,o,a,s,r,i,l,c,d,u){const h=e-o,f=t-a,p=n-s,m=h,v=f,g=p,x=m*r+v*i+g*l,w=x>u/2?x-u:-x,z=r*x,y=i*x,T=l*x,A=m-z,P=v-y,_=g-T,C=za(hn(A*A+P*P+_*_)-c)-d;return w>0?hn(w*w+rn(C,0)*rn(C,0)):rn(C,w)}function U0(e,t,n,o){const a=t-n;if(a<=0){const s=a,r=rn(e,0);return hn(s*s+r*r)}if(a>=o){const s=a-o,r=rn(e,0);return hn(s*s+r*r)}return rn(e,rn(-a,a-o))}function nw(e,t,n,o,a,s,r,i,l,c){const d=e,u=t;V0(sf,d,u);const h=sf[0],f=sf[1],p=h-r,m=f-i,v=dd(hn(d*d+u*u)-s,hn(p*p+m*m)-l,c);return U0(v,n,o,a)}function Rv(e,t,n,o,a,s,r,i){const l=a-n,c=s-o,d=l,u=c,h=e-n,f=t-o,p=h,m=f,v=r-a,g=i-s,x=v,w=g,z=e-a,y=t-s,T=z,A=y,P=n-r,_=o-i,C=P,M=_,b=e-r,O=t-i,k=b,$=O,I=u*p+-d*m,X=w*T+-x*A,N=M*k+-C*$;if(I>0||X>0||N>0){const q=d*Ao((d*p+u*m)/(d*d+u*u),0,1),V=u*Ao((d*p+u*m)/(d*d+u*u),0,1),j=hn((q-p)*(q-p)+(V-m)*(V-m)),W=x*Ao((x*T+w*A)/(x*x+w*w),0,1),Q=w*Ao((x*T+w*A)/(x*x+w*w),0,1),ne=hn((W-T)*(W-T)+(Q-A)*(Q-A)),ie=C*Ao((C*k+M*$)/(C*C+M*M),0,1),ee=M*Ao((C*k+M*$)/(C*C+M*M),0,1),we=hn((ie-k)*(ie-k)+(ee-$)*(ee-$));return Ja(Ja(j,ne),we)}return rn(rn(I/hn(d*d+u*u),X/hn(x*x+w*w)),N/hn(C*C+M*M))}function ow(e,t,n,o,a,s,r,i,l,c,d,u){return U0(Rv(e,t,o,a,s,r,i,l),n,c,d)-u}const aw=Object.freeze(Object.defineProperty({__proto__:null,box2:Jf,extrudeZ:U0,opScPolarFold:Q_,opScSmoothIntersect:W_,opScSmoothIntersectShare:K_,opScSmoothSubtract:H_,opScSmoothSubtractShare:Y_,opScSmoothUnion:dd,opScSmoothUnionShare:X_,opScWaveZ:Z_,polarAngle:Mv,polarFold:V0,sdLpBox:L_,sdLpCone:j_,sdScCylinders:ew,sdScHub:nw,sdScTriangleExtrusion:ow,sdScTubular:tw,sdScWave:Cv,sdScWaveShell:J_,triangle2:Rv},Symbol.toStringTag,{value:"Module"})),$t=(e,t,n)=>Math.min(Math.max(e,t),n),e0=(e,t)=>t<e?0:1,{abs:_t,sign:Xn,sqrt:Ge,sin:zc,cos:Tc,acos:sw,min:Bt,max:Fe,pow:mp}=Math;function rw(e,t,n,o){return Ge(e*e+t*t+n*n)-o}function iw(e,t,n,o,a,s){const r=e/o,i=t/a,l=n/s,c=Ge(r*r+i*i+l*l),d=o*o,u=a*a,h=s*s,f=e/d,p=t/u,m=n/h,v=Ge(f*f+p*p+m*m);return c*(c-1)/v}function Av(e,t,n,o,a,s){const r=_t(e),i=_t(t),l=_t(n),c=r-o,d=i-a,u=l-s,h=c,f=d,p=u,m=Fe(h,0),v=Fe(f,0),g=Fe(p,0);return Ge(m*m+v*v+g*g)+Bt(Fe(h,Fe(f,p)),0)}function lw(e,t,n,o,a,s,r){return Av(e,t,n,o,a,s)-r}function cw(e,t,n,o,a,s,r,i,l,c,d){const u=o,h=o,f=a,p=a,m=s+-i,v=s+i,g=r+-l,x=r+l,w=m-u,z=v-h,y=g-f,T=x-p,A=w/c,P=z/c,_=y/c,C=T/c,M=A,b=P,O=_,k=C,$=M*M,I=b*b,X=O*O,N=k*k,q=$,V=I,j=X,W=N,Q=1+q,ne=1+V,ie=1+j,ee=1+W,we=Ge(Q),me=Ge(ne),J=Ge(ie),re=Ge(ee),Be=1/we,Ue=1/me,Qe=1/J,We=1/re,Ae=Be,L=Ue,le=Qe,pe=We,be=1+q,He=1+q,Re=1+V,de=1+V,he=be+j,ue=He+W,Ee=Re+j,ke=de+W,Ce=1/he,qe=1/ue,at=1/Ee,mt=1/ke,dt=Ce,st=qe,fe=at,Oe=mt,De=-e-u,Ze=e-h,ct=-n-f,Tt=n-p,Nt=De,ht=Ze,U=ct,G=Tt,K=M*t,oe=b*t,Pe=O*t,pt=k*t,Zt=Nt-K,rt=ht-oe,Se=U-Pe,Xe=G-pt,et=Zt,gt=rt,bn=Se,xn=Xe,mn=et*Ae,On=gt*L,In=bn*le,oo=xn*pe,Et=mn,Mt=On,qt=In,yt=oo,En=Fe(Et,Mt),cn=Fe(qt,yt),qn=Fe(En,cn),tn=Fe(-t,t-c),_n=Fe(qn,tn);if(_n<=0)return _n-d;if(qn>=tn){const Ct=En>=cn,Ua=Ct,vs=Ua?Et:qt,gs=Ua?Mt:yt,ys=vs,bs=gs,La=Ct,xs=La?M:O,_s=La?b:k,ws=xs,Ss=_s,Ko=Ct,va=Ko?Ae:le,ks=Ko?L:pe,zs=va,wi=ks,Ts=qn*(ys>=bs?ws*zs:Ss*wi),br=t+Ts,xr=Ct,Si=xr?bn:et,ki=xr?xn:gt,_r=Ct,zi=_r?O:M,Ms=_r?k:b,Cs=zi*Ts,Rs=Ms*Ts,As=Si-Cs,Ti=ki-Rs,Mi=As,Ci=Ti;if(br>=0&&br<=c&&Fe(Mi,Ci)<=0)return _n-d}else{const Ct=t<0?0:c,Ua=M*Ct,vs=b*Ct,gs=O*Ct,ys=k*Ct,bs=Nt-Ua,La=ht-vs,xs=U-gs,_s=G-ys,ws=bs,Ss=La,Ko=xs,va=_s;if(Fe(Fe(ws,Ss),Fe(Ko,va))<=0)return _n-d}const Wt=M*c,Fo=b*c,No=O*c,Go=k*c,aa=Nt-Wt,sa=ht-Fo,ra=U-No,ao=G-Go,Qn=aa,Dn=sa,ia=ra,Pn=ao,Vo=Fe(Nt,ht),yo=Fe(U,G),so=Fe(Vo,0),ro=Fe(yo,0),io=so,Nn=ro,bo=Fe(Qn,Dn),Uo=Fe(ia,Pn),lo=Fe(bo,0),Zn=Fe(Uo,0),co=lo,xo=Zn,_o=t-c,Lo=Bt(io*io+Nn*Nn+t*t,co*co+xo*xo+_o*_o),jo=M,Ra=M,la=b,ca=b,Aa=O,da=k,uo=O,Oa=k,ua=Nt,Gt=Nt,It=ht,Lt=ht,Dt=U,Wo=G,Ea=U,fa=G,qa=ua*jo,es=Gt*Ra,wo=It*la,Pa=Lt*ca,Jn=Dt*Aa,$a=Wo*da,ts=Ea*uo,Ia=fa*Oa,Da=qa+Jn,So=es+$a,wn=wo+ts,Ho=Pa+Ia,Ba=Da+t,fo=So+t,ns=wn+t,ha=Ho+t,Mn=Ba*dt,Xo=fo*st,os=ns*fe,as=ha*Oe,Fa=$t(Mn,0,c),ho=$t(Xo,0,c),ss=$t(os,0,c),rs=$t(as,0,c),po=Fa,pa=ho,Gn=ss,mo=rs,Na=jo*po,ma=Ra*pa,Ga=la*Gn,is=ca*mo,R=ua-Na,Y=Gt-ma,ve=It-Ga,ge=Lt-is,ze=R,Me=Y,Ye=ve,it=ge,St=Aa*po,dn=da*pa,Cn=uo*Gn,Sn=Oa*mo,Vn=Dt-St,kn=Wo-dn,ko=Ea-Cn,ls=fa-Sn,Va=Vn,ar=kn,sr=ko,rr=ls,cs=po-t,ds=pa-t,us=Gn-t,ir=mo-t,fs=cs,hs=ds,ps=us,ms=ir,lr=ze*ze,cr=Me*Me,dr=Ye*Ye,ur=it*it,fr=Va*Va,hr=ar*ar,pr=sr*sr,mr=rr*rr,vr=lr+fr,gr=cr+hr,yr=dr+pr,fi=ur+mr,hi=fs*fs,pi=hs*hs,mi=ps*ps,vi=ms*ms,gi=vr+hi,yi=gr+pi,bi=yr+mi,xi=fi+vi,_i=gi,nn=yi,on=bi,an=xi;return Ge(Bt(Lo,Bt(Bt(_i,nn),Bt(on,an))))-d}function dw(e,t,n,o,a,s,r){const i=_t(e),l=_t(t),c=_t(n),d=i-o,u=l-a,h=c-s,f=d,p=u,m=h,v=f+r,g=p+r,x=m+r,w=_t(v),z=_t(g),y=_t(x),T=w-r,A=z-r,P=y-r,_=T,C=A,M=P,b=Fe(f,0),O=Fe(C,0),k=Fe(M,0),$=Fe(_,0),I=Fe(p,0),X=Fe(M,0),N=Fe(_,0),q=Fe(C,0),V=Fe(m,0);return Bt(Bt(Ge(b*b+O*O+k*k)+Bt(Fe(f,Fe(C,M)),0),Ge($*$+I*I+X*X)+Bt(Fe(_,Fe(p,M)),0)),Ge(N*N+q*q+V*V)+Bt(Fe(_,Fe(C,m)),0))}function uw(e,t,n,o){const a=zc(e),s=zc(t),r=zc(n),i=Tc(n),l=Tc(e),c=Tc(t);return _t(a*i+s*l+r*c)-o}function fw(e,t,n,o,a){const s=Ge(e*e+n*n)-o,r=t;return Ge(s*s+r*r)-a}function hw(e,t,n,o,a,s,r){const i=_t(e),l=t,c=n,d=i,u=l,h=c,f=r*d>s*u?d*s+u*r:Ge(d*d+u*u);return Ge(d*d+u*u+h*h+o*o-2*o*f)-a}function pw(e,t,n,o,a,s){const r=e,i=Fe(_t(t)-s,0),l=n,c=r,d=i,u=l,h=Ge(c*c+d*d)-o,f=u;return Ge(h*h+f*f)-a}function mw(e,t,n,o,a,s,r,i,l,c){const d=e-o,u=t-a,h=n-s,f=d,p=u,m=h,v=r-o,g=i-a,x=l-s,w=v,z=g,y=x,T=$t((f*w+p*z+m*y)/(w*w+z*z+y*y),0,1),A=w*T,P=z*T,_=y*T,C=f-A,M=p-P,b=m-_;return Ge(C*C+M*M+b*b)-c}function vw(e,t,n,o,a){const s=e,r=t-$t(t,0,o),i=n;return Ge(s*s+r*r+i*i)-a}function gw(e,t,n,o,a,s,r,i,l,c){const d=r-o,u=i-a,h=l-s,f=d,p=u,m=h,v=e-o,g=t-a,x=n-s,w=v,z=g,y=x,T=f*f+p*p+m*m,A=w*f+z*p+y*m,P=w*T,_=z*T,C=y*T,M=f*A,b=p*A,O=m*A,k=P-M,$=_-b,I=C-O,X=Ge(k*k+$*$+I*I)-c*T,N=_t(A-T*.5)-T*.5,q=X*X,V=N*N*T,j=Fe(X,N)<0?-Bt(q,V):q*e0(0,X)+V*e0(0,N);return Xn(j)*Ge(_t(j))/T}function yw(e,t,n,o,a){const s=Ge(e*e+n*n),r=t,i=_t(s),l=_t(r),c=i-a,d=l-o,u=c,h=d,f=Fe(u,0),p=Fe(h,0);return Bt(Fe(u,h),0)+Ge(f*f+p*p)}function bw(e,t,n,o,a,s){const r=Ge(e*e+n*n)-2*a+s,i=_t(t)-o,l=r,c=i,d=Fe(l,0),u=Fe(c,0);return Bt(Fe(l,c),0)+Ge(d*d+u*u)-s}function xw(e,t,n,o,a,s){const r=e-o,i=n-a;return Ge(r*r+i*i)-s}function _w(e,t,n,o,a,s){const r=a/s,i=-1,l=r*o,c=i*o,d=l,u=c,h=Ge(e*e+n*n),f=t,p=h,m=f,v=d*$t((p*d+m*u)/(d*d+u*u),0,1),g=u*$t((p*d+m*u)/(d*d+u*u),0,1),x=p-v,w=m-g,z=x,y=w,T=$t(p/d,0,1),A=1,P=d*T,_=u*A,C=p-P,M=m-_,b=C,O=M,k=Xn(u),$=Bt(z*z+y*y,b*b+O*O),I=Fe(k*(p*u-m*d),k*(m-u));return Ge($)*Xn(I)}function ww(e,t,n,o,a,s){const r=Ge(e*e+n*n),i=t;return Fe(s*r+a*i,-o-t)}function Sw(e,t,n,o,a){const s=Ge(e*e+n*n),r=-t,i=s,l=r,c=o*Fe(i*o+l*a,0),d=a*Fe(i*o+l*a,0),u=i-c,h=l-d,f=Ge(u*u+h*h);return i*a-l*o>0?f:-f}function kw(e,t,n,o,a,s){const r=Ge(e*e+n*n),i=t,l=r,c=i,d=s,u=o,h=s-a,f=2*o,p=h,m=f,v=l-Bt(l,c<0?a:s),g=_t(c)-o,x=v,w=g,z=l-d,y=c-u,T=d-l,A=u-c,P=p*$t((T*p+A*m)/(p*p+m*m),0,1),_=m*$t((T*p+A*m)/(p*p+m*m),0,1),C=z+P,M=y+_,b=C,O=M;return(b<0&&w<0?-1:1)*Ge(Bt(x*x+w*w,b*b+O*O))}function zw(e,t,n,o,a,s,r,i,l,c,d){const u=d-c,h=r-o,f=i-a,p=l-s,m=r-o,v=i-a,g=l-s,x=h*m+f*v+p*g,w=e-o,z=t-a,y=n-s,T=e-o,A=t-a,P=n-s,_=w*T+z*A+y*P,C=e-o,M=t-a,b=n-s,O=r-o,k=i-a,$=l-s,I=(C*O+M*k+b*$)/x,X=Ge(_-I*I*x),N=Fe(0,X-(I<.5?c:d)),q=_t(I-.5)-.5,V=u*u+x,j=$t((u*(X-c)+I*x)/V,0,1),W=X-c-j*u,Q=I-j;return(W<0&&q<0?-1:1)*Ge(Bt(N*N+q*q*x,W*W+Q*Q*x))}function Tw(e,t,n,o,a,s){const r=Ge(e*e+n*n),i=t,l=r,c=i,d=(a-s)/o,u=Ge(1-d*d),h=l*-d+c*u;if(h<0)return Ge(l*l+c*c)-a;if(h>u*o){const f=l-0,p=c-o;return Ge(f*f+p*p)-s}return l*u+c*d-a}function Mw(e,t,n,o,a,s,r,i,l,c,d){const u=r-o,h=i-a,f=l-s,p=u,m=h,v=f,g=p*p+m*m+v*v,x=c-d,w=g-x*x,z=e-o,y=t-a,T=n-s,A=z,P=y,_=T;if(w<=0){const J=e-r,re=t-i,Be=n-l;return Bt(Ge(A*A+P*P+_*_)-c,Ge(J*J+re*re+Be*Be)-d)}const C=1/g,M=A*p+P*m+_*v,b=M-g,O=A*g,k=P*g,$=_*g,I=p*M,X=m*M,N=v*M,q=O-I,V=k-X,j=$-N,W=q,Q=V,ne=j,ie=W*W+Q*Q+ne*ne,ee=M*M*g,we=b*b*g,me=Xn(x)*x*x*ie;return Xn(b)*w*we>me?Ge(ie+we)*C-d:Xn(M)*w*ee<me?Ge(ie+ee)*C-c:(Ge(ie*w*C)+M*x)*C-c}function Cw(e,t,n,o,a,s){const r=Ge(e*e+n*n),i=t,l=r,c=i,d=Ge(l*l+c*c)-s,u=o*$t(l*o+c*a,0,s),h=a*$t(l*o+c*a,0,s),f=l-u,p=c-h,m=Ge(f*f+p*p);return Fe(d,m*Xn(a*l-o*c))}function Rw(e,t,n,o,a,s,r){return e*o+t*a+n*s+r}function Aw(e,t,n,o){const a=_t(e),s=_t(t),r=_t(n);let i=a,l=s,c=r;const d=i+l+c-o;if(3*i<d){const m=i,v=l,g=c;i=m,l=v,c=g}else if(3*l<d){const m=l,v=c,g=i;i=m,l=v,c=g}else if(3*c<d){const m=c,v=i,g=l;i=m,l=v,c=g}else return d*.57735027;const u=$t(.5*(c-l+o),0,o),h=i,f=l-o+u,p=c-u;return Ge(h*h+f*f+p*p)}function Ow(e,t,n,o){const a=_t(e),s=_t(t),r=_t(n),i=a,l=s,c=r;return(i+l+c-o)*.57735027}function Ew(e,t,n,o){const a=o*o+.25,s=_t(e),r=_t(n);let i=s,l=r;const c=l>i,d=c?l:i,u=c?i:l,h=d,f=u;i=h,l=f;const p=i-.5,m=l-.5,v=p,g=m;i=v,l=g;const x=l,w=o*t-.5*i,z=o*i+.5*t,y=x,T=w,A=z,P=Fe(-y,0),_=$t((T-.5*l)/(a+.25),0,1),C=a*(y+P)*(y+P)+T*T,M=a*(y+.5*_)*(y+.5*_)+(T-a*_)*(T-a*_),b=Bt(C,M)*e0(Bt(T,-y*a-T*.5),0);return Ge((b+A*A)/a)*Xn(Fe(A,-t))}function qw(e,t,n,o,a){const s=-.8660254,r=.5,i=.57735,l=_t(e),c=_t(t),d=_t(n),u=l,h=c,f=d,p=s*(2*Bt(s*u+r*h,0)),m=r*(2*Bt(s*u+r*h,0)),v=u-p,g=h-m,x=v,w=g,z=$t(x,-.57735*o,i*o),y=o,T=x-z,A=w-y,P=Ge(T*T+A*A)*Xn(w-o),_=f-a,C=Fe(P,0),M=Fe(_,0);return Bt(Fe(P,_),0)+Ge(C*C+M*M)}function Pw(e,t,n,o,a){const s=_t(e),r=_t(n),i=s;return Fe(r-a,Fe(i*.866025+t*.5,-t)-o*.5)}function $w(e,t,n,o,a,s,r,i,l,c,d,u){const h=r-o,f=i-a,p=l-s,m=h,v=f,g=p,x=r*2,w=i*2,z=l*2,y=o-x,T=a-w,A=s-z,P=y+c,_=T+d,C=A+u,M=P,b=_,O=C,k=m*2,$=v*2,I=g*2,X=k,N=$,q=I,V=o-e,j=a-t,W=s-n,Q=V,ne=j,ie=W,ee=1/(M*M+b*b+O*O),we=ee*(m*M+v*b+g*O),me=ee*(2*(m*m+v*v+g*g)+(Q*M+ne*b+ie*O))/3,J=ee*(Q*m+ne*v+ie*g),re=me-we*we,Be=re*re*re,Ue=we*(2*we*we-3*me)+J,Qe=Ue*Ue+4*Be;if(Qe>=0){const oo=Ge(Qe),Et=oo-Ue,Mt=-oo-Ue,qt=Et/2,yt=Mt/2,En=qt,cn=yt,qn=Xn(En),tn=Xn(cn),_n=_t(En),Wt=_t(cn),Fo=1/3,No=1/3,Go=mp(_n,Fo),aa=mp(Wt,No),sa=qn*Go,ra=tn*aa,Dn=$t(sa+ra-we,0,1),ia=M*Dn,Pn=b*Dn,Vo=O*Dn,yo=X+ia,so=N+Pn,ro=q+Vo,io=yo*Dn,Nn=so*Dn,bo=ro*Dn,Uo=Q+io,lo=ne+Nn,Zn=ie+bo,co=Uo,xo=lo,_o=Zn;return Ge(co*co+xo*xo+_o*_o)}const We=Ge(-re),Ae=sw(Ue/(re*We*2))/3,L=Tc(Ae),le=zc(Ae)*1.732050808,pe=L+L,be=-le-L,He=pe*We,Re=be*We,de=He-we,he=Re-we,ue=$t(de,0,1),Ee=$t(he,0,1),ke=ue,Ce=Ee,qe=M*ke,at=b*ke,mt=O*ke,dt=X+qe,st=N+at,fe=q+mt,Oe=dt*ke,De=st*ke,Ze=fe*ke,ct=Q+Oe,Tt=ne+De,Nt=ie+Ze,ht=ct,U=Tt,G=Nt,K=M*Ce,oe=b*Ce,Pe=O*Ce,pt=X+K,Zt=N+oe,rt=q+Pe,Se=pt*Ce,Xe=Zt*Ce,et=rt*Ce,gt=Q+Se,bn=ne+Xe,xn=ie+et,mn=gt,On=bn,In=xn;return Ge(Bt(ht*ht+U*U+G*G,mn*mn+On*On+In*In))}function Iw(e,t,n,o,a,s,r,i,l,c,d,u){const h=r-o,f=i-a,p=l-s,m=h,v=f,g=p,x=e-o,w=t-a,z=n-s,y=x,T=w,A=z,P=c-r,_=d-i,C=u-l,M=P,b=_,O=C,k=e-r,$=t-i,I=n-l,X=k,N=$,q=I,V=o-c,j=a-d,W=s-u,Q=V,ne=j,ie=W,ee=e-c,we=t-d,me=n-u,J=ee,re=we,Be=me,Ue=v*ie-g*ne,Qe=g*Q-m*ie,We=m*ne-v*Q,Ae=Ue,L=Qe,le=We,pe=m*$t((m*y+v*T+g*A)/(m*m+v*v+g*g),0,1),be=v*$t((m*y+v*T+g*A)/(m*m+v*v+g*g),0,1),He=g*$t((m*y+v*T+g*A)/(m*m+v*v+g*g),0,1),Re=pe-y,de=be-T,he=He-A,ue=Re,Ee=de,ke=he,Ce=M*$t((M*X+b*N+O*q)/(M*M+b*b+O*O),0,1),qe=b*$t((M*X+b*N+O*q)/(M*M+b*b+O*O),0,1),at=O*$t((M*X+b*N+O*q)/(M*M+b*b+O*O),0,1),mt=Ce-X,dt=qe-N,st=at-q,fe=mt,Oe=dt,De=st,Ze=Q*$t((Q*J+ne*re+ie*Be)/(Q*Q+ne*ne+ie*ie),0,1),ct=ne*$t((Q*J+ne*re+ie*Be)/(Q*Q+ne*ne+ie*ie),0,1),Tt=ie*$t((Q*J+ne*re+ie*Be)/(Q*Q+ne*ne+ie*ie),0,1),Nt=Ze-J,ht=ct-re,U=Tt-Be,G=Nt,K=ht,oe=U,Pe=Bt(Bt(ue*ue+Ee*Ee+ke*ke,fe*fe+Oe*Oe+De*De),G*G+K*K+oe*oe),pt=(Ae*y+L*T+le*A)*(Ae*y+L*T+le*A)/(Ae*Ae+L*L+le*le),Zt=v*le-g*L,rt=g*Ae-m*le,Se=m*L-v*Ae,Xe=b*le-O*L,et=O*Ae-M*le,gt=M*L-b*Ae,bn=ne*le-ie*L,xn=ie*Ae-Q*le,mn=Q*L-ne*Ae,On=Xn(Zt*y+rt*T+Se*A)+Xn(Xe*X+et*N+gt*q)+Xn(bn*J+xn*re+mn*Be);return Ge(On<2?Pe:pt)}const Dw=Object.freeze(Object.defineProperty({__proto__:null,sdBezier:$w,sdBox:Av,sdBoxFrame:dw,sdCappedCone:zw,sdCappedTorus:hw,sdCappedVerticalCone:kw,sdCapsule:mw,sdCone:_w,sdConeBound:ww,sdCylinder:gw,sdEllipsoid:iw,sdGyroid:uw,sdHexPrism:qw,sdInfiniteCone:Sw,sdInfiniteCylinder:xw,sdLink:pw,sdOctahedron:Aw,sdOctahedronBound:Ow,sdPlane:Rw,sdPyramid:Ew,sdRoundBox:lw,sdRoundCone:Mw,sdRoundVerticalCone:Tw,sdRoundedCylinder:bw,sdSolidAngle:Cw,sdSphere:rw,sdTaperedBox:cw,sdTorus:fw,sdTriPrism:Pw,sdVerticalCapsule:vw,sdVerticalCylinder:yw,udTriangle:Iw},Symbol.toStringTag,{value:"Module"})),Ov=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:Bw,max:vp}=Math;function Fw(e,t,n,o){const a=t<n?1:0,s=a,r=1-a;return e[0]=s,e[1]=r,e}function Nw(e,t,n,o){const a=t>n?1:0,s=a,r=1-a;return e[0]=s,e[1]=r,e}function Gw(e,t,n,o){const a=t>-n,s=a?1:0,r=a?0:-1;return e[0]=s,e[1]=r,e}function Vw(e,t,n,o){const a=Ov(.5+.5*(n-t)/o,0,1),s=a,r=1-a;return e[0]=s,e[1]=r,e}function Uw(e,t,n,o){const a=Ov(.5-.5*(n-t)/o,0,1),s=a,r=1-a;return e[0]=s,e[1]=r,e}function Lw(e,t,n,o){const a=t+n,s=vp(o-Bw(a),0)*.5/vp(o,1e-30),r=a>0,i=1-s,l=-s,c=s,d=s-1,u=r?i:c,h=r?l:d;return e[0]=u,e[1]=h,e}const jw=Object.freeze(Object.defineProperty({__proto__:null,opIntersectWeights:Nw,opSmoothIntersectWeights:Uw,opSmoothSubtractWeights:Lw,opSmoothUnionWeights:Vw,opSubtractWeights:Gw,opUnionWeights:Fw},Symbol.toStringTag,{value:"Module"})),Dr=(e,t,n)=>Math.min(Math.max(e,t),n),{abs:rf,sign:lf,sqrt:An,min:ol,max:Jt}=Math,tc=new Float64Array(3),nc=new Float64Array(3),al=new Float64Array(4),oc=new Float64Array(3),ac=new Float64Array(3),sc=new Float64Array(3),rc=new Float64Array(3),ic=new Float64Array(3),lc=new Float64Array(3);function Ta(e,t,n,o){const a=An(t*t+n*n+o*o),s=a>0,r=t/a,i=n/a,l=o/a,c=s?r:0,d=s?i:1,u=s?l:0;return e[0]=c,e[1]=d,e[2]=u,e}function Ww(e,t,n,o,a){Ta(tc,t,n,o);const s=tc[0],r=tc[1],i=tc[2],l=An(t*t+n*n+o*o)-a,c=s,d=r,u=i;return e[0]=l,e[1]=c,e[2]=d,e[3]=u,e}function Ev(e,t,n,o,a,s,r){const i=rf(t),l=rf(n),c=rf(o),d=i-a,u=l-s,h=c-r,f=d,p=u,m=h,v=t<0?-1:1,g=n<0?-1:1,x=o<0?-1:1,w=v,z=g,y=x,T=Jt(f,Jt(p,m));if(T>0){const N=Jt(f,0),q=Jt(p,0),V=Jt(m,0),j=N,W=q,Q=V,ne=j*w,ie=W*z,ee=Q*y;Ta(nc,ne,ie,ee);const we=nc[0],me=nc[1],J=nc[2],re=An(j*j+W*W+Q*Q),Be=we,Ue=me,Qe=J;return e[0]=re,e[1]=Be,e[2]=Ue,e[3]=Qe,e}const A=f>=T,P=p>=T,_=0,C=P?z:0,M=P?0:y,b=A?w:_,O=A?0:C,k=A?0:M,$=b,I=O,X=k;return e[0]=T,e[1]=$,e[2]=I,e[3]=X,e}function Hw(e,t,n,o,a,s,r,i){Ev(al,t,n,o,a,s,r);const l=al[0],c=al[1],d=al[2],u=al[3],h=l,f=c,p=d,m=u,v=h-i,g=f,x=p,w=m;return e[0]=v,e[1]=g,e[2]=x,e[3]=w,e}function Xw(e,t,n,o,a,s,r,i,l,c,d){const u=t-a,h=n-s,f=o-r,p=u,m=h,v=f,g=i-a,x=l-s,w=c-r,z=g,y=x,T=w,A=Dr((p*z+m*y+v*T)/(z*z+y*y+T*T),0,1),P=z*A,_=y*A,C=T*A,M=p-P,b=m-_,O=v-C,k=M,$=b,I=O;Ta(oc,k,$,I);const X=oc[0],N=oc[1],q=oc[2],V=An(k*k+$*$+I*I)-d,j=X,W=N,Q=q;return e[0]=V,e[1]=j,e[2]=W,e[3]=Q,e}function Kw(e,t,n,o,a,s){const r=t,i=n-Dr(n,0,a),l=o,c=r,d=i,u=l;Ta(ac,c,d,u);const h=ac[0],f=ac[1],p=ac[2],m=An(c*c+d*d+u*u)-s,v=h,g=f,x=p;return e[0]=m,e[1]=v,e[2]=g,e[3]=x,e}function Yw(e,t,n,o,a,s,r,i,l,c,d,u){const h=i-a,f=l-s,p=c-r,m=h,v=f,g=p,x=m*m+v*v+g*g,w=d-u,z=x-w*w,y=1/x,T=t-a,A=n-s,P=o-r,_=T,C=A,M=P,b=_*m+C*v+M*g,O=b-x,k=_*x,$=C*x,I=M*x,X=m*b,N=v*b,q=g*b,V=k-X,j=$-N,W=I-q,Q=V,ne=j,ie=W,ee=Q*Q+ne*ne+ie*ie,we=b*b*x,me=O*O*x,J=lf(w)*w*w*ee;if(lf(O)*z*me>J){const Ce=t-i,qe=n-l,at=o-c;Ta(sc,Ce,qe,at);const mt=sc[0],dt=sc[1],st=sc[2],fe=An(ee+me)*y-u,Oe=mt,De=dt,Ze=st;return e[0]=fe,e[1]=Oe,e[2]=De,e[3]=Ze,e}if(lf(b)*z*we<J){Ta(rc,_,C,M);const Ce=rc[0],qe=rc[1],at=rc[2],mt=An(ee+we)*y-d,dt=Ce,st=qe,fe=at;return e[0]=mt,e[1]=dt,e[2]=st,e[3]=fe,e}const re=An(x);Ta(ic,Q,ne,ie);const Be=ic[0],Ue=ic[1],Qe=ic[2],We=Be*(An(z)/re),Ae=Ue*(An(z)/re),L=Qe*(An(z)/re),le=m*(w*y),pe=v*(w*y),be=g*(w*y),He=We+le,Re=Ae+pe,de=L+be,he=(An(ee*z*y)+b*w)*y-d,ue=He,Ee=Re,ke=de;return e[0]=he,e[1]=ue,e[2]=Ee,e[3]=ke,e}function Qw(e,t,n,o,a,s,r,i){const l=t*a+n*s+o*r+i,c=a,d=s,u=r;return e[0]=l,e[1]=c,e[2]=d,e[3]=u,e}function Zw(e,t,n,o,a,s,r,i,l,c,d,u){const h=a,f=a,p=s,m=s,v=r+-l,g=r+l,x=i+-c,w=i+c,z=v-h,y=g-f,T=x-p,A=w-m,P=z/d,_=y/d,C=T/d,M=A/d,b=P,O=_,k=C,$=M,I=b*b,X=O*O,N=k*k,q=$*$,V=I,j=X,W=N,Q=q,ne=1+V,ie=1+j,ee=1+W,we=1+Q,me=An(ne),J=An(ie),re=An(ee),Be=An(we),Ue=1/me,Qe=1/J,We=1/re,Ae=1/Be,L=Ue,le=Qe,pe=We,be=Ae,He=1+V,Re=1+V,de=1+j,he=1+j,ue=He+W,Ee=Re+Q,ke=de+W,Ce=he+Q,qe=1/ue,at=1/Ee,mt=1/ke,dt=1/Ce,st=qe,fe=at,Oe=mt,De=dt,Ze=-t-h,ct=t-f,Tt=-o-p,Nt=o-m,ht=Ze,U=ct,G=Tt,K=Nt,oe=b*n,Pe=O*n,pt=k*n,Zt=$*n,rt=ht-oe,Se=U-Pe,Xe=G-pt,et=K-Zt,gt=rt,bn=Se,xn=Xe,mn=et,On=gt*L,In=bn*le,oo=xn*pe,Et=mn*be,Mt=On,qt=In,yt=oo,En=Et,cn=Jt(Mt,qt),qn=Jt(yt,En),tn=Jt(cn,qn),_n=Jt(-n,n-d),Wt=Jt(tn,_n),Fo=-1*L,No=-b*L,Go=0*L,aa=Fo,sa=No,ra=Go,ao=1*le,Qn=-O*le,Dn=0*le,ia=ao,Pn=Qn,Vo=Dn,yo=0*pe,so=-k*pe,ro=-1*pe,io=yo,Nn=so,bo=ro,Uo=0*be,lo=-$*be,Zn=1*be,co=Uo,xo=lo,_o=Zn,Lo=Mt>=qt,jo=Lo?aa:ia,Ra=Lo?sa:Pn,la=Lo?ra:Vo,ca=jo,Aa=Ra,da=la,uo=yt>=En,Oa=uo?io:co,ua=uo?Nn:xo,Gt=uo?bo:_o,It=Oa,Lt=ua,Dt=Gt,Wo=cn>=qn,Ea=Wo?ca:It,fa=Wo?Aa:Lt,qa=Wo?da:Dt,es=Ea,wo=fa,Pa=qa,Jn=-n>=n-d,$a=0,ts=Jn?-1:1,Ia=0,Da=$a,So=ts,wn=Ia,Ho=tn>=_n,Ba=Ho?es:Da,fo=Ho?wo:So,ns=Ho?Pa:wn,ha=Ba,Mn=fo,Xo=ns;if(Wt<=0){const Un=Wt-u,ja=ha,Es=Mn,qs=Xo;return e[0]=Un,e[1]=ja,e[2]=Es,e[3]=qs,e}if(tn>=_n){const Un=cn>=qn,ja=Un,Es=ja?Mt:yt,qs=ja?qt:En,Vi=Es,Ui=qs,wr=Un,Li=wr?b:k,ji=wr?O:$,Wi=Li,Hi=ji,Sr=Un,Xi=Sr?L:pe,Ki=Sr?le:be,Yi=Xi,Qi=Ki,Ps=tn*(Vi>=Ui?Wi*Yi:Hi*Qi),Il=n+Ps,Dl=Un,_u=Dl?xn:gt,wu=Dl?mn:bn,Bl=Un,Su=Bl?k:b,ku=Bl?$:O,zu=Su*Ps,Tu=ku*Ps,Mu=_u-zu,Cu=wu-Tu,Ru=Mu,Au=Cu;if(Il>=0&&Il<=d&&Jt(Ru,Au)<=0){const Ou=Wt-u,Eu=ha,qu=Mn,Pu=Xo;return e[0]=Ou,e[1]=Eu,e[2]=qu,e[3]=Pu,e}}else{const Un=n<0?0:d,ja=b*Un,Es=O*Un,qs=k*Un,Vi=$*Un,Ui=ht-ja,wr=U-Es,Li=G-qs,ji=K-Vi,Wi=Ui,Hi=wr,Sr=Li,Xi=ji;if(Jt(Jt(Wi,Hi),Jt(Sr,Xi))<=0){const Ki=Wt-u,Yi=ha,Qi=Mn,Ps=Xo;return e[0]=Ki,e[1]=Yi,e[2]=Qi,e[3]=Ps,e}}const os=b*d,as=O*d,Fa=k*d,ho=$*d,ss=ht-os,rs=U-as,po=G-Fa,pa=K-ho,Gn=ss,mo=rs,Na=po,ma=pa,Ga=Jt(ht,U),is=Jt(G,K),R=Jt(Ga,0),Y=Jt(is,0),ve=R,ge=Y,ze=Jt(Gn,mo),Me=Jt(Na,ma),Ye=Jt(ze,0),it=Jt(Me,0),St=Ye,dn=it,Cn=n-d,Sn=U>=ht?ve:-ve,Vn=n,kn=K>=G?ge:-ge,ko=Sn,ls=Vn,Va=kn,ar=mo>=Gn?St:-St,sr=Cn,rr=ma>=Na?dn:-dn,cs=ar,ds=sr,us=rr,ir=b,fs=b,hs=O,ps=O,ms=k,lr=$,cr=k,dr=$,ur=ht,fr=ht,hr=U,pr=U,mr=G,vr=K,gr=G,yr=K,fi=ur*ir,hi=fr*fs,pi=hr*hs,mi=pr*ps,vi=mr*ms,gi=vr*lr,yi=gr*cr,bi=yr*dr,xi=fi+vi,_i=hi+gi,nn=pi+yi,on=mi+bi,an=xi+n,Ct=_i+n,Ua=nn+n,vs=on+n,gs=an*st,ys=Ct*fe,bs=Ua*Oe,La=vs*De,xs=Dr(gs,0,d),_s=Dr(ys,0,d),ws=Dr(bs,0,d),Ss=Dr(La,0,d),Ko=xs,va=_s,ks=ws,zs=Ss,wi=ir*Ko,Ts=fs*va,br=hs*ks,xr=ps*zs,Si=ur-wi,ki=fr-Ts,_r=hr-br,zi=pr-xr,Ms=Si,Cs=ki,Rs=_r,As=zi,Ti=ms*Ko,Mi=lr*va,Ci=cr*ks,hd=dr*zs,pd=mr-Ti,md=vr-Mi,vd=gr-Ci,gd=yr-hd,Ri=pd,Ai=md,Oi=vd,Ei=gd,yd=Ko-n,bd=va-n,xd=ks-n,_d=zs-n,qi=yd,Pi=bd,$i=xd,Ii=_d,wd=Ms*Ms,Sd=Cs*Cs,kd=Rs*Rs,zd=As*As,Td=Ri*Ri,Md=Ai*Ai,Cd=Oi*Oi,Rd=Ei*Ei,Ad=wd+Td,Od=Sd+Md,Ed=kd+Cd,qd=zd+Rd,Pd=qi*qi,$d=Pi*Pi,Id=$i*$i,Dd=Ii*Ii,Bd=Ad+Pd,Fd=Od+$d,Nd=Ed+Id,Gd=qd+Dd,Al=Bd,Ol=Fd,El=Nd,Vd=Gd,Ud=-Ms,Ld=-qi,jd=-Ri,Wd=-Cs,Hd=-Pi,Xd=Ai,Kd=Rs,Yd=-$i,Qd=-Oi,Zd=As,Jd=-Ii,eu=Ei,Os=ol(ol(Al,Ol),ol(El,Vd)),Di=Al<=Os,Bi=Ol<=Os,Fi=El<=Os,tu=Fi?Kd:Zd,nu=Fi?Yd:Jd,ou=Fi?Qd:eu,au=Bi?Wd:tu,su=Bi?Hd:nu,ru=Bi?Xd:ou,iu=Di?Ud:au,lu=Di?Ld:su,cu=Di?jd:ru,du=iu,uu=lu,fu=cu,ql=ko*ko+ls*ls+Va*Va,Pl=cs*cs+ds*ds+us*us,$l=ol(ql,Pl),hu=ol($l,Os),Ni=Os<=$l,Gi=ql<=Pl;Ta(lc,Ni?du:Gi?ko:cs,Ni?uu:Gi?ls:ds,Ni?fu:Gi?Va:us);const pu=lc[0],mu=lc[1],vu=lc[2],gu=An(hu)-u,yu=pu,bu=mu,xu=vu;return e[0]=gu,e[1]=yu,e[2]=bu,e[3]=xu,e}const Jw=Object.freeze(Object.defineProperty({__proto__:null,along:Ta,sdBoxGradient:Ev,sdCapsuleGradient:Xw,sdPlaneGradient:Qw,sdRoundBoxGradient:Hw,sdRoundConeGradient:Yw,sdSphereGradient:Ww,sdTaperedBoxGradient:Zw,sdVerticalCapsuleGradient:Kw},Symbol.toStringTag,{value:"Module"})),{sin:Zr,cos:ud}=Math;function e4(e,t,n,o,a,s,r,i,l,c){return e[0]=a,e[1]=s,e[2]=r,e}function t4(e,t,n,o,a,s,r){return e[0]=a,e[1]=r,e[2]=-s,e}function n4(e,t,n,o,a,s,r){return e[0]=-r,e[1]=s,e[2]=a,e}function o4(e,t,n,o,a,s,r){return e[0]=s,e[1]=-a,e[2]=r,e}function a4(e,t,n,o,a,s,r,i){const l=Zr(i),c=ud(i),d=a,u=c*s+l*r,h=-l*s+c*r;return e[0]=d,e[1]=u,e[2]=h,e}function s4(e,t,n,o,a,s,r,i){const l=Zr(i),c=ud(i),d=c*a-l*r,u=s,h=l*a+c*r;return e[0]=d,e[1]=u,e[2]=h,e}function r4(e,t,n,o,a,s,r,i){const l=Zr(i),c=ud(i),d=c*a+l*s,u=-l*a+c*s,h=r;return e[0]=d,e[1]=u,e[2]=h,e}function i4(e,t,n,o,a,s,r,i,l,c,d){const u=ud(d),h=i*((i*a+l*s+c*r)*(1-u)),f=l*((i*a+l*s+c*r)*(1-u)),p=c*((i*a+l*s+c*r)*(1-u)),m=l*r-c*s,v=c*a-i*r,g=i*s-l*a,x=m*Zr(d),w=v*Zr(d),z=g*Zr(d),y=h-x,T=f-w,A=p-z,P=a*u,_=s*u,C=r*u,M=y+P,b=T+_,O=A+C;return e[0]=M,e[1]=b,e[2]=O,e}function l4(e,t,n,o,a,s,r,i){const l=a/i,c=s/i,d=r/i;return e[0]=l,e[1]=c,e[2]=d,e}function c4(e,t,n,o,a,s,r,i,l,c,d,u,h,f,p,m,v,g,x,w,z,y,T){const A=i*a,P=l*a,_=c*a,C=u*s,M=h*s,b=f*s,O=A+C,k=P+M,$=_+b,I=m*r,X=v*r,N=g*r,q=O+I,V=k+X,j=$+N;return e[0]=q,e[1]=V,e[2]=j,e}function d4(e,t,n,o,a,s,r){const i=t<0?-a:a,l=s,c=r;return e[0]=i,e[1]=l,e[2]=c,e}function u4(e,t,n,o,a,s,r){const i=a,l=n<0?-s:s,c=r;return e[0]=i,e[1]=l,e[2]=c,e}function f4(e,t,n,o,a,s,r){const i=a,l=s,c=o<0?-r:r;return e[0]=i,e[1]=l,e[2]=c,e}function h4(e,t,n,o,a,s,r,i,l,c,d,u,h,f,p,m,v,g,x){const w=i*a+l*s+c*r,z=u*a+h*s+f*r,y=m*a+v*s+g*r;return e[0]=w,e[1]=z,e[2]=y,e}function p4(e,t){return 1}const m4=Object.freeze(Object.defineProperty({__proto__:null,op90RotateXAlong:t4,op90RotateYAlong:n4,op90RotateZAlong:o4,opAffineAlong:h4,opRotateEAlong:i4,opRotateXAlong:a4,opRotateYAlong:s4,opRotateZAlong:r4,opRoundWeight:p4,opScaleAlong:l4,opSymmetryXAlong:d4,opSymmetryYAlong:u4,opSymmetryZAlong:f4,opTransformAlong:c4,opTranslateAlong:e4},Symbol.toStringTag,{value:"Module"})),Or={...y_,...N_,...aw,...Dw,...jm,...jw,...Jw,...m4},v4=(e,{bounds:t=!0,cells:n=null}={})=>g4(e,{bounds:t,cells:n});function g4(e,{bounds:t=!0,colours:n=!1,cells:o=null,gradient:a=!1}){const s=y4(e),r=new Float64Array(3*vn),i=new Float64Array(9*vn);i.frames=new Int32Array(vn);const l=new Float64Array(3*vn),c=new Float64Array(vn),d=new Float64Array(5*vn),u=new Float64Array(4),h=e.texels,f=[0,e.length],p=(m,v,g,x=1/0)=>{r[0]=m,r[1]=v,r[2]=g,a&&(i.frames[0]=fd);let w=f;if(o){const y=sx(o,m,v,g),[T,A]=ix(o,y.record);if(!A)return rx(o,y,m,v,g);w=o.subarray(4*o[7]+T,4*o[7]+T+A)}let z=0;for(let y=0;y<w.length;y+=2){const T=s.byTexel[w[y]];if(w[y+1]===0){T>=z&&(c[s[T].a]=id,z=s[T].past);continue}const A=s.byTexel[w[y+1]];for(z=Math.max(z,T);z<A;z++){const P=s[z],_=P.kind,C=P.a,M=P.b,b=P.k;if(_==="bound"){if(!t||P.first&&x===1/0)continue;const O=r[0]-h[b],k=r[1]-h[b+1],$=r[2]-h[b+2],I=Math.sqrt(O*O+k*k+$*$)-h[b+3]-P.c;P.first?I>=x&&(c[C]=I,l.fill(0,3*C,3*C+3),d[5*C+4]=0,z=P.past-1):I>=(P.sign>0?Math.min(c[C],x):-c[C])&&(z=P.past-1)}else if(_==="warp")a&&x4(P,h,r,i),P.call(u,r[3*M],r[3*M+1],r[3*M+2],h,b),r[3*C]=u[0],r[3*C+1]=u[1],r[3*C+2]=u[2];else if(_==="shape"){if(c[C]=a?_4(P,h,r,i,l):P.call(r[3*M],r[3*M+1],r[3*M+2],h,b)*h[P.scale],n){const O=4*P.c;for(let k=0;k<5;k++)d[5*C+k]=h[O+k]}}else if(_==="combine"){const O=c[C],k=c[M],$=h[4*P.texel+3];if(c[C]=P.fn(O,k,$),a&&w4(P,O,k,$,l),n){const I=P.share(O,k,$);for(let X=0;X<4;X++)d[5*C+X]=d[5*M+X]*(1-I)+d[5*C+X]*I;I<.5&&(d[5*C+4]=d[5*M+4])}}else a&&S4(P,h,c[C],l),c[C]=P.call(c[C],h,b)}}return c[0]};return p.colour=d.subarray(0,5),p.gradient=l.subarray(0,3),p}const cf=new Map;function cc(e,t){const n=`${e}|${t}`;if(!cf.has(n)){const o=Array.from({length:e},(s,r)=>`l${r}`),a=Array.from({length:t},(s,r)=>`t[k + ${r}]`);cf.set(n,new Function("fn",`return (${[...o,"t","k"].join(", ")}) => fn(${[...o,...a].join(", ")})`))}return cf.get(n)}const df=new Map;function y4(e){if(df.has(e.structure))return df.get(e.structure);const t=k4(e);for(const n of t){if(n.k=4*n.texel+4,n.kind==="bound")continue;const o=ci(n.name)-(n.kind==="shape"?1:0);n.kind==="shape"&&(n.scale=n.k+o);const a={warp:4,shape:3,modify:1,combine:0}[n.kind];n.kind!=="combine"&&(n.call=cc(a,o)(n.fn)),n.along&&(n.along=cc(7,o)(n.along)),n.own&&(n.own=cc(4,o)(n.own)),n.weight&&(n.weight=cc(1,o)(n.weight))}return e.structure&&df.set(e.structure,t),t}const fd=-1,t0=-2,b4=(e,t,n,o)=>e===fd?+(n===o):t[e+4*n+o],Ut=new Float64Array(4),dc=new Float64Array(9);function x4({name:e,along:t,a:n,b:o,k:a,call:s},r,i,l){const c=l.frames,d=c[o];if(e==="opAffine"&&d===fd)return void(c[n]=a);const u=i[3*o],h=i[3*o+1],f=i[3*o+2];for(let g=0;g<9;g++)dc[g]=d===t0?l[9*o+g]:b4(d,r,g%3,Math.floor(g/3));c[n]=t0,t||s(Ut,u,h,f,r,a);const p=Ut[0],m=Ut[1],v=Ut[2];for(let g=0;g<3;g++){const x=dc[3*g],w=dc[3*g+1],z=dc[3*g+2],y=9*n+3*g;t?(t(Ut,u,h,f,x,w,z,r,a),l[y]=Ut[0],l[y+1]=Ut[1],l[y+2]=Ut[2]):(s(Ut,u+Tn*x,h+Tn*w,f+Tn*z,r,a),l[y]=(Ut[0]-p)/Tn,l[y+1]=(Ut[1]-m)/Tn,l[y+2]=(Ut[2]-v)/Tn)}}function _4({own:e,call:t,a:n,b:o,k:a,scale:s},r,i,l,c){const d=i[3*o],u=i[3*o+1],h=i[3*o+2],f=r[s];let p;e?p=e(Ut,d,u,h,r,a)[0]:(p=t(d,u,h,r,a),Ut[1]=(t(d+Tn,u,h,r,a)-p)/Tn,Ut[2]=(t(d,u+Tn,h,r,a)-p)/Tn,Ut[3]=(t(d,u,h+Tn,r,a)-p)/Tn);const m=l.frames[o];for(let v=0;v<3;v++){const g=9*o+3*v;c[3*n+v]=m===t0?f*(Ut[1]*l[g]+Ut[2]*l[g+1]+Ut[3]*l[g+2]):m===fd?f*Ut[1+v]:f*(Ut[1]*r[m+v]+Ut[2]*r[m+4+v]+Ut[3]*r[m+8+v])}return p*f}function w4({fn:e,weights:t,a:n,b:o},a,s,r,i){let l,c;if(t)t(Ut,a,s,r),l=Ut[0],c=Ut[1];else{const d=e(a,s,r);l=(e(a+Tn,s,r)-d)/Tn,c=(e(a,s+Tn,r)-d)/Tn}for(let d=0;d<3;d++)i[3*n+d]=l*i[3*n+d]+c*i[3*o+d]}function S4({call:e,weight:t,a:n,k:o},a,s,r){const i=t?t(s,a,o):(e(s+Tn,a,o)-e(s,a,o))/Tn;for(let l=0;l<3;l++)r[3*n+l]*=i}function k4({texels:e,length:t}){const n=[];n.byTexel=new Int32Array(t+1).fill(-1);for(let o=0;o<t;){if(n.byTexel[o]=n.length,e[4*o]===Za||e[4*o]===no||e[4*o]===Wn){const[u,h,f]=e.subarray(4*o+1,4*o+4),[p,m,v,g]=e.subarray(4*o+8,4*o+12);n.push({kind:"bound",texel:o,sign:e[4*o]===no?-1:1,a:u,c:f,args:Array.from(e.subarray(4*o+4,4*o+8)),past:o+Bn+h,index:p,lipschitz:m,soFar:v,union:g,first:e[4*o]===Wn}),o+=Bn;continue}const a=ld[e[4*o]],{kind:s}=Je[a],[r,i,l]=e.subarray(4*o+1,4*o+4),c=Array.from(e.subarray(4*o+4,4*o+4+ci(a))),d={kind:s,name:a,texel:o,fn:Or[a],a:r,b:i,c:l,args:c};Object.assign(d,{along:Or[`${a}Along`],own:Or[`${a}Gradient`],weights:Or[`${a}Weights`],weight:Or[`${a}Weight`]}),s==="shape"&&(d.scale=c.pop()),s==="combine"&&Object.assign(d,{takesK:Je[a].params.length>0,share:Or[`${a}Share`]}),n.push(d),o+=1+di(a)}n.byTexel[t]=n.length;for(const o of n)o.kind==="bound"&&([o.pastTexel,o.past]=[o.past,n.byTexel[o.past]]);return n}const Tn=1e-6,qv=[0,0,0,2],z4=16,T4=256,M4=2048,Br=new Map,uc=new Map;let uf=null,C4=0;function L0(e,t){const n=$4(e);if(Br.has(n))return Br.get(n);const o=A4(e,n);return t&&o.then(t),e.length>M4?Pv(e):R4(e)}function R4(e){const{sdf:t,region:n}=E4(e),o=n&&P4(t,n.lo,n.hi,z4);return o?q4(o):Pv(e)}function A4(e,t){if(!uc.has(t)){uf??=O4();const n=++C4,o=Object.fromEntries(Object.entries(e).filter(([,a])=>typeof a!="function"));uc.set(t,new Promise(a=>uf.pending.set(n,a)).then(a=>(uc.delete(t),Br.size>=T4&&Br.delete(Br.keys().next().value),Br.set(t,a),a))),uf.postMessage({id:n,program:o})}return uc.get(t)}function O4(){const e=new Worker(new URL("/sdf-editor/assets/surface-box.worker-iwyBE5kA.js",import.meta.url),{type:"module"});return e.pending=new Map,e.onmessage=({data:{id:t,box:n}})=>{e.pending.get(t)?.(n),e.pending.delete(t)},e}function E4(e){const[t,n,o,a]=e.bound&&e.bound[3]<1e30?e.bound:qv,s=a<1e-6?null:{lo:[t-a,n-a,o-a],hi:[t+a,n+a,o+a]};return{sdf:v4(e,{bounds:!1}),region:s}}const Pv=({bound:e})=>{const[t,n,o,a]=e&&e[3]<1e30?e:qv;return{centre:[t,n,o],half:[a,a,a]}},q4=({lo:e,hi:t,points:n})=>({centre:e.map((o,a)=>(o+t[a])/2),half:e.map((o,a)=>(t[a]-o)/2),points:Float32Array.from(n)});function P4(e,t,n,o){const a=[],s=t.map((c,d)=>(n[d]-c)/o),r=.5*Math.hypot(...s),i=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let c=0;c<o;c++)for(let d=0;d<o;d++)for(let u=0;u<o;u++){const h=[t[0]+(c+.5)*s[0],t[1]+(d+.5)*s[1],t[2]+(u+.5)*s[2]];if(!(Math.abs(e(...h))>=r)){a.push(...h);for(let f=0;f<3;f++)i[f]=Math.min(i[f],h[f]-1.5*s[f]),l[f]=Math.max(l[f],h[f]+1.5*s[f])}}return i[0]<=l[0]?{lo:i,hi:l,points:a}:null}function $4(e){let t=2166136261;for(const n of new Uint32Array(e.texels.buffer,e.texels.byteOffset,e.texels.length))t=Math.imul(t^n,16777619);return`${e.structure}|${t>>>0}`}const $v=.8;function gp(e,t,n,o=0){const a=r=>(e.setTarget(e.target.copyFromFloats(...r.centre)),e.radius=j0(e,r,n/(1-o),$v*(1-o)),yp(e)),s=a(L0(ui(t),r=>yp(e)===s&&a(r)))}function j0({alpha:e,beta:t,fov:n},{centre:o,half:a,points:s},r,i=$v){const l=[Math.cos(e)*Math.sin(t),Math.cos(t),Math.sin(e)*Math.sin(t)],c=B4([l[2],0,-l[0]]),d=D4(l,c),u=i*Math.tan(n/2),h=u*r;let f=0;for(const p of I4(o,a,s)){const m=Math.max(Math.abs(ff(p,c))/h,Math.abs(ff(p,d))/u);f=Math.max(f,ff(p,l)+m)}return f}function*I4(e,t,n){if(n?.length)for(let o=0;o<n.length;o+=3)yield[n[o]-e[0],n[o+1]-e[1],n[o+2]-e[2]];else for(let o=0;o<8;o++)yield t.map((a,s)=>o&1<<s?a:-a)}const ff=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],D4=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],B4=e=>{const t=Math.hypot(...e)||1;return e.map(n=>n/t)},yp=e=>[e.alpha,e.beta,e.radius,...e.target.asArray()].join(),hf={x:[1,0,0],y:[0,1,0],z:[0,0,1]},F4={x:[0,Math.PI/2],y:[-Math.PI/2,.01],z:[-Math.PI/2,Math.PI/2]},bp=[32,32,36,255],pf=.8;function N4({engine:e,canvas:t,march:n}){const o=new nr(e,{virtual:!0}),a=new u0("preview",.8,1.1,5,ce.Zero(),o);a.minZ=.01;const s={mode:"shaded",axis:"z",offset:0};let r={centre:[0,0,0],half:[1,1,1]};const i=()=>[0,1,2].filter(b=>s.mode==="shaded"||hf[s.axis][b]===0),l=()=>Math.max(...i().map(b=>r.half[b])),c=()=>{const b=hf[s.axis];return[...b,b[0]*r.centre[0]+b[1]*r.centre[1]+b[2]*r.centre[2]+s.offset]},d=new ce(0,1,0),u=Hc({scene:o,camera:a,light:d,size:()=>({width:t.width,height:t.height}),own:!1,refines:!1,settings:()=>({...n(),occluded:!1,selected:0,debug:s.mode==="distance"?"slice":"none",slice:c()})}),h=t.getContext("2d");let f=!0,p=!1,m=null,v=0;function g(){const b=u.program();r=L0(b,$=>u.program()===b&&(r=$)),a.target.set(...r.centre);const O=e.scenes[0]?.activeCamera;s.mode==="distance"?[a.alpha,a.beta]=F4[s.axis]:O?.alpha!==void 0&&([a.alpha,a.beta]=[O.alpha,O.beta]);const k=t.width/t.height;s.mode==="distance"?a.radius=l()/(pf*Math.tan(a.fov/2)*Math.min(1,k)):a.radius=j0(a,r,k,pf),v=2}function x(b,O,k){const $=[O,k],I=[-1,-1];for(let V=0;V<k;V++)for(let j=0;j<O;j++)b(V,j)&&($[0]=Math.min($[0],j),$[1]=Math.min($[1],V),I[0]=Math.max(I[0],j+1),I[1]=Math.max(I[1],V+1));if(I[0]<0)return;const X=2*a.radius*Math.tan(a.fov/2)/k,N=a.getDirection(ce.Right()).scale(X*(($[0]+I[0]-O)/2)),q=a.getDirection(ce.Down()).scale(X*(($[1]+I[1]-k)/2));a.target.addInPlace(N).addInPlace(q),a.radius*=Math.max(I[0]-$[0],I[1]-$[1])/(pf*Math.min(O,k))}function w(){a.viewport.height=e.getRenderWidth()/e.getRenderHeight()/(t.width/t.height)}function z(){if(!f||p||!t.width||!t.height)return;if(w(),a.getDirection(ce.Backward()).add(a.getDirection(ce.Up()).scale(.7)).add(a.getDirection(ce.Right()).scale(.3)).normalizeToRef(d),u.drawing()==="preparing")return P();const b=u.marches();u.march(),u.marches()!==b&&(p=!0,u.pixels().then(_).finally(()=>p=!1))}const y=e.onBeginFrameObservable.add(z),T=e.scenes[0],A=T?.onDisposeObservable.add(()=>M());function P(){h.fillStyle=`rgb(${bp.slice(0,3).join()})`,h.fillRect(0,0,t.width,t.height),h.fillStyle="#bbb",h.font=`${Math.round(t.height/14)}px sans-serif`,h.textAlign="center",h.fillText("Preparing…",t.width/2,t.height/2)}function _({width:b,height:O,data:k}){if(!k||b!==t.width||O!==t.height)return;(m?.width!==b||m.height!==O)&&(m=h.createImageData(b,O));const $=2*a.radius*Math.tan(a.fov/2)/O,I=s.mode==="distance"?U4(l(),$):Iv,X=m.data;for(let q=0;q<O;q++)for(let V=0;V<b;V++){const j=4*((O-1-q)*b+V),W=4*(q*b+V);k[j+1]>.5?I(k[j],X,W):X.set(bp,W)}if(h.putImageData(m,0,0),!v)return;v--;const N=s.mode==="distance";x((q,V)=>{const j=4*((O-1-q)*b+V);return k[j+1]>.5&&(!N||k[j]<=0)},b,O)}let C=!1;function M(){C||(C=!0,e.onBeginFrameObservable.remove(y),T?.onDisposeObservable.remove(A),u.dispose(),o.dispose())}return{view:s,raymarcher:u,setNode(b,{reframe:O=!1}={}){b&&(u.setTree(b),O&&g())},frame:g,reach:()=>1.2*r.half[hf[s.axis].indexOf(1)],orbit(b,O){a.alpha-=b,a.beta=Math.min(Math.PI-.01,Math.max(.01,a.beta-O))},zoom(b){a.radius*=b},setVisible(b){f=b},dispose:M}}function Iv(e,t,n){t[n]=e%256,t[n+1]=Math.floor(e/256)%256,t[n+2]=Math.floor(e/65536),t[n+3]=255}const G4=[.9,.6,.3],V4=[.65,.85,1];function U4(e,t){const n=e/2;return(o,a,s)=>{const r=o/n,i=r>0?G4:V4,l=(1-Math.exp(-4*Math.abs(r)))*(.8+.2*Math.cos(4*Math.PI*r)),c=1-L4(.5*t,1.5*t,Math.abs(o));for(let d=0;d<3;d++)a[s+d]=255*(i[d]*l+(1-i[d]*l)*c);a[s+3]=255}}const L4=(e,t,n)=>{const o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},j4=20,Bs=2*j4,fc=2*Bs,W4=256,H4=3*Math.PI/4,X4=1.1,K4=.85,Y4=.45,xp=300;function Q4({engine:e,sdf:t,march:n}){const o=new nr(e,{virtual:!0}),a=new u0("icons",H4,X4,5,ce.Zero(),o);a.minZ=.01;const s=a.getDirection(ce.Backward()).add(new ce(0,.7,0)).normalize(),r=Hc({scene:o,camera:a,light:s,own:!1,size:()=>({width:fc,height:fc}),refines:!1,settings:()=>({...n(),max_steps:W4,samples:0,occluded:!1,selected:0,debug:"none",shading:"solid",grid:!1,rim:Y4})}),i=document.createElement("canvas");i.width=i.height=Bs;const l=i.getContext("2d",{willReadFrequently:!0}),c=l.createImageData(Bs,Bs),d=new Uint8ClampedArray(4),u=new EventTarget,h=new Map,f=new Map,p=new Map;let m=[],v=null,g=0,x=!0;const w=k=>JSON.stringify(k.serialize(!0));function z(){x=!1,m=[],f.clear(),t.traverse($=>{const I=w($);f.set($.id,I),h.has(I)||m.push($.id)});const k=new Set(f.values());for(const $ of h.keys())k.has($)||h.delete($)}let y=null;function T(k){const $=t.findNodeById(k),I=f.get(k);if(!$||h.has(I))return null;if(y!==I&&r.setTree($),y=I,["none","preparing"].includes(r.drawing()))return m.unshift(k),null;const X=L0(r.program(),()=>{h.delete(I),m.push(k)});return a.target.set(...X.centre),a.radius=j0(a,X,1,K4),a.viewport.height=e.getRenderWidth()/e.getRenderHeight(),r.march(!0),r.pixels().then(({data:N})=>{if(!N)return;for(let V=0;V<Bs;V++)for(let j=0;j<Bs;j++){const W=[0,0,0,0];for(const[ne,ie]of[[0,0],[0,1],[1,0],[1,1]]){const ee=4*((fc-1-(2*V+ne))*fc+2*j+ie);if(!(N[ee+1]<=.5)){Iv(N[ee],d,0);for(let we=0;we<3;we++)W[we]+=d[we];W[3]++}}const Q=4*(V*Bs+j);for(let ne=0;ne<3;ne++)c.data[Q+ne]=W[3]?W[ne]/W[3]:0;c.data[Q+3]=255*W[3]/4}l.putImageData(c,0,0);const q=i.toDataURL();h.set(I,q),p.set(k,q),u.dispatchEvent(new Event("icons"))})}const A=new Float32Array(16);function P(){const k=e.scenes[0]?.activeCamera?.getViewMatrix().m;k&&k.some(($,I)=>$!==A[I])&&(A.set(k),g=performance.now()+xp),!(v||performance.now()<g)&&(x&&z(),m.length&&(v=T(m.shift())?.finally(()=>v=null)??null))}const _=e.onBeginFrameObservable.add(P),C=t.onNeedsRedrawObservable.add(()=>{g=performance.now()+xp,x=!0}),M=e.scenes[0],b=M?.onDisposeObservable.add(()=>O());function O(){e.onBeginFrameObservable.remove(_),t.onNeedsRedrawObservable.remove(C),M?.onDisposeObservable.remove(b),r.dispose(),o.dispose()}return{iconFor(k){const $=h.get(f.get(k));return{url:$??p.get(k)??null,ready:!!$}},events:u,dispose:O}}const Dv={shape:{color:"#f2a65a"},combine:{color:"#6aa9ff"},warp:{color:"#b993f5"},modify:{color:"#5fd08f"}},Bv="/sdf-editor/op-icons/",mf=(e,t,n)=>`${Bv}${n?"small/":""}${e}${t>1?`@${t}x`:""}.png`,Kc=(e,t=!1)=>e?.startsWith("bjs")?{src:`${Bv}babylon.svg`}:{src:mf(e,1,t),srcset:`${mf(e,2,t)} 2x, ${mf(e,3,t)} 3x`},Z4={class:"outliner column no-wrap fit","data-outliner":""},J4={class:"outliner-head row items-center no-wrap"},eS={key:0,class:"text-caption text-grey-6"},tS=["aria-level","aria-selected","aria-expanded","data-id","onClick","onDblclick","onContextmenu","onDragstart","onDragover"],nS=["aria-label","onClick"],oS={key:1,class:"toggle"},aS=["src"],sS={key:1,class:"mark"},rS=["value","onBlur"],iS={key:3,class:"name ellipsis"},lS={key:4,class:"badge"},cS=["aria-label","aria-pressed","onClick"],dS=["onPointerdown"],vf=14,uS="opTranslate",fS="opRotateY",hS="opScale",Is=24,_p=8,wp=48,pS={__name:"SceneOutliner",props:{root:{type:Object,required:!0}},setup(e){const t=[{kind:"viewport",label:"Show in viewport (H hides)",on:Ey,off:Oy},{kind:"render",label:"Show when Rendered",on:Om,off:Am}],n=e,o=Rt("sdf_scene"),a=Rt("state"),s=Rt("doSelect"),r=Rt("engine",null),i=se(null),l=Rt("validateDrop"),c=Rt("global_settings"),d=Rt("viewport"),u=se(!!o.value?.root?.view);Te(()=>o.value,U=>u.value=!!U?.root?.view);const h=k0(),f=to(null),p=se(0),m=()=>p.value++;Te(o,U=>{f.value?.events.removeEventListener("icons",m),f.value?.dispose(),f.value=U&&r?.value&&!r.value.isDisposed?Q4({engine:r.value,sdf:U,march:()=>c.value.display.raymarch}):null,f.value?.events.addEventListener("icons",m)},{immediate:!0,flush:"sync"}),At(()=>f.value?.dispose());const v=U=>p.value>=0&&f.value?.iconFor(U).url,g=U=>Pr[U]?.kind??"shape",x=U=>/Smooth/.test(U)?"~":/Chamfer/.test(U)?"/":"",w=U=>Math.abs(U)>=100?U.toFixed(0):Number(U.toPrecision(2)).toString(),z=U=>{const[G]=Pr[U.op]?.args?.[0]??[];return g(U.op)==="combine"&&typeof U.args?.[G]=="number"?`${G} ${w(U.args[G])}`:""},y=U=>{const G=U.material;return g(U.op)!=="shape"||typeof G?.r!="number"?"":`rgb(${[G.r,G.g,G.b].map(K=>Math.round(K*255)).join(",")})`},T=(U,G)=>Math.abs(U-G)<1e-5,A=(U,G)=>Array.isArray(U)?U.every((K,oe)=>T(K,G[oe])):T(U,G);function P(U){if(U.op==="opTransform"){const oe=U.args.transform,Pe=[0,4,8].map(rt=>[oe[rt],oe[rt+1],oe[rt+2]]),pt=Pe.map(rt=>Math.hypot(...rt)),Zt=Pe.some((rt,Se)=>rt.some((Xe,et)=>!T(Xe/pt[Se],Se===et?1:0)));return[[12,13,14].some(rt=>!T(oe[rt],0))&&uS,Zt&&fS,pt.some(rt=>!T(rt,1))&&hS].filter(Boolean)}const G=Pr[U.op]?.defaults??{};return/^op(Translate|Rotate[XYZE]|Scale)$/.test(U.op)&&Object.entries(G).every(([oe,Pe])=>A(U.args[oe],Pe))?[]:[U.op]}const _=U=>{const G=new Map;for(const K of U.modifiers)for(const oe of P(K))(G.get(oe)??G.set(oe,{icon:oe,kind:g(K.op),titles:[]}).get(oe)).titles.push(Pr[K.op]?.title??K.op);return[...G.values()].map(K=>({...K,titles:K.titles.join(", ")}))},C=U=>U?U.name||Pr[U.op]?.title||U.def?.title||U.op:"",M=U=>!!U&&l(U.id),b=Gs(new Set),O=D(()=>{const U=[],G=(K,oe,Pe)=>{if(U.push({node:K,depth:oe,ancestors:Pe,kind:g(K.op),mark:x(K.op),badge:z(K),swatch:y(K),modifiers:_(K)}),!b.has(K.id))for(const pt of K.children)G(pt,oe+1,[...Pe,K.id])};return G(n.root,0,[]),U}),k=se(0),$=se(0);let I;Fn(()=>(I=new ResizeObserver(()=>$.value=ne.value?.clientHeight??0)).observe(ne.value)),At(()=>I?.disconnect());const X=D(()=>{const U=Math.max(0,Math.floor(k.value/Is)-_p)&-2,G=Math.min(O.value.length,Math.ceil((k.value+$.value)/Is)+_p);return{first:U,rows:O.value.slice(U,G)}}),N=D(()=>a.value.selected_shape_id),q=D(()=>new Set(a.value.selection));Te(N,U=>{const G=O.value.findIndex(oe=>oe.node.id===U)*Is,K=ne.value;G<0||!K||(G<K.scrollTop?K.scrollTop=G:G+Is>K.scrollTop+K.clientHeight&&(K.scrollTop=G+Is-K.clientHeight))});const V=()=>O.value.find(U=>U.node.id===N.value)?.node??n.root,j=se(null),W=se(null);function Q({target:U,detail:{id:G,x:K,y:oe}}){const Pe=G&&o.value.findNodeById(G)||n.root;s(Pe);const pt=U.getBoundingClientRect();yn(()=>W.value?.show({clientX:pt.left+K,clientY:pt.top+oe,target:U}))}Fn(()=>addEventListener("node-menu",Q)),At(()=>removeEventListener("node-menu",Q));const ne=se(null),ie=()=>ne.value?.focus(),ee=(U,G={})=>{G.ctrlKey||G.metaKey?R0(a.value,U.id):G.shiftKey?ib(a.value,we(U)):(ii(a.value,U.id),s(U)),ne.value?.focus()},we=U=>{const G=O.value.map(pt=>pt.node.id),K=G.indexOf(U.id),oe=G.indexOf(N.value);if(oe<0)return[U.id];const Pe=G.slice(Math.min(oe,K),Math.max(oe,K)+1);return oe>K?Pe.reverse():Pe},me=U=>q.value.has(U.id)?a.value.selected_shape_id=U.id:ee(U),J=U=>b.has(U.id)?b.delete(U.id):b.add(U.id),re=()=>{const U=j.value??V();return M(U)?U:U.parent??n.root},Be=()=>{b.delete(re().id),j.value=null,a.value.add=(a.value.add??0)+1};function Ue(U){if(!U?.parent)return;const G=o.value.duplicateNode(U.id,!0);G&&ee(G)}function Qe(U){if(!U?.parent)return;const G=U.parent.children,K=G.indexOf(U),oe=G[K+1]??G[K-1]??U.parent;o.value.removeNodeById(U.id),ee(oe)}const We=se(null);let Ae=null;const L=U=>Ae=U,le=()=>{Ae?.(),Ae=null},pe=se(""),be=U=>(pe.value=U?C(U):"",We.value=U?.id??null);function He(U,G){if(We.value!==U.id)return;We.value=null;const K=G.target.value.trim();K&&K!==C(U)&&(U.name=K),ie()}const Re=()=>a.value.group=(a.value.group??0)+1;function de(U){if(U.key.toLowerCase()==="g"&&(U.ctrlKey||U.metaKey))return U.preventDefault(),Re();if(Um(U,a.value,o.value))return;const G=V(),K=O.value.findIndex(rt=>rt.node===G),oe=rt=>O.value[K+rt]&&ee(O.value[K+rt].node),Pe=U.key,Zt={ArrowDown:()=>oe(1),ArrowUp:()=>oe(-1),ArrowRight:()=>G.children.length&&b.has(G.id)?J(G):oe(1),ArrowLeft:()=>G.children.length&&!b.has(G.id)?J(G):G.parent&&ee(G.parent),F2:()=>be(G),Delete:()=>Qe(G),x:()=>!U.shiftKey&&Qe(G),D:()=>U.shiftKey&&Ue(G),A:()=>U.shiftKey&&(j.value=null,Be())}[Pe.length===1&&U.shiftKey?Pe.toUpperCase():Pe];!Zt||U.ctrlKey||U.metaKey||U.altKey||(U.preventDefault(),Zt())}const he=se(null),ue=se(null),Ee=(U,G)=>{for(let K=U;K;K=K.parent)if(K===G)return!0;return!1};function ke(U,G){he.value=G,U.dataTransfer.effectAllowed="move",U.dataTransfer.setData("text/plain",String(G.id))}function Ce(U,G,K){const oe=(G-U.top)/U.height,Pe=M(K.node);return Pe&&oe>.25&&oe<.75?"into":K.node.parent?oe<.5?"before":"after":Pe?"into":null}function qe(U,G,K){const oe=he.value,Pe=oe&&Ce(G,K,U),pt=Pe==="into"?U.node:U.node.parent;return!Pe||!oe.parent||Ee(U.node,oe)||!M(pt)?!!(ue.value=null):(ue.value={id:U.node.id,place:Pe,node:U.node},!0)}function at(U,G){qe(G,U.currentTarget.getBoundingClientRect(),U.clientY)&&U.preventDefault()}function mt(U){U.preventDefault(),Oe()}const dt=matchMedia("(pointer: coarse)").matches;function st(U,G){const K=document.elementFromPoint(U,G)?.closest("[role=treeitem]"),oe=K&&O.value.find(Pe=>Pe.node.id===Number(K.dataset.id));oe?qe(oe,K.getBoundingClientRect(),G):ue.value=null}function fe(U,G){U.preventDefault();const K=U.currentTarget;K.setPointerCapture(U.pointerId),he.value=G.node;let oe=U.clientX,Pe=U.clientY,pt=0;const Zt=et=>{[oe,Pe]=[et.clientX,et.clientY],st(oe,Pe)},rt=()=>{const et=ne.value.getBoundingClientRect(),gt=Math.min(0,Pe-et.top-wp)||Math.max(0,Pe-et.bottom+wp);gt&&(ne.value.scrollTop+=gt*.25,st(oe,Pe)),pt=requestAnimationFrame(rt)},Se=et=>{cancelAnimationFrame(pt);for(const gt of["pointermove","pointerup","pointercancel"])K.removeEventListener(gt,Xe[gt]);et.type==="pointerup"?Oe():he.value=ue.value=null},Xe={pointermove:Zt,pointerup:Se,pointercancel:Se};for(const[et,gt]of Object.entries(Xe))K.addEventListener(et,gt);pt=requestAnimationFrame(rt)}function Oe(){const U=he.value,G=ue.value;if(he.value=ue.value=null,!U||!G)return;const K=G.place==="into"?G.node:G.node.parent;let oe=G.place==="into"?K.children.length:K.children.indexOf(G.node)+(G.place==="after"?1:0);U.parent===K&&K.children.indexOf(U)<oe&&oe--,b.delete(K.id),o.value.moveNode(U.id,K.id,oe),ee(U)}const De=(U,G)=>{const K=U?.parent?.children??[],oe=K.indexOf(U)+G;return K.includes(U)&&oe>=0&&oe<K.length};function Ze(U,G){De(U,G)&&(o.value.moveNode(U.id,U.parent.id,U.parent.children.indexOf(U)+G),ee(U))}const ct=U=>M(U?.parent?.parent);function Tt(U){if(!ct(U))return;const G=U.parent,K=G.parent;o.value.moveNode(U.id,K.id,K.children.indexOf(G)+1),ee(U)}const Nt=[{label:"Scene JSON at node",text:U=>JSON.stringify(U.serialize(!0),null,"  ")},{label:"Shadertoy (GLSL)",text:U=>ep(U,"shadertoy",r?.value)},{label:"compute.toys (WGSL)",text:U=>ep(U,"computetoys",r?.value)}];function ht(U){try{S0(U.text(j.value??V())).then(()=>h.notify({message:`Copied ${U.label}`}),()=>{})}catch(G){h.notify({type:"negative",message:`Cannot export: ${G.message}`})}}return(U,G)=>(F(),te("div",Z4,[B("div",J4,[G[27]||(G[27]=B("span",{class:"col text-caption"},"Scene",-1)),S(Ne,{flat:"",dense:"",round:"",size:"sm",icon:"mdi-plus","aria-label":"Add",onClick:Be},{default:E(()=>[S(Ke,null,{default:E(()=>[Z("Add to "+ye(C(re()))+" (Shift A)",1)]),_:1})]),_:1})]),B("div",{class:"row-item camera-row",role:"button",tabindex:"0",onClick:G[4]||(G[4]=K=>H(d).defaultView?.go()),onContextmenu:G[5]||(G[5]=gn(()=>{},["prevent"]))},[G[31]||(G[31]=B("span",{class:"toggle"},null,-1)),S(H(sb),{size:14,class:"camera-icon"}),G[32]||(G[32]=B("span",{class:"col name"},"Camera",-1)),u.value?Ie("",!0):(F(),te("span",eS,"no default view")),S(Ke,{delay:600},{default:E(()=>[Z(ye(u.value?"Click to view from the default view":"Right-click to set the default view"),1)]),_:1}),S(ta,{"context-menu":"","touch-position":"",onBeforeShow:G[3]||(G[3]=K=>u.value=H(d).defaultView?.has())},{default:E(()=>[S(Ks,{dense:"",dark:"",style:{"min-width":"180px"}},{default:E(()=>[je((F(),xe(kt,{clickable:"",onClick:G[0]||(G[0]=K=>{H(d).defaultView.set(),u.value=!0})},{default:E(()=>[S($e,null,{default:E(()=>G[28]||(G[28]=[Z("Set Default View")])),_:1})]),_:1})),[[ut]]),je((F(),xe(kt,{clickable:"",disable:!u.value,onClick:G[1]||(G[1]=K=>H(d).defaultView.go())},{default:E(()=>[S($e,null,{default:E(()=>G[29]||(G[29]=[Z("View from Default")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"",disable:!u.value,onClick:G[2]||(G[2]=K=>{H(d).defaultView.clear(),u.value=!1})},{default:E(()=>[S($e,null,{default:E(()=>G[30]||(G[30]=[Z("Clear Default View")])),_:1})]),_:1},8,["disable"])),[[ut]])]),_:1})]),_:1})],32),B("div",{ref_key:"list",ref:ne,class:"outliner-rows col",role:"tree","aria-label":"Scene",tabindex:"0",onKeydown:de,onScroll:G[15]||(G[15]=K=>k.value=ne.value.scrollTop)},[B("div",{style:sn({height:`${O.value.length*Is}px`})},[B("div",{style:sn({transform:`translateY(${X.value.first*Is}px)`})},[(F(!0),te(Ve,null,ot(X.value.rows,K=>(F(),te("div",{key:K.node.id,role:"treeitem",class:xt(["row-item",{selected:q.value.has(K.node.id),active:K.node.id===N.value,dragging:he.value===K.node,[`drop-${ue.value?.place}`]:ue.value?.id===K.node.id}]),"aria-level":K.depth+1,"aria-selected":q.value.has(K.node.id),"aria-expanded":K.node.children.length?!b.has(K.node.id):void 0,"data-id":K.node.id,style:sn({paddingLeft:`${K.depth*vf+2}px`,"--drop-indent":`${K.depth*vf+20}px`}),draggable:"true",onClick:oe=>ee(K.node,oe),onDblclick:oe=>be(K.node),onContextmenu:oe=>me(K.node),onDragstart:oe=>ke(oe,K.node),onDragover:oe=>at(oe,K),onDragend:G[13]||(G[13]=oe=>ue.value=null),onDrop:G[14]||(G[14]=oe=>mt(oe))},[(F(!0),te(Ve,null,ot(K.ancestors,(oe,Pe)=>(F(),te("span",{key:Pe,class:xt(["guide",{tinted:oe===N.value}]),style:sn({left:`${Pe*vf+10}px`})},null,6))),128)),K.node.children.length?(F(),te("button",{key:0,type:"button",class:"toggle","aria-label":b.has(K.node.id)?"Open":"Close",onClick:gn(oe=>J(K.node),["stop"])},[S(Hn,{name:"mdi-menu-right",class:xt({open:!b.has(K.node.id)})},null,8,["class"])],8,nS)):(F(),te("span",oS)),B("span",{class:"type",style:sn({color:H(Dv)[K.kind]?.color})},[v(K.node.id)?(F(),te("img",{key:0,class:"thumb",src:v(K.node.id),alt:""},null,8,aS)):Ie("",!0),B("img",ei({class:"op",ref_for:!0},H(Kc)(K.node.op,!0),{alt:"",draggable:"false"}),null,16),K.mark?(F(),te("span",sS,ye(K.mark),1)):Ie("",!0)],4),We.value===K.node.id?(F(),te("input",{key:2,class:"rename",value:pe.value,onInput:G[6]||(G[6]=oe=>pe.value=oe.target.value),"aria-label":"Name",onVnodeMounted:G[7]||(G[7]=({el:oe})=>(oe.focus(),oe.select())),onClick:G[8]||(G[8]=gn(()=>{},["stop"])),onKeydown:[G[9]||(G[9]=gn(()=>{},["stop"])),G[10]||(G[10]=Ls(oe=>oe.target.blur(),["enter"])),G[11]||(G[11]=Ls(oe=>We.value=null,["esc"]))],onBlur:oe=>He(K.node,oe)},null,40,rS)):(F(),te("span",iS,ye(C(K.node)),1)),(F(!0),te(Ve,null,ot(K.modifiers,oe=>(F(),te("span",{key:oe.icon,class:"modifier"},[B("img",ei({class:"op",ref_for:!0},H(Kc)(oe.icon,!0),{alt:"",draggable:"false"}),null,16),S(Ke,null,{default:E(()=>[Z(ye(oe.titles),1)]),_:2},1024)]))),128)),G[33]||(G[33]=B("span",{class:"col"},null,-1)),K.badge?(F(),te("span",lS,ye(K.badge),1)):Ie("",!0),K.swatch?(F(),te("span",{key:5,class:"swatch",style:sn({background:K.swatch})},null,4)):Ie("",!0),K.node.parent?(F(),te(Ve,{key:6},ot(t,oe=>B("button",{key:oe.kind,type:"button",class:xt(["visibility",{off:K.node.hidden?.[oe.kind]}]),"aria-label":oe.label,"aria-pressed":!K.node.hidden?.[oe.kind],onClick:gn(Pe=>K.node.setHidden(oe.kind,!K.node.hidden?.[oe.kind]),["stop"])},[(F(),xe(Bo(K.node.hidden?.[oe.kind]?oe.off:oe.on),{size:13})),S(Ke,null,{default:E(()=>[Z(ye(oe.label),1)]),_:2},1024)],10,cS)),64)):Ie("",!0),H(dt)&&K.node.parent?(F(),te("span",{key:7,class:"grip","aria-label":"Drag to move",onPointerdown:oe=>fe(oe,K),onClick:G[12]||(G[12]=gn(()=>{},["stop"]))},[S(Hn,{name:"mdi-drag-horizontal-variant"})],40,dS)):Ie("",!0)],46,tS))),128))],4)],4)],544),S(ta,{ref_key:"nodeMenu",ref:W,"context-menu":"","touch-position":"",target:U.$refs.list,onBeforeShow:G[24]||(G[24]=K=>j.value=V()),onHide:G[25]||(G[25]=K=>le())},{default:E(()=>[S(Ks,{dense:"",style:{"min-width":"220px"}},{default:E(()=>[je((F(),xe(kt,{clickable:"",disable:!M(j.value),onClick:Be},{default:E(()=>[S($e,null,{default:E(()=>G[34]||(G[34]=[Z("Add")])),_:1}),S($e,{side:""},{default:E(()=>G[35]||(G[35]=[Z("Shift A")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"",disable:!j.value?.parent,onClick:G[16]||(G[16]=K=>H(a).modify=(H(a).modify??0)+1)},{default:E(()=>[S($e,null,{default:E(()=>G[36]||(G[36]=[Z("Add Modifier…")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"",disable:!j.value?.parent,onClick:Re},{default:E(()=>[S($e,null,{default:E(()=>G[37]||(G[37]=[Z("Group…")])),_:1}),S($e,{side:""},{default:E(()=>G[38]||(G[38]=[Z("Ctrl G")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"",disable:!j.value?.parent,onClick:G[17]||(G[17]=K=>Ue(j.value))},{default:E(()=>[S($e,null,{default:E(()=>G[39]||(G[39]=[Z("Duplicate")])),_:1}),S($e,{side:""},{default:E(()=>G[40]||(G[40]=[Z("Shift D")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"",onClick:G[18]||(G[18]=K=>L(()=>be(j.value)))},{default:E(()=>[S($e,null,{default:E(()=>G[41]||(G[41]=[Z("Rename")])),_:1}),S($e,{side:""},{default:E(()=>G[42]||(G[42]=[Z("F2")])),_:1})]),_:1})),[[ut]]),je((F(),xe(kt,{clickable:"",disable:!j.value?.parent,onClick:G[19]||(G[19]=K=>Qe(j.value))},{default:E(()=>[S($e,null,{default:E(()=>G[43]||(G[43]=[Z("Delete")])),_:1}),S($e,{side:""},{default:E(()=>G[44]||(G[44]=[Z("X")])),_:1})]),_:1},8,["disable"])),[[ut]]),S(Ca),je((F(),xe(kt,{clickable:"",disable:!De(j.value,-1),onClick:G[20]||(G[20]=K=>Ze(j.value,-1))},{default:E(()=>[S($e,null,{default:E(()=>G[45]||(G[45]=[Z("Move Up")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"",disable:!De(j.value,1),onClick:G[21]||(G[21]=K=>Ze(j.value,1))},{default:E(()=>[S($e,null,{default:E(()=>G[46]||(G[46]=[Z("Move Down")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"",disable:!ct(j.value),onClick:G[22]||(G[22]=K=>Tt(j.value))},{default:E(()=>[S($e,null,{default:E(()=>[Z("Move Out of "+ye(C(j.value?.parent)),1)]),_:1})]),_:1},8,["disable"])),[[ut]]),S(Ca),je((F(),xe(kt,{clickable:"",onClick:G[23]||(G[23]=K=>i.value=j.value)},{default:E(()=>[S($e,null,{default:E(()=>G[47]||(G[47]=[Z("Export code…")])),_:1})]),_:1})),[[ut]]),S(kt,{clickable:""},{default:E(()=>[S($e,null,{default:E(()=>G[48]||(G[48]=[Z("Copy as")])),_:1}),S($e,{side:""},{default:E(()=>[S(Hn,{name:"mdi-chevron-right"})]),_:1}),S(ta,{anchor:"top end",self:"top start"},{default:E(()=>[S(Ks,{dense:""},{default:E(()=>[(F(),te(Ve,null,ot(Nt,K=>je(S(kt,{key:K.label,clickable:"",onClick:oe=>ht(K)},{default:E(()=>[S($e,null,{default:E(()=>[Z(ye(K.label),1)]),_:2},1024)]),_:2},1032,["onClick"]),[[ut]])),64))]),_:1})]),_:1})]),_:1})]),_:1})]),_:1},8,["target"]),S(wv,{node:i.value,onClose:G[26]||(G[26]=K=>i.value=null)},null,8,["node"])]))}},mS=zt(pS,[["__scopeId","data-v-b77e9a2f"]]);function Po(e,t,n){return n<=t?t:Math.min(n,Math.max(t,e))}const Sp="q-slider__marker-labels",vS=e=>({value:e}),gS=({marker:e})=>ae("div",{key:e.value,style:e.style,class:e.classes},e.label),Fv=[34,37,40,33,39,38],yS={...Kn,...Rl,min:{type:Number,default:0},max:{type:Number,default:100},innerMin:Number,innerMax:Number,step:{type:Number,default:1,validator:e=>e>=0},snap:Boolean,vertical:Boolean,reverse:Boolean,color:String,markerLabelsClass:String,label:Boolean,labelColor:String,labelTextColor:String,labelAlways:Boolean,switchLabelSide:Boolean,markers:[Boolean,Number],markerLabels:[Boolean,Array,Object,Function],switchMarkerLabelsSide:Boolean,trackImg:String,trackColor:String,innerTrackImg:String,innerTrackColor:String,selectionColor:String,selectionImg:String,thumbSize:{type:String,default:"20px"},trackSize:{type:String,default:"4px"},disable:Boolean,readonly:Boolean,dense:Boolean,tabindex:[String,Number],thumbColor:String,thumbPath:{type:String,default:"M 4, 10 a 6,6 0 1,0 12,0 a 6,6 0 1,0 -12,0"}},bS=["pan","update:modelValue","change"];function xS({updateValue:e,updatePosition:t,getDragging:n,formAttrs:o}){const{props:a,emit:s,slots:r,proxy:{$q:i}}=wt(),l=Yn(a,i),c=sd(o),d=se(!1),u=se(!1),h=se(!1),f=se(!1),p=D(()=>a.vertical===!0?"--v":"--h"),m=D(()=>"-"+(a.switchLabelSide===!0?"switched":"standard")),v=D(()=>a.vertical===!0?a.reverse===!0:a.reverse!==(i.lang.rtl===!0)),g=D(()=>isNaN(a.innerMin)===!0||a.innerMin<a.min?a.min:a.innerMin),x=D(()=>isNaN(a.innerMax)===!0||a.innerMax>a.max?a.max:a.innerMax),w=D(()=>a.disable!==!0&&a.readonly!==!0&&g.value<x.value),z=D(()=>{if(a.step===0)return Oe=>Oe;const fe=(String(a.step).trim().split(".")[1]||"").length;return Oe=>parseFloat(Oe.toFixed(fe))}),y=D(()=>a.step===0?1:a.step),T=D(()=>w.value===!0?a.tabindex||0:-1),A=D(()=>a.max-a.min),P=D(()=>x.value-g.value),_=D(()=>Be(g.value)),C=D(()=>Be(x.value)),M=D(()=>a.vertical===!0?v.value===!0?"bottom":"top":v.value===!0?"right":"left"),b=D(()=>a.vertical===!0?"height":"width"),O=D(()=>a.vertical===!0?"width":"height"),k=D(()=>a.vertical===!0?"vertical":"horizontal"),$=D(()=>{const fe={role:"slider","aria-valuemin":g.value,"aria-valuemax":x.value,"aria-orientation":k.value,"data-step":a.step};return a.disable===!0?fe["aria-disabled"]="true":a.readonly===!0&&(fe["aria-readonly"]="true"),fe}),I=D(()=>`q-slider q-slider${p.value} q-slider--${d.value===!0?"":"in"}active inline no-wrap `+(a.vertical===!0?"row":"column")+(a.disable===!0?" disabled":" q-slider--enabled"+(w.value===!0?" q-slider--editable":""))+(h.value==="both"?" q-slider--focus":"")+(a.label||a.labelAlways===!0?" q-slider--label":"")+(a.labelAlways===!0?" q-slider--label-always":"")+(l.value===!0?" q-slider--dark":"")+(a.dense===!0?" q-slider--dense q-slider--dense"+p.value:""));function X(fe){const Oe="q-slider__"+fe;return`${Oe} ${Oe}${p.value} ${Oe}${p.value}${m.value}`}function N(fe){const Oe="q-slider__"+fe;return`${Oe} ${Oe}${p.value}`}const q=D(()=>{const fe=a.selectionColor||a.color;return"q-slider__selection absolute"+(fe!==void 0?` text-${fe}`:"")}),V=D(()=>N("markers")+" absolute overflow-hidden"),j=D(()=>N("track-container")),W=D(()=>X("pin")),Q=D(()=>X("label")),ne=D(()=>X("text-container")),ie=D(()=>X("marker-labels-container")+(a.markerLabelsClass!==void 0?` ${a.markerLabelsClass}`:"")),ee=D(()=>"q-slider__track relative-position no-outline"+(a.trackColor!==void 0?` bg-${a.trackColor}`:"")),we=D(()=>{const fe={[O.value]:a.trackSize};return a.trackImg!==void 0&&(fe.backgroundImage=`url(${a.trackImg}) !important`),fe}),me=D(()=>"q-slider__inner absolute"+(a.innerTrackColor!==void 0?` bg-${a.innerTrackColor}`:"")),J=D(()=>{const fe=C.value-_.value,Oe={[M.value]:`${100*_.value}%`,[b.value]:fe===0?"2px":`${100*fe}%`};return a.innerTrackImg!==void 0&&(Oe.backgroundImage=`url(${a.innerTrackImg}) !important`),Oe});function re(fe){const{min:Oe,max:De,step:Ze}=a;let ct=Oe+fe*(De-Oe);if(Ze>0){const Tt=(ct-g.value)%Ze;ct+=(Math.abs(Tt)>=Ze/2?(Tt<0?-1:1)*Ze:0)-Tt}return ct=z.value(ct),Po(ct,g.value,x.value)}function Be(fe){return A.value===0?0:(fe-a.min)/A.value}function Ue(fe,Oe){const De=er(fe),Ze=a.vertical===!0?Po((De.top-Oe.top)/Oe.height,0,1):Po((De.left-Oe.left)/Oe.width,0,1);return Po(v.value===!0?1-Ze:Ze,_.value,C.value)}const Qe=D(()=>vg(a.markers)===!0?a.markers:y.value),We=D(()=>{const fe=[],Oe=Qe.value,De=a.max;let Ze=a.min;do fe.push(Ze),Ze+=Oe;while(Ze<De);return fe.push(De),fe}),Ae=D(()=>{const fe=` ${Sp}${p.value}-`;return Sp+`${fe}${a.switchMarkerLabelsSide===!0?"switched":"standard"}${fe}${v.value===!0?"rtl":"ltr"}`}),L=D(()=>a.markerLabels===!1?null:be(a.markerLabels).map((fe,Oe)=>({index:Oe,value:fe.value,label:fe.label||fe.value,classes:Ae.value+(fe.classes!==void 0?" "+fe.classes:""),style:{...He(fe.value),...fe.style||{}}}))),le=D(()=>({markerList:L.value,markerMap:Re.value,classes:Ae.value,getStyle:He})),pe=D(()=>{const fe=P.value===0?"2px":100*Qe.value/P.value;return{...J.value,backgroundSize:a.vertical===!0?`2px ${fe}%`:`${fe}% 2px`}});function be(fe){if(fe===!1)return null;if(fe===!0)return We.value.map(vS);if(typeof fe=="function")return We.value.map(De=>{const Ze=fe(De);return gc(Ze)===!0?{...Ze,value:De}:{value:De,label:Ze}});const Oe=({value:De})=>De>=a.min&&De<=a.max;return Array.isArray(fe)===!0?fe.map(De=>gc(De)===!0?De:{value:De}).filter(Oe):Object.keys(fe).map(De=>{const Ze=fe[De],ct=Number(De);return gc(Ze)===!0?{...Ze,value:ct}:{value:ct,label:Ze}}).filter(Oe)}function He(fe){return{[M.value]:`${100*(fe-a.min)/A.value}%`}}const Re=D(()=>{if(a.markerLabels===!1)return null;const fe={};return L.value.forEach(Oe=>{fe[Oe.value]=Oe}),fe});function de(){if(r["marker-label-group"]!==void 0)return r["marker-label-group"](le.value);const fe=r["marker-label"]||gS;return L.value.map(Oe=>fe({marker:Oe,...le.value}))}const he=D(()=>[[Gc,ue,void 0,{[k.value]:!0,prevent:!0,stop:!0,mouse:!0,mouseAllDir:!0}]]);function ue(fe){fe.isFinal===!0?(f.value!==void 0&&(t(fe.evt),fe.touch===!0&&e(!0),f.value=void 0,s("pan","end")),d.value=!1,h.value=!1):fe.isFirst===!0?(f.value=n(fe.evt),t(fe.evt),e(),d.value=!0,s("pan","start")):(t(fe.evt),e())}function Ee(){h.value=!1}function ke(fe){t(fe,n(fe)),e(),u.value=!0,d.value=!0,document.addEventListener("mouseup",Ce,!0)}function Ce(){u.value=!1,d.value=!1,e(!0),Ee(),document.removeEventListener("mouseup",Ce,!0)}function qe(fe){t(fe,n(fe)),e(!0)}function at(fe){Fv.includes(fe.keyCode)&&e(!0)}function mt(fe){if(a.vertical===!0)return null;const Oe=i.lang.rtl!==a.reverse?1-fe:fe;return{transform:`translateX(calc(${2*Oe-1} * ${a.thumbSize} / 2 + ${50-100*Oe}%))`}}function dt(fe){const Oe=D(()=>u.value===!1&&(h.value===fe.focusValue||h.value==="both")?" q-slider--focus":""),De=D(()=>`q-slider__thumb q-slider__thumb${p.value} q-slider__thumb${p.value}-${v.value===!0?"rtl":"ltr"} absolute non-selectable`+Oe.value+(fe.thumbColor.value!==void 0?` text-${fe.thumbColor.value}`:"")),Ze=D(()=>({width:a.thumbSize,height:a.thumbSize,[M.value]:`${100*fe.ratio.value}%`,zIndex:h.value===fe.focusValue?2:void 0})),ct=D(()=>fe.labelColor.value!==void 0?` text-${fe.labelColor.value}`:""),Tt=D(()=>mt(fe.ratio.value)),Nt=D(()=>"q-slider__text"+(fe.labelTextColor.value!==void 0?` text-${fe.labelTextColor.value}`:""));return()=>{const ht=[ae("svg",{class:"q-slider__thumb-shape absolute-full",viewBox:"0 0 20 20","aria-hidden":"true"},[ae("path",{d:a.thumbPath})]),ae("div",{class:"q-slider__focus-ring fit"})];return(a.label===!0||a.labelAlways===!0)&&(ht.push(ae("div",{class:W.value+" absolute fit no-pointer-events"+ct.value},[ae("div",{class:Q.value,style:{minWidth:a.thumbSize}},[ae("div",{class:ne.value,style:Tt.value},[ae("span",{class:Nt.value},fe.label.value)])])])),a.name!==void 0&&a.disable!==!0&&c(ht,"push")),ae("div",{class:De.value,style:Ze.value,...fe.getNodeData()},ht)}}function st(fe,Oe,De,Ze){const ct=[];a.innerTrackColor!=="transparent"&&ct.push(ae("div",{key:"inner",class:me.value,style:J.value})),a.selectionColor!=="transparent"&&ct.push(ae("div",{key:"selection",class:q.value,style:fe.value})),a.markers!==!1&&ct.push(ae("div",{key:"marker",class:V.value,style:pe.value})),Ze(ct);const Tt=[l0("div",{key:"trackC",class:j.value,tabindex:Oe.value,...De.value},[ae("div",{class:ee.value,style:we.value},ct)],"slide",w.value,()=>he.value)];if(a.markerLabels!==!1){const Nt=a.switchMarkerLabelsSide===!0?"unshift":"push";Tt[Nt](ae("div",{key:"markerL",class:ie.value},de()))}return Tt}return At(()=>{document.removeEventListener("mouseup",Ce,!0)}),{state:{active:d,focus:h,preventFocus:u,dragging:f,editable:w,classes:I,tabindex:T,attributes:$,roundValueFn:z,keyStep:y,trackLen:A,innerMin:g,innerMinRatio:_,innerMax:x,innerMaxRatio:C,positionProp:M,sizeProp:b,isReversed:v},methods:{onActivate:ke,onMobileClick:qe,onBlur:Ee,onKeyup:at,getContent:st,getThumbRenderFn:dt,convertRatioToModel:re,convertModelToRatio:Be,getDraggingRatio:Ue}}}const _S=()=>({}),Nv=Ot({name:"QSlider",props:{...yS,modelValue:{required:!0,default:null,validator:e=>typeof e=="number"||e===null},labelValue:[String,Number]},emits:bS,setup(e,{emit:t}){const{proxy:{$q:n}}=wt(),{state:o,methods:a}=xS({updateValue:p,updatePosition:v,getDragging:m,formAttrs:X2(e)}),s=se(null),r=se(0),i=se(0);function l(){i.value=e.modelValue===null?o.innerMin.value:Po(e.modelValue,o.innerMin.value,o.innerMax.value)}Te(()=>`${e.modelValue}|${o.innerMin.value}|${o.innerMax.value}`,l),l();const c=D(()=>a.convertModelToRatio(i.value)),d=D(()=>o.active.value===!0?r.value:c.value),u=D(()=>{const w={[o.positionProp.value]:`${100*o.innerMinRatio.value}%`,[o.sizeProp.value]:`${100*(d.value-o.innerMinRatio.value)}%`};return e.selectionImg!==void 0&&(w.backgroundImage=`url(${e.selectionImg}) !important`),w}),h=a.getThumbRenderFn({focusValue:!0,getNodeData:_S,ratio:d,label:D(()=>e.labelValue!==void 0?e.labelValue:i.value),thumbColor:D(()=>e.thumbColor||e.color),labelColor:D(()=>e.labelColor),labelTextColor:D(()=>e.labelTextColor)}),f=D(()=>o.editable.value!==!0?{}:n.platform.is.mobile===!0?{onClick:a.onMobileClick}:{onMousedown:a.onActivate,onFocus:g,onBlur:a.onBlur,onKeydown:x,onKeyup:a.onKeyup});function p(w){i.value!==e.modelValue&&t("update:modelValue",i.value),w===!0&&t("change",i.value)}function m(){return s.value.getBoundingClientRect()}function v(w,z=o.dragging.value){const y=a.getDraggingRatio(w,z);i.value=a.convertRatioToModel(y),r.value=e.snap!==!0||e.step===0?y:a.convertModelToRatio(i.value)}function g(){o.focus.value=!0}function x(w){if(Fv.includes(w.keyCode)===!1)return;$n(w);const z=([34,33].includes(w.keyCode)?10:1)*o.keyStep.value,y=([34,37,40].includes(w.keyCode)?-1:1)*(o.isReversed.value===!0?-1:1)*(e.vertical===!0?-1:1)*z;i.value=Po(o.roundValueFn.value(i.value+y),o.innerMin.value,o.innerMax.value),p()}return()=>{const w=a.getContent(u,o.tabindex,f,z=>{z.push(h())});return ae("div",{ref:s,class:o.classes.value+(e.modelValue===null?" q-slider--no-value":""),...o.attributes.value,"aria-valuenow":e.modelValue},w)}}}),wS={class:"matrix-editor q-pa-sm bg-grey-9"},SS={key:1,class:"matrix-row row no-wrap items-center"},gf={__name:"VectorOrScalarEditor",props:{modelValue:{type:[Number,Array],required:!0},wgslType:{type:String,default:""},defaultValue:{type:[Number,Array],default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,o=t,a=D(()=>Array.isArray(n.modelValue)?n.modelValue:[n.modelValue]),s=D(()=>Array.isArray(n.modelValue)),r=D(()=>{const x=n.wgslType.trim();let w;return w=/^mat(\d+)x(\d+)<.*>$/.exec(x),w?{cols:parseInt(w[1],10),rows:parseInt(w[2],10)}:(w=/^matrix<[^,]+,\s*(\d+),\s*(\d+)>$/.exec(x),w?{cols:parseInt(w[1],10),rows:parseInt(w[2],10)}:null)}),i=D(()=>r.value&&s.value&&r.value.cols>1?r.value.cols:0),l=D(()=>{if(!i.value)return[];const x=[],w=a.value;for(let z=0;z<w.length;z+=i.value)x.push(w.slice(z,z+i.value));return x});function c(x,w,z){const y=x===0&&w===0,T=i.value?x===l.value.length-1&&w===z-1:x===0&&w===z-1;return{"rounded-left":y,"rounded-right":T}}function d(x,w){const z=parseFloat(w),y=isNaN(z)?0:z;s.value?o("update:modelValue",n.modelValue.map((T,A)=>A===x?y:T)):o("update:modelValue",y)}function u(x,w){d(x,w)}const h=x=>String(Math.round(Number(x)*1e3)/1e3),f=x=>a.value.length>1&&x<3?`axis-${"xyz"[x]}`:"";function p(x,w){if(w.button!==0||document.activeElement===w.target)return;const z=Number(a.value[x])||0,y=Math.max(Math.abs(z),1)*.005;let T=!1;w.preventDefault();const A=_=>{const C=_.clientX-w.clientX;if(!T&&Math.abs(C)<3)return;T=!0,document.body.style.cursor="ew-resize";const M=z+C*y*(_.shiftKey?.1:1);d(x,_.ctrlKey?Math.round(M):Math.round(M*1e3)/1e3)},P=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",P),document.body.style.cursor="",T||(w.target.focus(),w.target.select?.())};window.addEventListener("pointermove",A),window.addEventListener("pointerup",P)}function m(x,w){if(!w.ctrlKey)return;w.preventDefault();const z=w.deltaY<0?1:-1,y=w.shiftKey?.1:1,T=Number(a.value[x])||0;d(x,T+z*y)}const v=se(null);function g(x){if(x.key!=="Backspace"||v.value===null||n.defaultValue===null||document.activeElement?.closest?.("input, textarea"))return;x.preventDefault();const w=Array.isArray(n.defaultValue)?n.defaultValue[v.value]:n.defaultValue;d(v.value,w)}return window.addEventListener("keydown",g),At(()=>window.removeEventListener("keydown",g)),(x,w)=>(F(),te("div",wS,[s.value&&i.value>1?(F(!0),te(Ve,{key:0},ot(l.value,(z,y)=>(F(),te("div",{class:"matrix-row row no-wrap items-center q-mb-xs",key:y},[(F(!0),te(Ve,null,ot(z,(T,A)=>(F(),xe(or,{key:`r${y}c${A}`,dense:"",dark:"",outlined:"",class:xt(["vector-cell",c(y,A,z.length)]),"input-class":"vose-text-input-centered","model-value":h(T),"onUpdate:modelValue":P=>u(y*i.value+A,P),onWheel:P=>m(y*i.value+A,P),onPointerdown:P=>p(y*i.value+A,P),onPointerenter:P=>v.value=y*i.value+A,onPointerleave:w[0]||(w[0]=P=>v.value=null)},null,8,["model-value","onUpdate:modelValue","onWheel","onPointerdown","onPointerenter","class"]))),128))]))),128)):(F(),te("div",SS,[(F(!0),te(Ve,null,ot(a.value,(z,y)=>(F(),xe(or,{key:y,dense:"",dark:"",outlined:"",class:xt(["vector-cell",[c(0,y,a.value.length),f(y)]]),"input-class":"vose-text-input-centered","model-value":h(z),"onUpdate:modelValue":T=>u(y,T),onWheel:T=>m(y,T),onPointerdown:T=>p(y,T),onPointerenter:T=>v.value=y,onPointerleave:w[1]||(w[1]=T=>v.value=null)},null,8,["model-value","onUpdate:modelValue","onWheel","onPointerdown","onPointerenter","class"]))),128))]))]))}},Ns=180/Math.PI,kS={r:"Radius",R:"Ring radius",h:"Height",b:"Half size",k:"Blend",s:"Scale",t:"Offset",a:"Angle",e:"Thickness",n:"Normal",c:"Spacing",d:"Thickness",sincos:"Angle",r1:"Bottom radius",r2:"Top radius",ra:"Bottom radius",rb:"Top radius",le:"Length",re:"Edge radius",lim:"Count",thickness:"Thickness",z:"Depth",o:"Offset",A:"Point A",B:"Point B",C:"Point C",transform:"Transform"},zS={sdEllipsoid:{r:"Radii"},sdTorus:{r:"Tube radius"},sdCappedTorus:{r:"Tube radius"},sdLink:{r:"Tube radius"},sdCapsule:{a:"Start",b:"End"},sdCylinder:{a:"Start",b:"End"},sdCappedCone:{a:"Start",b:"End"},sdRoundCone:{a:"Start",b:"End",r1:"Start radius",r2:"End radius"},sdHexPrism:{h:"Size"},sdTriPrism:{h:"Size"},sdInfiniteCylinder:{c:"Centre and radius"},sdBoxFrame:{e:"Frame thickness"},opRotateE:{e:"Axis"},opElongate:{h:"Stretch"},opElongateCorrect:{h:"Stretch"},udTriangle:{a:"Point A",b:"Point B",c:"Point C"}},TS=new Set(["opRotateX","opRotateY","opRotateZ","opRotateE","opTwist"]),yf={show:e=>e,store:e=>e};function MS(e,t,n=""){const o=zS[e]?.[t]??kS[t]??t;return n.startsWith("mat4")?{label:o,kind:"transform",show:AS,store:RS}:t==="sincos"?{label:o,kind:"angle",show:([a,s])=>Math.round(Math.atan2(a,s)*Ns*100)/100,store:a=>[Math.sin(a/Ns),Math.cos(a/Ns)]}:t==="a"&&TS.has(e)?{label:o,kind:"angle",show:a=>Math.round(a*Ns*100)/100,store:a=>a/Ns}:t==="k"?{label:o,kind:"blend",...yf}:t==="lim"?{label:o,kind:"count",...yf}:{label:o,kind:n.startsWith("vec")?"vector":"number",...yf}}function CS([e,t,n]){const[o,a,s,r,i,l]=[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)],c=[s*i+r*a*l,-s*l+r*a*i,r*o,o*l,o*i,-a,-r*i+s*a*l,r*l+s*a*i,s*o];return[c[0],c[3],c[6],0,c[1],c[4],c[7],0,c[2],c[5],c[8],0,0,0,0,1]}function RS({position:e,rotation:t,scale:n}){const a=CS(t.map(s=>s/Ns)).map((s,r)=>r<12&&r%4<3?s*n[Math.floor(r/4)]:s);return a[12]=e[0],a[13]=e[1],a[14]=e[2],Gv(a)}function AS(e){const t=Gv(e),n=[0,1,2].map(l=>Math.hypot(t[4*l],t[4*l+1],t[4*l+2])),o=[0,1,2].map(l=>[0,1,2].map(c=>t[4*l+c]/(n[l]||1))),a=Math.asin(Math.max(-1,Math.min(1,-o[2][1]))),s=Math.atan2(o[2][0],o[2][2]),r=Math.atan2(o[0][1],o[1][1]),i=l=>Math.round(l*1e3)/1e3;return{position:[t[12],t[13],t[14]].map(i),rotation:[a,s,r].map(l=>i(l*Ns)),scale:n.map(i)}}function Gv(e){const t=new Array(16);t[0]=e[5]*e[10]*e[15]-e[5]*e[11]*e[14]-e[9]*e[6]*e[15]+e[9]*e[7]*e[14]+e[13]*e[6]*e[11]-e[13]*e[7]*e[10],t[4]=-e[4]*e[10]*e[15]+e[4]*e[11]*e[14]+e[8]*e[6]*e[15]-e[8]*e[7]*e[14]-e[12]*e[6]*e[11]+e[12]*e[7]*e[10],t[8]=e[4]*e[9]*e[15]-e[4]*e[11]*e[13]-e[8]*e[5]*e[15]+e[8]*e[7]*e[13]+e[12]*e[5]*e[11]-e[12]*e[7]*e[9],t[12]=-e[4]*e[9]*e[14]+e[4]*e[10]*e[13]+e[8]*e[5]*e[14]-e[8]*e[6]*e[13]-e[12]*e[5]*e[10]+e[12]*e[6]*e[9],t[1]=-e[1]*e[10]*e[15]+e[1]*e[11]*e[14]+e[9]*e[2]*e[15]-e[9]*e[3]*e[14]-e[13]*e[2]*e[11]+e[13]*e[3]*e[10],t[5]=e[0]*e[10]*e[15]-e[0]*e[11]*e[14]-e[8]*e[2]*e[15]+e[8]*e[3]*e[14]+e[12]*e[2]*e[11]-e[12]*e[3]*e[10],t[9]=-e[0]*e[9]*e[15]+e[0]*e[11]*e[13]+e[8]*e[1]*e[15]-e[8]*e[3]*e[13]-e[12]*e[1]*e[11]+e[12]*e[3]*e[9],t[13]=e[0]*e[9]*e[14]-e[0]*e[10]*e[13]-e[8]*e[1]*e[14]+e[8]*e[2]*e[13]+e[12]*e[1]*e[10]-e[12]*e[2]*e[9],t[2]=e[1]*e[6]*e[15]-e[1]*e[7]*e[14]-e[5]*e[2]*e[15]+e[5]*e[3]*e[14]+e[13]*e[2]*e[7]-e[13]*e[3]*e[6],t[6]=-e[0]*e[6]*e[15]+e[0]*e[7]*e[14]+e[4]*e[2]*e[15]-e[4]*e[3]*e[14]-e[12]*e[2]*e[7]+e[12]*e[3]*e[6],t[10]=e[0]*e[5]*e[15]-e[0]*e[7]*e[13]-e[4]*e[1]*e[15]+e[4]*e[3]*e[13]+e[12]*e[1]*e[7]-e[12]*e[3]*e[5],t[14]=-e[0]*e[5]*e[14]+e[0]*e[6]*e[13]+e[4]*e[1]*e[14]-e[4]*e[2]*e[13]-e[12]*e[1]*e[6]+e[12]*e[2]*e[5],t[3]=-e[1]*e[6]*e[11]+e[1]*e[7]*e[10]+e[5]*e[2]*e[11]-e[5]*e[3]*e[10]-e[9]*e[2]*e[7]+e[9]*e[3]*e[6],t[7]=e[0]*e[6]*e[11]-e[0]*e[7]*e[10]-e[4]*e[2]*e[11]+e[4]*e[3]*e[10]+e[8]*e[2]*e[7]-e[8]*e[3]*e[6],t[11]=-e[0]*e[5]*e[11]+e[0]*e[7]*e[9]+e[4]*e[1]*e[11]-e[4]*e[3]*e[9]-e[8]*e[1]*e[7]+e[8]*e[3]*e[5],t[15]=e[0]*e[5]*e[10]-e[0]*e[6]*e[9]-e[4]*e[1]*e[10]+e[4]*e[2]*e[9]+e[8]*e[1]*e[6]-e[8]*e[2]*e[5];const n=e[0]*t[0]+e[1]*t[4]+e[2]*t[8]+e[3]*t[12];return t.map(o=>o/n)}const OS={class:"property-field q-mb-sm"},ES={class:"text-caption text-grey-4"},qS={key:0},PS={class:"text-caption text-grey-5 part-label"},$S={key:1,class:"row items-center no-wrap q-gutter-sm"},IS={__name:"PropertyField",props:{modelValue:{type:[Number,Array,String],required:!0},op:String,name:String,type:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,o=t,a=D(()=>MS(n.op,n.name,n.type)),s=Rt("sdf_scene"),r=D(()=>{try{return s.value?._makeConfigFromLib(n.op).args?.[n.name]??null}catch{return null}}),i={Position:"position",Rotation:"rotation",Scale:"scale"},l=D(()=>{const d=a.value.show(n.modelValue);return Object.fromEntries(Object.entries(i).map(([u,h])=>[u,d[h]]))}),c=(d,u)=>o("update:modelValue",a.value.store({...a.value.show(n.modelValue),[i[d]]:u}));return(d,u)=>(F(),te("div",OS,[B("div",ES,[Z(ye(a.value.label),1),a.value.kind==="angle"?(F(),te("span",qS," (°)")):Ie("",!0)]),a.value.kind==="transform"?(F(),te(Ve,{key:0},ot(i,(h,f)=>B("div",{key:f,class:"row items-center no-wrap"},[B("div",PS,ye(f),1),S(gf,{"model-value":l.value[f],"onUpdate:modelValue":p=>c(f,p)},null,8,["model-value","onUpdate:modelValue"])])),64)):a.value.kind==="blend"?(F(),te("div",$S,[S(Nv,{dark:"",dense:"","model-value":e.modelValue,min:0,max:2,step:.01,class:"col","onUpdate:modelValue":u[0]||(u[0]=h=>o("update:modelValue",h))},null,8,["model-value"]),S(gf,{"model-value":e.modelValue,"default-value":r.value,"onUpdate:modelValue":u[1]||(u[1]=h=>o("update:modelValue",h))},null,8,["model-value","default-value"])])):typeof e.modelValue=="string"?(F(),xe(or,{key:2,dense:"",dark:"",outlined:"","model-value":e.modelValue,debounce:"400","onUpdate:modelValue":u[2]||(u[2]=h=>o("update:modelValue",h))},null,8,["model-value"])):(F(),xe(gf,{key:3,"model-value":a.value.show(e.modelValue),"default-value":r.value===null?null:a.value.show(r.value),"onUpdate:modelValue":u[3]||(u[3]=h=>o("update:modelValue",a.value.store(a.value.kind==="count"?h.map?.(Math.round)??Math.round(h):h)))},null,8,["model-value","default-value"]))]))}},DS=zt(IS,[["__scopeId","data-v-18c827a8"]]),BS={name:"CheatSheetOverlay",props:{modelValue:{type:Boolean,default:!1}},emits:["update:modelValue"],computed:{isOpen:{get(){return this.modelValue},set(e){this.$emit("update:modelValue",e)}}}};function FS(e,t,n,o,a,s){return F(),xe(Do,{modelValue:s.isOpen,"onUpdate:modelValue":t[1]||(t[1]=r=>s.isOpen=r),persistent:"",dark:""},{default:E(()=>[S(go,{class:"bg-dark text-white",style:{"min-width":"400px","max-width":"800px"}},{default:E(()=>[S(Xt,{class:"text-h6"},{default:E(()=>t[2]||(t[2]=[Z("Controls Cheat Sheet")])),_:1}),S(Ca,{dark:""}),S(Xt,null,{default:E(()=>t[3]||(t[3]=[B("div",null,[B("strong",null,"General")],-1),B("ul",null,[B("li",null,"Click: Select (on empty space: deselect)"),B("li",null,[B("kbd",null,"Esc"),Z(": Cancel transform")]),B("li",null,[B("kbd",null,"Shift+D"),Z(": Duplicate selection")]),B("li",null,[B("kbd",null,"Delete"),Z(": Delete selection")]),B("li",null,[B("kbd",null,"Ctrl+Z"),Z(" / "),B("kbd",null,"Ctrl+Shift+Z"),Z(" or "),B("kbd",null,"Ctrl+Y"),Z(": Undo / Redo")]),B("li",null,[B("kbd",null,"Ctrl+S"),Z(": Save ("),B("kbd",null,"Ctrl+Shift+S"),Z(": Save as)")]),B("li",null,[B("kbd",null,"Ctrl+Alt+I"),Z(": Toggle inspector")])],-1),B("div",null,[B("strong",null,"Transforms")],-1),B("ul",null,[B("li",null,[B("kbd",null,"G"),Z(": Grab (Translate)")]),B("li",null,[B("kbd",null,"R"),Z(": Rotate")]),B("li",null,[B("kbd",null,"S"),Z(": Scale")]),B("li",null,"Then:"),B("ul",null,[B("li",null,[B("kbd",null,"X"),Z("/"),B("kbd",null,"Y"),Z("/"),B("kbd",null,"Z"),Z(": Axis constrain")]),B("li",null,[Z("Type "),B("kbd",null,"0–9"),Z("/"),B("kbd",null,"."),Z(": Numeric input")]),B("li",null,[B("kbd",null,"Backspace"),Z(": Remove digit")])])],-1),B("div",null,[B("strong",null,"Viewport Navigation")],-1),B("ul",null,[B("li",null,[B("kbd",null,"1"),Z(": Front ("),B("kbd",null,"Ctrl+1"),Z(": Back)")]),B("li",null,[B("kbd",null,"3"),Z(": Left ("),B("kbd",null,"Ctrl+3"),Z(": Right)")]),B("li",null,[B("kbd",null,"7"),Z(": Top ("),B("kbd",null,"Ctrl+7"),Z(": Bottom)")]),B("li",null,[B("kbd",null,"5"),Z(": Toggle orthographic")]),B("li",null,[B("kbd",null,"0"),Z(": Camera view ("),B("kbd",null,"Ctrl+Alt+0"),Z(": Reset)")]),B("li",null,[B("kbd",null,"2/4/6/8"),Z(": Rotate/Pan view")]),B("li",null,[B("kbd",null,"."),Z(": Zoom to selection")]),B("li",null,[B("kbd",null,"Home"),Z(": Frame all")]),B("li",null,[B("kbd",null,"/"),Z(": Local view (the selection alone)")]),B("li",null,[B("kbd",null,"Z"),Z(": Shading pie (hold and release on one, or tap and click)")]),B("li",null,[B("kbd",null,"Shift+Z"),Z(": Wireframe and back")]),B("li",null,[B("kbd",null,"Alt+Z"),Z(": Toggle X-ray")]),B("li",null,"Scroll wheel: Zoom")],-1),B("div",null,[B("strong",null,"Property fields")],-1),B("ul",null,[B("li",null,[Z("Drag sideways: Change ("),B("kbd",null,"Shift"),Z(": finer, "),B("kbd",null,"Ctrl"),Z(": whole steps)")]),B("li",null,[B("kbd",null,"Ctrl"),Z("+wheel: Step the value ("),B("kbd",null,"Shift"),Z(": finer)")]),B("li",null,[B("kbd",null,"Backspace"),Z(" over a field: Reset to default")]),B("li",null,"Click: Type a value")],-1)])),_:1}),S(na,{align:"right"},{default:E(()=>[S(Ne,{flat:"",dark:"",label:"Close",onClick:t[0]||(t[0]=r=>e.$emit("update:modelValue",!1))})]),_:1})]),_:1})]),_:1},8,["modelValue"])}const NS=zt(BS,[["render",FS],["__scopeId","data-v-6b689944"]]),GS=Ot({props:["store","barStyle","verticalBarStyle","horizontalBarStyle"],setup(e){return()=>[ae("div",{class:e.store.scroll.vertical.barClass.value,style:[e.barStyle,e.verticalBarStyle],"aria-hidden":"true",onMousedown:e.store.onVerticalMousedown}),ae("div",{class:e.store.scroll.horizontal.barClass.value,style:[e.barStyle,e.horizontalBarStyle],"aria-hidden":"true",onMousedown:e.store.onHorizontalMousedown}),je(ae("div",{ref:e.store.scroll.vertical.ref,class:e.store.scroll.vertical.thumbClass.value,style:e.store.scroll.vertical.style.value,"aria-hidden":"true"}),e.store.thumbVertDir),je(ae("div",{ref:e.store.scroll.horizontal.ref,class:e.store.scroll.horizontal.thumbClass.value,style:e.store.scroll.horizontal.style.value,"aria-hidden":"true"}),e.store.thumbHorizDir)]}}),kp=["vertical","horizontal"],bf={vertical:{offset:"offsetY",scroll:"scrollTop",dir:"down",dist:"y"},horizontal:{offset:"offsetX",scroll:"scrollLeft",dir:"right",dist:"x"}},zp={prevent:!0,mouse:!0,mouseAllDir:!0},Tp=e=>e>=250?50:Math.ceil(e/5),VS=Ot({name:"QScrollArea",props:{...Kn,thumbStyle:Object,verticalThumbStyle:Object,horizontalThumbStyle:Object,barStyle:[Array,String,Object],verticalBarStyle:[Array,String,Object],horizontalBarStyle:[Array,String,Object],verticalOffset:{type:Array,default:[0,0]},horizontalOffset:{type:Array,default:[0,0]},contentStyle:[Array,String,Object],contentActiveStyle:[Array,String,Object],delay:{type:[String,Number],default:1e3},visible:{type:Boolean,default:null},tabindex:[String,Number],onScroll:Function},setup(e,{slots:t,emit:n}){const o=se(!1),a=se(!1),s=se(!1),r={vertical:se(0),horizontal:se(0)},i={vertical:{ref:se(null),position:se(0),size:se(0)},horizontal:{ref:se(null),position:se(0),size:se(0)}},{proxy:l}=wt(),c=Yn(e,l.$q);let d=null,u;const h=se(null),f=D(()=>"q-scrollarea"+(c.value===!0?" q-scrollarea--dark":""));Object.assign(r,{verticalInner:D(()=>r.vertical.value-e.verticalOffset[0]-e.verticalOffset[1]),horizontalInner:D(()=>r.horizontal.value-e.horizontalOffset[0]-e.horizontalOffset[1])}),i.vertical.percentage=D(()=>{const k=i.vertical.size.value-r.vertical.value;if(k<=0)return 0;const $=Po(i.vertical.position.value/k,0,1);return Math.round($*1e4)/1e4}),i.vertical.thumbHidden=D(()=>(e.visible===null?s.value:e.visible)!==!0&&o.value===!1&&a.value===!1||i.vertical.size.value<=r.vertical.value+1),i.vertical.thumbStart=D(()=>e.verticalOffset[0]+i.vertical.percentage.value*(r.verticalInner.value-i.vertical.thumbSize.value)),i.vertical.thumbSize=D(()=>Math.round(Po(r.verticalInner.value*r.verticalInner.value/i.vertical.size.value,Tp(r.verticalInner.value),r.verticalInner.value))),i.vertical.style=D(()=>({...e.thumbStyle,...e.verticalThumbStyle,top:`${i.vertical.thumbStart.value}px`,height:`${i.vertical.thumbSize.value}px`,right:`${e.horizontalOffset[1]}px`})),i.vertical.thumbClass=D(()=>"q-scrollarea__thumb q-scrollarea__thumb--v absolute-right"+(i.vertical.thumbHidden.value===!0?" q-scrollarea__thumb--invisible":"")),i.vertical.barClass=D(()=>"q-scrollarea__bar q-scrollarea__bar--v absolute-right"+(i.vertical.thumbHidden.value===!0?" q-scrollarea__bar--invisible":"")),i.horizontal.percentage=D(()=>{const k=i.horizontal.size.value-r.horizontal.value;if(k<=0)return 0;const $=Po(Math.abs(i.horizontal.position.value)/k,0,1);return Math.round($*1e4)/1e4}),i.horizontal.thumbHidden=D(()=>(e.visible===null?s.value:e.visible)!==!0&&o.value===!1&&a.value===!1||i.horizontal.size.value<=r.horizontal.value+1),i.horizontal.thumbStart=D(()=>e.horizontalOffset[0]+i.horizontal.percentage.value*(r.horizontalInner.value-i.horizontal.thumbSize.value)),i.horizontal.thumbSize=D(()=>Math.round(Po(r.horizontalInner.value*r.horizontalInner.value/i.horizontal.size.value,Tp(r.horizontalInner.value),r.horizontalInner.value))),i.horizontal.style=D(()=>({...e.thumbStyle,...e.horizontalThumbStyle,[l.$q.lang.rtl===!0?"right":"left"]:`${i.horizontal.thumbStart.value}px`,width:`${i.horizontal.thumbSize.value}px`,bottom:`${e.verticalOffset[1]}px`})),i.horizontal.thumbClass=D(()=>"q-scrollarea__thumb q-scrollarea__thumb--h absolute-bottom"+(i.horizontal.thumbHidden.value===!0?" q-scrollarea__thumb--invisible":"")),i.horizontal.barClass=D(()=>"q-scrollarea__bar q-scrollarea__bar--h absolute-bottom"+(i.horizontal.thumbHidden.value===!0?" q-scrollarea__bar--invisible":""));const p=D(()=>i.vertical.thumbHidden.value===!0&&i.horizontal.thumbHidden.value===!0?e.contentStyle:e.contentActiveStyle);function m(){const k={};return kp.forEach($=>{const I=i[$];Object.assign(k,{[$+"Position"]:I.position.value,[$+"Percentage"]:I.percentage.value,[$+"Size"]:I.size.value,[$+"ContainerSize"]:r[$].value,[$+"ContainerInnerSize"]:r[$+"Inner"].value})}),k}const v=am(()=>{const k=m();k.ref=l,n("scroll",k)},0);function g(k,$,I){if(kp.includes(k)===!1){console.error("[QScrollArea]: wrong first param of setScrollPosition (vertical/horizontal)");return}(k==="vertical"?ih:$u)(h.value,$,I)}function x({height:k,width:$}){let I=!1;r.vertical.value!==k&&(r.vertical.value=k,I=!0),r.horizontal.value!==$&&(r.horizontal.value=$,I=!0),I===!0&&A()}function w({position:k}){let $=!1;i.vertical.position.value!==k.top&&(i.vertical.position.value=k.top,$=!0),i.horizontal.position.value!==k.left&&(i.horizontal.position.value=k.left,$=!0),$===!0&&A()}function z({height:k,width:$}){i.horizontal.size.value!==$&&(i.horizontal.size.value=$,A()),i.vertical.size.value!==k&&(i.vertical.size.value=k,A())}function y(k,$){const I=i[$];if(k.isFirst===!0){if(I.thumbHidden.value===!0)return;u=I.position.value,a.value=!0}else if(a.value!==!0)return;k.isFinal===!0&&(a.value=!1);const X=bf[$],N=(I.size.value-r[$].value)/(r[$+"Inner"].value-I.thumbSize.value),q=k.distance[X.dist],V=u+(k.direction===X.dir?1:-1)*q*N;P(V,$)}function T(k,$){const I=i[$];if(I.thumbHidden.value!==!0){const X=$==="vertical"?e.verticalOffset[0]:e.horizontalOffset[0],N=k[bf[$].offset]-X,q=I.thumbStart.value-X;if(N<q||N>q+I.thumbSize.value){const V=N-I.thumbSize.value/2,j=Po(V/(r[$+"Inner"].value-I.thumbSize.value),0,1);P(j*Math.max(0,I.size.value-r[$].value),$)}I.ref.value!==null&&I.ref.value.dispatchEvent(new MouseEvent(k.type,k))}}function A(){o.value=!0,d!==null&&clearTimeout(d),d=setTimeout(()=>{d=null,o.value=!1},e.delay),e.onScroll!==void 0&&v()}function P(k,$){h.value[bf[$].scroll]=k}let _=null;function C(){_!==null&&clearTimeout(_),_=setTimeout(()=>{_=null,s.value=!0},l.$q.platform.is.ios?50:0)}function M(){_!==null&&(clearTimeout(_),_=null),s.value=!1}let b=null;Te(()=>l.$q.lang.rtl,k=>{h.value!==null&&$u(h.value,Math.abs(i.horizontal.position.value)*(k===!0?-1:1))}),si(()=>{b={top:i.vertical.position.value,left:i.horizontal.position.value}}),od(()=>{if(b===null)return;const k=h.value;k!==null&&($u(k,b.left),ih(k,b.top))}),At(v.cancel),Object.assign(l,{getScrollTarget:()=>h.value,getScroll:m,getScrollPosition:()=>({top:i.vertical.position.value,left:i.horizontal.position.value}),getScrollPercentage:()=>({top:i.vertical.percentage.value,left:i.horizontal.percentage.value}),setScrollPosition:g,setScrollPercentage(k,$,I){g(k,$*(i[k].size.value-r[k].value)*(k==="horizontal"&&l.$q.lang.rtl===!0?-1:1),I)}});const O={scroll:i,thumbVertDir:[[Gc,k=>{y(k,"vertical")},void 0,{vertical:!0,...zp}]],thumbHorizDir:[[Gc,k=>{y(k,"horizontal")},void 0,{horizontal:!0,...zp}]],onVerticalMousedown(k){T(k,"vertical")},onHorizontalMousedown(k){T(k,"horizontal")}};return()=>ae("div",{class:f.value,onMouseenter:C,onMouseleave:M},[ae("div",{ref:h,class:"q-scrollarea__container scroll relative-position fit hide-scrollbar",tabindex:e.tabindex!==void 0?e.tabindex:void 0},[ae("div",{class:"q-scrollarea__content absolute",style:p.value},ri(t.default,[ae(Ef,{debounce:0,onResize:z})])),ae(Q1,{axis:"both",onScroll:w})]),ae(Ef,{debounce:0,onResize:x}),ae(GS,{store:O,barStyle:e.barStyle,verticalBarStyle:e.verticalBarStyle,horizontalBarStyle:e.horizontalBarStyle})])}}),Zs={poly:0,combined:1,raymarched:2},US=["value"],LS=["aria-label","aria-valuenow"],jS={class:"label"},WS={class:"value"},HS={__name:"NumberField",props:{modelValue:{type:Number,required:!0},label:{type:String,default:""},unit:{type:String,default:""},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},step:{type:Number,default:.01}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,o=t,a=D(()=>Math.max(0,Math.ceil(-Math.log10(n.step)))),s=D(()=>n.modelValue.toFixed(a.value)),r=D(()=>Number.isFinite(n.min)&&Number.isFinite(n.max)?(n.modelValue-n.min)/(n.max-n.min):0),i=p=>Math.min(n.max,Math.max(n.min,p)),l=p=>o("update:modelValue",i(Number(p.toFixed(a.value)))),c=se(!1),d=se(null);function u(){c.value=!0,yn(()=>d.value?.select())}function h(p){const m=parseFloat(p.target.value);c.value=!1,Number.isFinite(m)&&l(m)}function f(p){const m=n.modelValue,v=p.clientX;let g=!1;p.currentTarget.setPointerCapture(p.pointerId);const x=z=>{const y=z.clientX-v;!g&&Math.abs(y)<3||(g=!0,l(m+y*n.step*(z.shiftKey?.1:1)))},w=z=>{z.currentTarget.removeEventListener("pointermove",x),z.currentTarget.removeEventListener("pointerup",w),g||u()};p.currentTarget.addEventListener("pointermove",x),p.currentTarget.addEventListener("pointerup",w)}return(p,m)=>c.value?(F(),te("input",{key:0,ref_key:"input",ref:d,class:"number typing",value:s.value,onKeydown:[Ls(h,["enter"]),m[0]||(m[0]=Ls(v=>c.value=!1,["esc"]))],onBlur:h},null,40,US)):(F(),te("div",{key:1,class:"number",style:sn({"--fill":`${r.value*100}%`}),tabindex:"0",role:"slider","aria-label":e.label,"aria-valuenow":e.modelValue,onPointerdown:f,onKeydown:Ls(u,["enter"])},[B("span",jS,ye(e.label),1),B("span",WS,ye(s.value)+ye(e.unit),1)],44,LS))}},_a=zt(HS,[["__scopeId","data-v-d2c2eaeb"]]),XS=["aria-label"],KS=["aria-checked","disabled","onClick"],YS={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},label:{type:String,default:""}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(o,a)=>(F(),te("div",{class:"segmented",role:"radiogroup","aria-label":e.label},[(F(!0),te(Ve,null,ot(e.options,s=>(F(),te("button",{key:s.value,type:"button",class:xt({on:e.modelValue===s.value}),role:"radio","aria-checked":e.modelValue===s.value,disabled:s.disable,onClick:r=>n("update:modelValue",s.value)},ye(s.label),11,KS))),128))],8,XS))}},Vv=zt(YS,[["__scopeId","data-v-1c27a27d"]]),QS=["data-panel"],ZS=["aria-expanded"],JS={class:"title"},ek={class:"body"},hc=Gs(lt.prefs.get("panels",{})??{}),tk={__name:"Panel",props:{title:{type:String,required:!0},id:{type:String,default:""},closed:Boolean,sub:Boolean},setup(e){const t=e,n=D(()=>t.id||t.title.toLowerCase()),o=D({get:()=>hc[n.value]??!t.closed,set:s=>{hc[n.value]=s,lt.prefs.set("panels",{...hc})}});function a(s){if(!(s.ctrlKey||s.metaKey))return o.value=!o.value;for(const r of s.currentTarget.closest(".panel").parentElement.querySelectorAll(":scope > .panel"))hc[r.dataset.panel]=!1;o.value=!0}return(s,r)=>(F(),te("section",{class:xt(["panel",{sub:e.sub,closed:!o.value}]),"data-panel":n.value},[B("button",{type:"button",class:"head","aria-expanded":o.value,onClick:a},[S(H(Ff),{size:12,class:"chevron"}),B("span",JS,ye(e.title),1),B("span",{class:"aside",onClick:r[0]||(r[0]=gn(()=>{},["stop"]))},[tr(s.$slots,"aside",{},void 0)])],8,ZS),je(B("div",ek,[tr(s.$slots,"default",{},void 0)],512),[[ea,o.value]])],10,QS))}},Mc=zt(tk,[["__scopeId","data-v-be1b2e86"]]),nk={key:0,class:"note"},ok={class:"presets"},ak=["title","data-preset","onClick"],sk={class:"name"},rk={class:"row-field"},ik={class:"swatches"},lk=["value"],ck=["value"],dk=["value"],uk={class:"row-field"},fk={class:"swatches"},hk=["value"],pk={class:"row-field"},mk={class:"swatches"},vk=["value"],gk={__name:"WorldPanel",setup(e){const t=Rt("sdf_scene"),n=Rt("global_settings"),o=to(null);let a=null;Te(t,(v,g)=>{g?.onWorldChangedObservable?.remove(a),o.value=v?.world??null,a=v?.onWorldChangedObservable?.add(x=>o.value=x)},{immediate:!0}),At(()=>t.value?.onWorldChangedObservable?.remove(a));const s=O0.map(v=>({label:v[0].toUpperCase()+v.slice(1),value:v})),r=[{key:"elevation",label:"Sun elevation",unit:"°",min:-10,max:90,step:1},{key:"azimuth",label:"Sun azimuth",unit:"°",min:0,max:360,step:1},{key:"strength",label:"Sun strength",min:0,max:20,step:.01},{key:"size",label:"Sun size",unit:"°",min:0,max:30,step:.1}],i=v=>t.value?.setWorld(JSON.parse(JSON.stringify(v))),l=(v,g)=>i({...o.value,[v]:{...o.value[v],...g}}),c=v=>JSON.stringify(v)===JSON.stringify(o.value),d=D(()=>n.value.display.shading==="rendered"),u=()=>n.value.display.shading="rendered",h=v=>Math.round(Math.min(1,Math.max(0,v))*255).toString(16).padStart(2,"0"),f=({r:v,g,b:x})=>`#${h(v)}${h(g)}${h(x)}`;function p(v){const g=parseInt(v.target.value.slice(1),16);return{r:(g>>16)/255,g:(g>>8&255)/255,b:(g&255)/255}}function m(v){const g=Sl(v),x=y=>`rgb(${y.map(T=>Math.round(Math.min(1,T)*255)).join(",")})`,w=[1,.5,.15,0,-.3].map((y,T)=>`${x(Lm({...g,sunDisc:1},[0,y,Math.sqrt(1-y*y)]))} ${T*25}%`);return{background:`${v.sun.visible?`radial-gradient(circle at 70% ${Math.round(60-v.sun.elevation*.55)}%, ${x(g.sunColour)} 0 3px, transparent 4px), `:""}linear-gradient(${w.join(", ")})`}}return(v,g)=>o.value?(F(),xe(Mc,{key:0,title:"World",class:"world","data-world":""},{default:E(()=>[d.value?Ie("",!0):(F(),te("div",nk,[g[9]||(g[9]=Z(" The World shows in Rendered. ")),B("button",{class:"link","data-show-rendered":"",onClick:u},"Show in Rendered")])),B("div",ok,[(F(!0),te(Ve,null,ot(H(mb),(x,w)=>(F(),te("button",{key:w,class:xt(["preset",{on:c(x.world)}]),title:x.title,"data-preset":w,onClick:z=>i(x.world)},[B("span",{class:"swatch",style:sn(m(x.world))},null,4),B("span",sk,ye(x.title),1)],10,ak))),128))]),S(Vv,{"model-value":o.value.sky.kind,options:H(s),label:"Sky","onUpdate:modelValue":g[0]||(g[0]=x=>l("sky",{kind:x}))},null,8,["model-value","options"]),B("div",rk,[B("span",null,ye(o.value.sky.kind==="solid"?"Colour":"Sky colours"),1),B("div",ik,[o.value.sky.kind!=="solid"?(F(),te("input",{key:0,type:"color",value:f(o.value.sky.zenith),title:"Zenith",onInput:g[1]||(g[1]=x=>l("sky",{zenith:p(x)}))},null,40,lk)):Ie("",!0),B("input",{type:"color",value:f(o.value.sky.horizon),title:"Horizon",onInput:g[2]||(g[2]=x=>l("sky",{horizon:p(x)}))},null,40,ck),o.value.sky.kind!=="solid"?(F(),te("input",{key:1,type:"color",value:f(o.value.sky.ground),title:"Ground",onInput:g[3]||(g[3]=x=>l("sky",{ground:p(x)}))},null,40,dk)):Ie("",!0)])]),S(_a,{"model-value":o.value.ambient,label:"Ambient",min:0,max:2,step:.01,"onUpdate:modelValue":g[4]||(g[4]=x=>i({...o.value,ambient:x}))},null,8,["model-value"]),S(Mc,{title:"Sun",id:"world-sun",sub:""},{default:E(()=>[B("div",uk,[g[10]||(g[10]=B("span",null,"Sun colour",-1)),B("div",fk,[B("input",{type:"color",value:f(o.value.sun.colour),title:"Sun colour",onInput:g[5]||(g[5]=x=>l("sun",{colour:p(x)}))},null,40,hk),S(Ht,{"model-value":o.value.sun.visible,dense:"",dark:"",size:"sm",label:"Disc in the sky","onUpdate:modelValue":g[6]||(g[6]=x=>l("sun",{visible:x}))},null,8,["model-value"])])]),(F(),te(Ve,null,ot(r,x=>S(_a,ei({key:x.key,"model-value":o.value.sun[x.key],ref_for:!0},x,{"onUpdate:modelValue":w=>l("sun",{[x.key]:w})}),null,16,["model-value","onUpdate:modelValue"])),64))]),_:1}),S(Mc,{title:"Fog",id:"world-fog",sub:"",closed:""},{default:E(()=>[B("div",pk,[g[11]||(g[11]=B("span",null,"Fog colour",-1)),B("div",mk,[B("input",{type:"color",value:f(o.value.fog.colour),title:"Fog colour",onInput:g[7]||(g[7]=x=>l("fog",{colour:p(x)}))},null,40,vk)])]),S(_a,{"model-value":o.value.fog.density,label:"Fog density",unit:" /m",min:0,max:1,step:.001,"onUpdate:modelValue":g[8]||(g[8]=x=>l("fog",{density:x}))},null,8,["model-value"])]),_:1})]),_:1})):Ie("",!0)}},yk=zt(gk,[["__scopeId","data-v-f7ea582f"]]),bk={name:"GlobalSettingsPane",components:{WorldPanel:yk,NumberField:_a,Segmented:Vv,Panel:Mc},inject:["global_settings"],data:()=>({droppedModel:lt.prefs.get("droppedModel","ask")}),created(){this.TIP={delay:400,anchor:"center right",self:"center left",offset:[8,0],maxWidth:"240px",class:"text-body2"}},computed:{HW_SCALING:{get(){return 1/this.global_settings.display.resolution_multiplier},set(e){this.global_settings.display.resolution_multiplier=1/e}},fpsOptions:()=>[30,60,90,120].map(e=>({label:String(e),value:e})).concat({label:"Display",value:"display"}),droppedOptions:()=>[{label:"Ask",value:"ask"},{label:"Add",value:"add"},{label:"New scene",value:"new"}],debugOptions:()=>[{label:"Off",value:"none"},{label:"Steps",value:"steps"},{label:"Nodes",value:"nodes"}],deviceOptions(){return[{label:"WebGPU",value:"webgpu",disable:!navigator.gpu},{label:"WebGL",value:"webgl"},{label:"CPU",value:"cpu"}]},modeOptions(){const e={poly:"Mesh",combined:"Both",raymarched:"Raymarch"};return Object.entries(Zs).map(([t,n])=>({label:e[t],value:n}))}},methods:{setDropped(e){this.droppedModel=e,lt.prefs.set("droppedModel",e)},setTransitionsEnabled(e){const t=e?"remove":"add";document.body.classList[t]("notransition")}},watch:{"global_settings.display.disable_animations":{handler(e,t){this.setTransitionsEnabled(!e)},immediate:!0}}},xk={class:"settings-pane"},_k={class:"stacked"},wk={class:"wires-row"},Sk={class:"stacked"},kk={class:"stacked"},zk={class:"q-mt-sm"};function Tk(e,t,n,o,a,s){const r=jt("Segmented"),i=jt("Panel"),l=jt("WorldPanel"),c=jt("NumberField");return F(),te("div",xk,[t[72]||(t[72]=B("div",{class:"pane-title"},"Settings",-1)),S(VS,{class:"pane-body",dark:""},{default:E(()=>[S(i,{title:"Device"},{default:E(()=>[B("div",null,[S(r,{modelValue:s.global_settings.device,"onUpdate:modelValue":t[0]||(t[0]=d=>s.global_settings.device=d),options:s.deviceOptions,label:"Device"},null,8,["modelValue","options"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[33]||(t[33]=[Z("WebGPU is fastest and meshes on the GPU. WebGL works in more browsers. CPU draws only the mesh, made on the CPU")])),_:1},16)]),S(Ht,{modelValue:s.global_settings.display.stats,"onUpdate:modelValue":t[1]||(t[1]=d=>s.global_settings.display.stats=d),dense:"",dark:"",label:"Stats"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[34]||(t[34]=[Z("Show the GPU, engine, frame rate and the time each enabled step takes")])),_:1},16)]),_:1},8,["modelValue"])]),_:1}),S(l),S(i,{title:"Viewport"},{default:E(()=>[B("div",_k,[B("span",null,[t[36]||(t[36]=Z("Mode")),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[35]||(t[35]=[Z("What the viewport draws: the polygon mesh, the raymarched surface, or both")])),_:1},16)]),S(r,{modelValue:s.global_settings.display.mode,"onUpdate:modelValue":t[2]||(t[2]=d=>s.global_settings.display.mode=d),options:s.modeOptions,label:"Mode"},null,8,["modelValue","options"])]),B("div",null,[S(c,{modelValue:s.global_settings.display.outline,"onUpdate:modelValue":t[3]||(t[3]=d=>s.global_settings.display.outline=d),label:"Outline",min:1,max:8,step:.5},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[37]||(t[37]=[Z("Width of the selection outline in screen pixels")])),_:1},16)]),S(Ht,{modelValue:s.global_settings.display.show_world_grid,"onUpdate:modelValue":t[4]||(t[4]=d=>s.global_settings.display.show_world_grid=d),dense:"",dark:"",label:"World grid"},null,8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.rendered_grid,"onUpdate:modelValue":t[5]||(t[5]=d=>s.global_settings.display.rendered_grid=d),dense:"",dark:"",label:"Grid in Rendered"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[38]||(t[38]=[Z("Draw the grid over Rendered too, which otherwise shows the World alone")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.rendered_selection,"onUpdate:modelValue":t[6]||(t[6]=d=>s.global_settings.display.rendered_selection=d),dense:"",dark:"",label:"Selection in Rendered"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[39]||(t[39]=[Z("Outline the selected shapes in Rendered too")])),_:1},16)]),_:1},8,["modelValue"]),S(i,{title:"Wireframe",sub:""},{default:E(()=>[B("div",wk,[t[41]||(t[41]=B("span",null,"Wires",-1)),(F(),te(Ve,null,ot(["sdf","meshes"],d=>S(Ne,{key:d,dense:"",flat:"","no-caps":"",size:"sm",label:d==="sdf"?"SDF":"Meshes",class:xt({on:s.global_settings.display.wireframe[d]!==!1}),onClick:u=>s.global_settings.display.wireframe[d]=s.global_settings.display.wireframe[d]===!1},null,8,["label","class","onClick"])),64)),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[40]||(t[40]=[Z("Which draw as wires in Wireframe; the others stay solid. Also in the shading pie (Z)")])),_:1},16)]),B("div",null,[S(c,{modelValue:s.global_settings.display.wireframe.contour,"onUpdate:modelValue":t[7]||(t[7]=d=>s.global_settings.display.wireframe.contour=d),label:"Contours",min:.05,max:2,step:.05},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[42]||(t[42]=[Z("Spacing of the lines traced across the surface, in scene units")])),_:1},16)]),B("div",null,[S(c,{modelValue:s.global_settings.display.wireframe.crease,"onUpdate:modelValue":t[8]||(t[8]=d=>s.global_settings.display.wireframe.crease=d),label:"Crease angle",unit:"°",min:5,max:90,step:1},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[43]||(t[43]=[Z("How sharply the surface must turn to draw a crease")])),_:1},16)]),S(Ht,{modelValue:s.global_settings.display.wireframe.outlines,"onUpdate:modelValue":t[9]||(t[9]=d=>s.global_settings.display.wireframe.outlines=d),dense:"",dark:"",label:"Shape outlines"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[44]||(t[44]=[Z("Draw where one shape meets another on the surface")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.wireframe.xray,"onUpdate:modelValue":t[10]||(t[10]=d=>s.global_settings.display.wireframe.xray=d),dense:"",dark:"",label:"X-ray"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[45]||(t[45]=[Z("See the grid through the surfaces")])),_:1},16)]),_:1},8,["modelValue"])]),_:1}),S(i,{title:"Debug",sub:"",closed:""},{default:E(()=>[B("div",Sk,[B("span",null,[t[47]||(t[47]=Z("Debug view")),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[46]||(t[46]=[Z("Colour each pixel by how many march steps, or how many shapes and operations, it took to draw")])),_:1},16)]),S(r,{modelValue:s.global_settings.display.debug,"onUpdate:modelValue":t[11]||(t[11]=d=>s.global_settings.display.debug=d),options:s.debugOptions,label:"Debug view"},null,8,["modelValue","options"])])]),_:1})]),_:1}),S(i,{title:"Quality"},{default:E(()=>[B("div",null,[S(c,{"model-value":Math.round(s.HW_SCALING*100),label:"Resolution",unit:"%",min:10,max:100,step:1,"onUpdate:modelValue":t[12]||(t[12]=d=>s.HW_SCALING=d/100)},null,8,["model-value"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[48]||(t[48]=[Z("The least share of the screen's pixels the raymarch draws while the view moves. It draws more as the frame rate allows, and every pixel once the view is still")])),_:1},16)]),B("div",kk,[B("span",null,[t[50]||(t[50]=Z("Target frame rate")),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[49]||(t[49]=[Z("The frame rate the raymarch's resolution adapts to hold while the view moves")])),_:1},16)]),S(r,{modelValue:s.global_settings.display.target_fps,"onUpdate:modelValue":t[13]||(t[13]=d=>s.global_settings.display.target_fps=d),options:s.fpsOptions,label:"Target frame rate"},null,8,["modelValue","options"])]),B("div",null,[S(c,{modelValue:s.global_settings.extract.points,"onUpdate:modelValue":t[14]||(t[14]=d=>s.global_settings.extract.points=d),label:"Mesh grid",unit:"³",min:32,max:512,step:16},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[51]||(t[51]=[Z("Cells a side of the grid the mesh is extracted on. Finer catches more detail but takes longer")])),_:1},16)]),S(i,{title:"Raymarch",sub:"",closed:""},{default:E(()=>[B("div",null,[S(c,{modelValue:s.global_settings.display.raymarch.epsilon,"onUpdate:modelValue":t[15]||(t[15]=d=>s.global_settings.display.raymarch.epsilon=d),label:"Epsilon",min:0,max:.1,step:1e-4},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[52]||(t[52]=[Z("How close a ray must get to the surface to count as a hit. Smaller is sharper and slower")])),_:1},16)]),S(Ht,{modelValue:s.global_settings.display.raymarch.adaptive_epsilon,"onUpdate:modelValue":t[16]||(t[16]=d=>s.global_settings.display.raymarch.adaptive_epsilon=d),dense:"",dark:"",label:"Adaptive epsilon"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[53]||(t[53]=[Z("Grow the hit distance with distance from the camera, so each pixel stops at its own size. Faster, and looks the same")])),_:1},16)]),_:1},8,["modelValue"]),B("div",null,[S(c,{modelValue:s.global_settings.display.raymarch.max_steps,"onUpdate:modelValue":t[17]||(t[17]=d=>s.global_settings.display.raymarch.max_steps=d),label:"Max steps",min:1,max:500,step:1},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[54]||(t[54]=[Z("Most steps a ray takes before giving up. Too few leaves holes near edges")])),_:1},16)]),B("div",null,[S(c,{modelValue:s.global_settings.display.raymarch.max_dist,"onUpdate:modelValue":t[18]||(t[18]=d=>s.global_settings.display.raymarch.max_dist=d),label:"Max distance",min:10,max:1e3,step:10},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[55]||(t[55]=[Z("Farthest a ray travels before it counts as a miss")])),_:1},16)]),B("div",null,[S(c,{modelValue:s.global_settings.display.raymarch.relax,"onUpdate:modelValue":t[19]||(t[19]=d=>s.global_settings.display.raymarch.relax=d),label:"Over-relaxation",min:1,max:2,step:.05},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[56]||(t[56]=[Z("Lengthens each march step by this factor, backing off when it overshoots. Above 1 takes fewer steps on smooth shapes")])),_:1},16)]),B("div",null,[S(c,{modelValue:s.global_settings.display.raymarch.ao_samples,"onUpdate:modelValue":t[20]||(t[20]=d=>s.global_settings.display.raymarch.ao_samples=d),label:"Occlusion",min:0,max:32,step:1},null,8,["modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[57]||(t[57]=[Z("Samples used to shade creases darker (ambient occlusion). 0 turns it off")])),_:1},16)])]),_:1})]),_:1}),S(i,{title:"Performance",closed:""},{default:E(()=>[t[67]||(t[67]=B("p",{class:"hint"},"Each speed-up on its own, to see what it does. Stats shows the frame and GPU times.",-1)),S(Ht,{modelValue:s.global_settings.display.optimise.prune,"onUpdate:modelValue":t[21]||(t[21]=d=>s.global_settings.display.optimise.prune=d),dense:"",dark:"",label:"Prune shapes"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[58]||(t[58]=[Z("Divide space into cells, each holding only the shapes near it, so a step evaluates a few shapes rather than all")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.optimise.own,"onUpdate:modelValue":t[22]||(t[22]=d=>s.global_settings.display.optimise.own=d),dense:"",dark:"",label:"Scene shader"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[59]||(t[59]=[Z("Compile a shader for this scene's structure, rather than interpreting the scene's program each step")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.optimise.dynamic,"onUpdate:modelValue":t[23]||(t[23]=d=>s.global_settings.display.optimise.dynamic=d),dense:"",dark:"",label:"Dynamic resolution"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[60]||(t[60]=[Z("March fewer pixels while the view moves, as many as the target frame rate allows, and every pixel once it is still")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.optimise.temporal,"onUpdate:modelValue":t[24]||(t[24]=d=>s.global_settings.display.optimise.temporal=d),dense:"",dark:"",label:"Temporal upscaling",disable:!s.global_settings.display.optimise.dynamic},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[61]||(t[61]=[Z("While the view moves, shift each frame's smaller march within its pixels and keep what earlier frames saw, moved to where it is now, so detail builds up over frames")])),_:1},16)]),_:1},8,["modelValue","disable"]),S(Ht,{modelValue:s.global_settings.display.optimise.edges,"onUpdate:modelValue":t[25]||(t[25]=d=>s.global_settings.display.optimise.edges=d),dense:"",dark:"",label:"Sharp edges while moving",disable:!s.global_settings.display.optimise.dynamic},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[62]||(t[62]=[Z("March the pixels along edges again at full resolution while the view moves, when the frame has room for it")])),_:1},16)]),_:1},8,["modelValue","disable"]),S(Ht,{modelValue:s.global_settings.display.optimise.warm,"onUpdate:modelValue":t[26]||(t[26]=d=>s.global_settings.display.optimise.warm=d),dense:"",dark:"",label:"Warm-start edges"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[63]||(t[63]=[Z("Start each edge ray just short of the nearest depth its neighbours found, not at the camera")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.optimise.ao,"onUpdate:modelValue":t[27]||(t[27]=d=>s.global_settings.display.optimise.ao=d),dense:"",dark:"",label:"Light occlusion while moving",disable:!s.global_settings.display.optimise.dynamic},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[64]||(t[64]=[Z("While the view moves, take a quarter of the occlusion's samples, each standing for the four around it, and all of them once it is still")])),_:1},16)]),_:1},8,["modelValue","disable"]),S(Ht,{modelValue:s.global_settings.display.optimise.volume,"onUpdate:modelValue":t[28]||(t[28]=d=>s.global_settings.display.optimise.volume=d),dense:"",dark:"",label:"Volume cache"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[65]||(t[65]=[Z("Once an edit settles, bake the scene's distance into a grid and march the grid, keeping the scene's own normals and colours: a big scene costs nearly as a small one")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.optimise.refine,"onUpdate:modelValue":t[29]||(t[29]=d=>s.global_settings.display.optimise.refine=d),dense:"",dark:"",label:"Refine when still"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[66]||(t[66]=[Z("Once the view is still, sample the edges again over a few frames, so they are smooth")])),_:1},16)]),_:1},8,["modelValue"])]),_:1}),S(i,{title:"Interface",closed:""},{default:E(()=>[S(Ht,{modelValue:s.global_settings.display.low_latency,"onUpdate:modelValue":t[30]||(t[30]=d=>s.global_settings.display.low_latency=d),dense:"",dark:"",label:"Low latency (may tear)"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[68]||(t[68]=[Z("Show each frame without the browser compositing it first: input shows sooner, but a frame can tear. WebGL only")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.render_only_on_change,"onUpdate:modelValue":t[31]||(t[31]=d=>s.global_settings.display.render_only_on_change=d),dense:"",dark:"",label:"Render only on change"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[69]||(t[69]=[Z("Draw only after an edit or a camera move, saving power while nothing changes")])),_:1},16)]),_:1},8,["modelValue"]),S(Ht,{modelValue:s.global_settings.display.disable_animations,"onUpdate:modelValue":t[32]||(t[32]=d=>s.global_settings.display.disable_animations=d),dense:"",dark:"",label:"No animations"},{default:E(()=>[S(Ke,vt(bt(e.TIP)),{default:E(()=>t[70]||(t[70]=[Z("Turn off the interface's transitions")])),_:1},16)]),_:1},8,["modelValue"]),B("div",zk,[S(r,{"model-value":e.droppedModel,options:s.droppedOptions,label:"Dropped model","onUpdate:modelValue":s.setDropped},null,8,["model-value","options","onUpdate:modelValue"]),S(Ke,vt(bt(e.TIP)),{default:E(()=>t[71]||(t[71]=[Z("Where a .glb or .gltf dropped on the editor goes: asked each time, added to this scene, or opened as a new scene")])),_:1},16)])]),_:1})]),_:1})])}const Mk=zt(bk,[["render",Tk],["__scopeId","data-v-89364959"]]),Ck={class:"side-layout"},Rk={class:"side-main"},Ak={__name:"SidePane",props:{open:{type:Boolean,default:!0},storageKey:{type:String,default:"side-pane-width"},min:{type:Number,default:200},max:{type:Number,default:560}},setup(e){const t=e,n=r=>Math.min(t.max,Math.max(t.min,r)),o=se(n(lt.prefs.get(t.storageKey,Number(localStorage.getItem(t.storageKey)))||280)),a=se(!1);Te(o,r=>lt.prefs.set(t.storageKey,r));function s(r){const i=o.value-r.clientX;a.value=!0,r.target.setPointerCapture(r.pointerId);const l=d=>o.value=n(i+d.clientX),c=()=>{a.value=!1,r.target.removeEventListener("pointermove",l)};r.target.addEventListener("pointermove",l),r.target.addEventListener("pointerup",c,{once:!0})}return(r,i)=>(F(),te("div",Ck,[B("div",{class:xt(["side-pane",{dragging:a.value}]),style:sn({width:`${e.open?o.value:0}px`})},[B("div",{class:"side-content",style:sn({width:`${o.value}px`})},[tr(r.$slots,"pane",{},void 0)],4)],6),je(B("div",{class:"side-handle",onPointerdown:s},null,544),[[ea,e.open]]),B("div",Rk,[tr(r.$slots,"default",{},void 0)])]))}},Ok=zt(Ak,[["__scopeId","data-v-7fc888f8"]]),Ek={class:"mobile-sheet column no-wrap","data-mobile-sheet":""},qk={class:"sheet-head row items-center no-wrap"},Pk={class:"tab"},$k={class:"tab"},Ik={class:"tab"},Dk={class:"sheet-body col"},Bk={id:"sheet-tree",class:"fit"},Fk={id:"sheet-props",class:"fit"},Nk={class:"fit"},Gk={__name:"MobileSheet",props:{open:Boolean,tab:{type:String,default:"tree"}},emits:["update:open","update:tab"],setup(e){return(t,n)=>je((F(),te("div",Ek,[B("div",qk,[S(_0,{"model-value":e.tab,dense:"",dark:"","inline-label":"","no-caps":"",class:"col","active-color":"primary","indicator-color":"primary","onUpdate:modelValue":n[0]||(n[0]=o=>t.$emit("update:tab",o))},{default:E(()=>[S(Xs,{name:"tree","no-caps":""},{default:E(()=>[B("span",Pk,[S(H(qm),{size:16}),n[2]||(n[2]=Z("Scene"))])]),_:1}),S(Xs,{name:"props","no-caps":""},{default:E(()=>[B("span",$k,[S(H(Dm),{size:16}),n[3]||(n[3]=Z("Properties"))])]),_:1}),S(Xs,{name:"settings","no-caps":""},{default:E(()=>[B("span",Ik,[S(H($m),{size:16}),n[4]||(n[4]=Z("Settings"))])]),_:1})]),_:1},8,["model-value"]),S(Ne,{flat:"",round:"",dark:"","aria-label":"Close",onClick:n[1]||(n[1]=o=>t.$emit("update:open",!1))},{default:E(()=>[S(H(zy),{size:20})]),_:1})]),B("div",Dk,[je(B("div",Bk,null,512),[[ea,e.tab==="tree"]]),je(B("div",Fk,null,512),[[ea,e.tab==="props"]]),je(B("div",Nk,[tr(t.$slots,"settings",{},void 0)],512),[[ea,e.tab==="settings"]])])],512)),[[ea,e.open]])}},Vk=zt(Gk,[["__scopeId","data-v-691dfb00"]]);function Uk(e){return gg()?(yg(e),!0):!1}const xf=new WeakMap,Lk=(...e)=>{var t;const n=e[0],o=(t=wt())==null?void 0:t.proxy;if(o==null&&!cm())throw new Error("injectLocal must be called in setup");return o&&xf.has(o)&&n in xf.get(o)?xf.get(o)[n]:Rt(...e)},jk=typeof window<"u"&&typeof document<"u";typeof WorkerGlobalScope<"u"&&globalThis instanceof WorkerGlobalScope;const Wk=Object.prototype.toString,Hk=e=>Wk.call(e)==="[object Object]";function Mp(e){return e.endsWith("rem")?Number.parseFloat(e)*16:Number.parseFloat(e)}function _f(e){return Array.isArray(e)?e:[e]}function Xk(e,t,n){return Te(e,t,{...n,immediate:!0})}const W0=jk?window:void 0;function Kk(e){var t;const n=Gr(e);return(t=n?.$el)!=null?t:n}function Uv(...e){const t=[],n=()=>{t.forEach(i=>i()),t.length=0},o=(i,l,c,d)=>(i.addEventListener(l,c,d),()=>i.removeEventListener(l,c,d)),a=D(()=>{const i=_f(Gr(e[0])).filter(l=>l!=null);return i.every(l=>typeof l!="string")?i:void 0}),s=Xk(()=>{var i,l;return[(l=(i=a.value)==null?void 0:i.map(c=>Kk(c)))!=null?l:[W0].filter(c=>c!=null),_f(Gr(a.value?e[1]:e[0])),_f(H(a.value?e[2]:e[1])),Gr(a.value?e[3]:e[2])]},([i,l,c,d])=>{if(n(),!i?.length||!l?.length||!c?.length)return;const u=Hk(d)?{...d}:d;t.push(...i.flatMap(h=>l.flatMap(f=>c.map(p=>o(h,f,p,u)))))},{flush:"post"}),r=()=>{s(),n()};return Uk(n),r}function Yk(){const e=to(!1),t=wt();return t&&Fn(()=>{e.value=!0},t),e}function Lv(e){const t=Yk();return D(()=>(t.value,!!e()))}const Qk=Symbol("vueuse-ssr-width");function Zk(){const e=cm()?Lk(Qk,null):null;return typeof e=="number"?e:void 0}function jv(e,t={}){const{window:n=W0,ssrWidth:o=Zk()}=t,a=Lv(()=>n&&"matchMedia"in n&&typeof n.matchMedia=="function"),s=to(typeof o=="number"),r=to(),i=to(!1),l=c=>{i.value=c.matches};return bg(()=>{if(s.value){s.value=!a.value;const c=Gr(e).split(",");i.value=c.some(d=>{const u=d.includes("not all"),h=d.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),f=d.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);let p=!!(h||f);return h&&p&&(p=o>=Mp(h[1])),f&&p&&(p=o<=Mp(f[1])),u?!p:p});return}a.value&&(r.value=n.matchMedia(Gr(e)),i.value=r.value.matches)}),Uv(r,"change",l,{passive:!0}),D(()=>i.value)}function Jk(e={}){const{window:t=W0}=e,n=Lv(()=>t&&"screen"in t&&"orientation"in t.screen),o=n.value?t.screen.orientation:{},a=se(o.type),s=to(o.angle||0);return n.value&&Uv(t,"orientationchange",()=>{a.value=o.type,s.value=o.angle},{passive:!0}),{isSupported:n,orientation:a,angle:s,lockOrientation:l=>n.value&&typeof o.lock=="function"?o.lock(l):Promise.reject(new Error("Not supported")),unlockOrientation:()=>{n.value&&typeof o.unlock=="function"&&o.unlock()}}}const ez=["data-example","onClick"],tz=["src","onError"],nz={key:1,class:"blank"},oz={__name:"ExamplesGallery",props:{dense:Boolean},emits:["pick"],setup(e,{emit:t}){const n=t,o=Gs(new Set);return(a,s)=>(F(),te("div",{class:xt(["gallery",{dense:e.dense}]),"data-examples":""},[(F(!0),te(Ve,null,ot(H(Rg),r=>(F(),te("button",{key:r.key,class:"example","data-example":r.key,onClick:i=>n("pick",r.key)},[o.has(r.key)?(F(),te("span",nz,[S(H(Im),{size:28})])):(F(),te("img",{key:0,src:r.picture,alt:"",loading:"lazy",onError:i=>o.add(r.key)},null,40,tz)),B("span",null,ye(r.title),1)],8,ez))),128))],2))}},H0=zt(oz,[["__scopeId","data-v-ce60b9b2"]]);function Ka(e){if(!e)return"never";const t=new Date(e);return new Date().toDateString()===t.toDateString()?t.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):t.toLocaleString([],{dateStyle:"medium",timeStyle:"short"})}const az=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],sz=new Intl.RelativeTimeFormat([],{numeric:"auto"});function Yc(e){if(!e)return"never";const t=Date.now()-e,[n,o]=az.find(([,a])=>t>=a)??[];return n?sz.format(-Math.floor(t/o),n):"just now"}const X0={"in-sync":{icon:Ty,color:"var(--q-positive)",text:"Synced"},syncing:{icon:qh,color:"var(--q-primary)",text:"Syncing",spin:!0},behind:{icon:qh,color:"#9aa0a6",text:"Waiting to sync"},conflict:{icon:ab,color:"var(--q-warning)",text:"Conflict"},"needs-permission":{icon:By,color:"var(--q-warning)",text:"Needs permission"},unavailable:{icon:Ny,color:"var(--q-negative)",text:"Unavailable"}},n0={browser:{icon:Em,label:"Browser storage"},folder:{icon:M0,label:"Folder on disk"},memory:{icon:jy,label:"Memory only"}},rz={saved:"Saved",unsaved:"Unsaved",saving:"Saving",error:"Not saved"},iz={__name:"FileMenu",setup(e){const t=jv("(max-width: 900px)"),n=se(null),o=D(()=>[..._e.value.projects].sort((i,l)=>(l.saved??0)-(i.saved??0)).slice(0,10)),a=i=>Object.assign(Pt,{dialog:!0,tab:i}),s=i=>i().catch(()=>{});async function r(i){const l=i.target.files?.[0];i.target.value="";const c=l&&await um(l);c&&await s(()=>Ur(c,l.name.replace(/(\.project)?\.json$/i,"")))}return(i,l)=>(F(),xe(Ks,{dense:"",class:"file-menu","data-file-menu":""},{default:E(()=>[je((F(),xe(kt,{clickable:"",onClick:l[0]||(l[0]=c=>s(()=>H(Ur)()))},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(qy),{size:16})]),_:1}),S($e,null,{default:E(()=>l[10]||(l[10]=[Z("New")])),_:1})]),_:1})),[[ut]]),H(t)?je((F(),xe(kt,{key:0,clickable:"","data-new-from-example":"",onClick:l[1]||(l[1]=c=>H(Pt).examples=!0)},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(Eh),{size:16})]),_:1}),S($e,null,{default:E(()=>l[11]||(l[11]=[Z("New from Example…")])),_:1})]),_:1})),[[ut]]):(F(),xe(kt,{key:1,clickable:"","data-new-from-example":""},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(Eh),{size:16})]),_:1}),S($e,null,{default:E(()=>l[12]||(l[12]=[Z("New from Example")])),_:1}),S($e,{side:""},{default:E(()=>[S(H(Ff),{size:16})]),_:1}),S(ta,{anchor:"top end",self:"top start",fit:!1},{default:E(()=>[je(S(H0,{dense:"",onPick:l[2]||(l[2]=c=>s(()=>H(Ur)(c)))},null,512),[[ut]])]),_:1})]),_:1})),je((F(),xe(kt,{clickable:"",onClick:l[3]||(l[3]=c=>n.value.click())},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(Fy),{size:16})]),_:1}),S($e,null,{default:E(()=>l[13]||(l[13]=[Z("Open File…")])),_:1})]),_:1})),[[ut]]),S(kt,{clickable:"",disable:!H(_e).projects.length},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(Vy),{size:16})]),_:1}),S($e,null,{default:E(()=>l[14]||(l[14]=[Z("Open Project")])),_:1}),S($e,{side:""},{default:E(()=>[S(H(Ff),{size:16})]),_:1}),S(ta,{anchor:"top end",self:"top start"},{default:E(()=>[S(Ks,{dense:"",style:{"min-width":"200px"}},{default:E(()=>[(F(!0),te(Ve,null,ot(o.value,c=>je((F(),xe(kt,{key:c.id,clickable:"",active:c.id===H(_e).project?.id,onClick:d=>s(()=>H(f0)(c.id))},{default:E(()=>[S($e,null,{default:E(()=>[Z(ye(c.name),1)]),_:2},1024),S($e,{side:"",class:"text-caption"},{default:E(()=>[Z(ye(H(Ka)(c.saved)),1)]),_:2},1024)]),_:2},1032,["active","onClick"])),[[ut]])),128))]),_:1})]),_:1})]),_:1},8,["disable"]),S(Ca),je((F(),xe(kt,{clickable:"",disable:H(_e).readOnly,onClick:l[4]||(l[4]=c=>s(H(h0)))},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(tb),{size:16})]),_:1}),S($e,null,{default:E(()=>l[15]||(l[15]=[Z("Save")])),_:1}),S($e,{side:"",class:"text-caption"},{default:E(()=>l[16]||(l[16]=[Z("Ctrl S")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"",onClick:l[5]||(l[5]=c=>H(Pt).saveAs=!0)},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(eb),{size:16})]),_:1}),S($e,null,{default:E(()=>l[17]||(l[17]=[Z("Save As…")])),_:1}),S($e,{side:"",class:"text-caption"},{default:E(()=>l[18]||(l[18]=[Z("Shift Ctrl S")])),_:1})]),_:1})),[[ut]]),je((F(),xe(kt,{clickable:"",disable:H(_e).untitled||H(_e).save!=="unsaved",onClick:l[6]||(l[6]=c=>s(H(Ag)))},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(Jy),{size:16})]),_:1}),S($e,null,{default:E(()=>l[19]||(l[19]=[Z("Revert")])),_:1})]),_:1},8,["disable"])),[[ut]]),je((F(),xe(kt,{clickable:"","data-export":"",onClick:l[7]||(l[7]=c=>H(Pt).exporting=!0)},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(Cy),{size:16})]),_:1}),S($e,null,{default:E(()=>l[20]||(l[20]=[Z("Export Code…")])),_:1})]),_:1})),[[ut]]),S(Ca),je((F(),xe(kt,{clickable:"",onClick:l[8]||(l[8]=c=>a("projects"))},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(Iy),{size:16})]),_:1}),S($e,null,{default:E(()=>l[21]||(l[21]=[Z("Projects…")])),_:1})]),_:1})),[[ut]]),je((F(),xe(kt,{clickable:"",onClick:l[9]||(l[9]=c=>a("storage"))},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(H(Ay),{size:16})]),_:1}),S($e,null,{default:E(()=>l[22]||(l[22]=[Z("Storage…")])),_:1})]),_:1})),[[ut]]),tr(i.$slots,"default",{},void 0,!0),B("input",{ref_key:"picker",ref:n,type:"file",accept:".json,application/json",hidden:"",onChange:r},null,544)]),_:3}))}},lz=zt(iz,[["__scopeId","data-v-2a46e9a6"]]),cz={key:0,class:"label"},dz={__name:"ShadingSwitch",props:{labelled:Boolean},setup(e){const t=Rt("global_settings"),n=D(()=>t.value.display),o=[{value:"wireframe",label:"Wireframe",hint:"contours",icon:z0},{value:"solid",label:"Solid",hint:"shapes on a neutral grid",icon:T0},{value:"rendered",label:"Rendered",hint:"lit by the World",icon:C0}];return(a,s)=>(F(),xe(vv,{flat:"",class:xt(["shading",{labelled:e.labelled}]),"data-shading":""},{default:E(()=>[(F(),te(Ve,null,ot(o,r=>S(Ne,{key:r.value,flat:"",dense:"","no-caps":"",class:xt({on:(n.value.shading??"solid")===r.value}),"aria-label":r.label,"data-shading-mode":r.value,onClick:i=>n.value.shading=r.value},{default:E(()=>[(F(),xe(Bo(r.icon),{size:18})),e.labelled?(F(),te("span",cz,ye(r.label),1)):Ie("",!0),e.labelled?Ie("",!0):(F(),xe(Ke,{key:1,delay:400},{default:E(()=>[Z(ye(r.label)+": "+ye(r.hint)+" (Z for the pie)",1)]),_:2},1024))]),_:2},1032,["class","aria-label","data-shading-mode","onClick"])),64))]),_:1},8,["class"]))}},uz=zt(dz,[["__scopeId","data-v-667c1fb3"]]),fz={class:"toolbar-room"},hz={class:"viewport-toolbar","data-viewport-toolbar":""},pz={class:"group",role:"radiogroup","aria-label":"Tool"},mz={class:"group"},vz={class:"group"},gz={__name:"ViewportToolbar",setup(e){const t=Rt("viewport"),n=Rt("state"),o=()=>t.frame(n.value.selected_shape_id),a=Rt("global_settings"),s=D(()=>({wireframe:z0,rendered:C0})[a.value.display.shading]??T0),r=[{value:"move",label:"Move",does:"moves it",icon:Xy},{value:"rotate",label:"Rotate",does:"turns it",icon:Zy},{value:"scale",label:"Scale",does:"scales it",icon:nb}];return(i,l)=>(F(),te("div",fz,[B("div",hz,[B("div",pz,[(F(),te(Ve,null,ot(r,c=>S(Ne,{key:c.value,flat:"",class:xt({on:H(t).tool===c.value}),role:"radio","aria-checked":H(t).tool===c.value,"aria-label":c.label,"data-tool":c.value,onClick:d=>H(t).tool=c.value},{default:E(()=>[(F(),xe(Bo(c.icon),{size:20})),S(Ke,{delay:400},{default:E(()=>[Z(ye(c.label)+": a drag on the selection "+ye(c.does),1)]),_:2},1024)]),_:2},1032,["class","aria-checked","aria-label","data-tool","onClick"])),64))]),B("div",mz,[S(Ne,{flat:"","aria-label":"Frame","data-frame":"",onClick:o},{default:E(()=>[S(H(Dy),{size:20})]),_:1}),S(Ne,{flat:"","aria-label":"Undo","data-undo":"",onClick:l[0]||(l[0]=c=>H(t).undo())},{default:E(()=>[S(H(Fm),{size:20})]),_:1}),S(Ne,{flat:"","aria-label":"Redo","data-redo":"",onClick:l[1]||(l[1]=c=>H(t).redo())},{default:E(()=>[S(H(Pm),{size:20})]),_:1})]),B("div",vz,[S(Ne,{flat:"","aria-label":"Shading","data-shading-menu":""},{default:E(()=>[(F(),xe(Bo(s.value),{size:20})),S(ta,{anchor:"top right",self:"bottom right",offset:[0,8]},{default:E(()=>[je(S(uz,{labelled:""},null,512),[[ut]])]),_:1})]),_:1})])])]))}},yz=zt(gz,[["__scopeId","data-v-44b3a5b8"]]),bz={class:"text-subtitle2"},xz={class:"text-caption dim"},_z={key:0,class:"text-warning"},wz={key:1},Sz={key:2,class:"text-warning q-mt-xs"},kz={key:3,class:"text-negative q-mt-xs"},zz={__name:"StorageDetails",setup(e){const t=D(()=>{const{backend:r,folder:i,untitled:l}=_e.value;return l?"Not saved yet: edits are kept for recovery until Save asks where":r==="folder"?`In this browser's storage, synced with the folder "${i.name}"`:r==="memory"?"In memory only: lost when the tab closes":"In this browser's storage"}),n=D(()=>{const{save:r,savedAt:i,keptAt:l}=_e.value;return _e.value.untitled?l?`Recovery kept at ${Ka(l)}`:"No edits yet":r==="unsaved"?l?`Unsaved edits, kept for recovery at ${Ka(l)}`:"Unsaved edits":r==="saving"?"Saving":r==="error"?"The last save failed":`Saved at ${Ka(i)}`}),o=D(()=>{const{sync:r,syncedAt:i,folder:l}=_e.value;return r==="needs-permission"?`The browser asks again before using "${l.name}"`:r==="conflict"?"Changed in both places: Storage shows the choices":`${X0[r]?.text??r}, last at ${Ka(i)}`}),a=r=>Object.assign(Pt,{dialog:!0,tab:r}),s=r=>r().catch(()=>{});return(r,i)=>(F(),xe(go,{class:"storage-details","data-storage-details":""},{default:E(()=>[S(Xt,{class:"q-pb-sm"},{default:E(()=>[B("div",bz,ye(H(_e).project?.name??(H(_e).untitled?"Untitled":"No project open")),1),B("div",xz,ye(t.value),1)]),_:1}),S(Xt,{class:"q-py-none text-body2"},{default:E(()=>[H(_e).readOnly?(F(),te("div",_z,"Open in another tab: changes here are not kept.")):Ie("",!0),B("div",null,ye(n.value),1),H(_e).folder?(F(),te("div",wz,ye(o.value),1)):Ie("",!0),H(_e).warning?(F(),te("div",Sz,ye(H(_e).warning),1)):Ie("",!0),H(_e).error?(F(),te("div",kz,ye(H(_e).error),1)):Ie("",!0)]),_:1}),S(na,{align:"right"},{default:E(()=>[H(_e).sync==="needs-permission"?(F(),xe(Ne,{key:0,flat:"",dense:"","no-caps":"",color:"warning",label:"Allow folder",onClick:i[0]||(i[0]=l=>s(H(lt).allowFolder))})):Ie("",!0),H(_e).folder&&H(_e).sync!=="needs-permission"?(F(),xe(Ne,{key:1,flat:"",dense:"","no-caps":"",label:"Sync now",onClick:i[1]||(i[1]=l=>s(H(lt).syncNow))})):Ie("",!0),S(Ne,{flat:"",dense:"","no-caps":"",label:"Save",disable:H(_e).save==="saved"&&!H(_e).untitled||H(_e).readOnly,onClick:i[2]||(i[2]=l=>s(H(h0)))},{default:E(()=>[S(Ke,null,{default:E(()=>i[5]||(i[5]=[Z("Ctrl+S")])),_:1})]),_:1},8,["disable"]),je(S(Ne,{flat:"",dense:"","no-caps":"",label:"Projects",onClick:i[3]||(i[3]=l=>a("projects"))},null,512),[[ut]]),je(S(Ne,{flat:"",dense:"","no-caps":"",label:"Storage",onClick:i[4]||(i[4]=l=>a("storage"))},null,512),[[ut]])]),_:1})]),_:1}))}},Cp=zt(zz,[["__scopeId","data-v-0d8f4963"]]);function pl(e,t=new WeakMap){if(Object(e)!==e)return e;if(t.has(e))return t.get(e);const n=e instanceof Date?new Date(e):e instanceof RegExp?new RegExp(e.source,e.flags):e instanceof Set?new Set:e instanceof Map?new Map:typeof e.constructor!="function"?Object.create(null):e.prototype!==void 0&&typeof e.prototype.constructor=="function"?e:new e.constructor;if(typeof e.constructor=="function"&&typeof e.valueOf=="function"){const o=e.valueOf();if(Object(o)!==o){const a=new e.constructor(o);return t.set(e,a),a}}return t.set(e,n),e instanceof Set?e.forEach(o=>{n.add(pl(o,t))}):e instanceof Map&&e.forEach((o,a)=>{n.set(a,pl(o,t))}),Object.assign(n,...Object.keys(e).map(o=>({[o]:pl(e[o],t)})))}const Tz=Ot({name:"QPopupEdit",props:{modelValue:{required:!0},title:String,buttons:Boolean,labelSet:String,labelCancel:String,color:{type:String,default:"primary"},validate:{type:Function,default:()=>!0},autoSave:Boolean,cover:{type:Boolean,default:!0},disable:Boolean},emits:["update:modelValue","save","cancel","beforeShow","show","beforeHide","hide"],setup(e,{slots:t,emit:n}){const{proxy:o}=wt(),{$q:a}=o,s=se(null),r=se(""),i=se("");let l=!1;const c=D(()=>nd({initialValue:r.value,validate:e.validate,set:d,cancel:u,updatePosition:h},"value",()=>i.value,z=>{i.value=z}));function d(){e.validate(i.value)!==!1&&(f()===!0&&(n("save",i.value,r.value),n("update:modelValue",i.value)),p())}function u(){f()===!0&&n("cancel",i.value,r.value),p()}function h(){yn(()=>{s.value.updatePosition()})}function f(){return xg(i.value,r.value)===!1}function p(){l=!0,s.value.hide()}function m(){l=!1,r.value=pl(e.modelValue),i.value=pl(e.modelValue),n("beforeShow")}function v(){n("show")}function g(){l===!1&&f()===!0&&(e.autoSave===!0&&e.validate(i.value)===!0?(n("save",i.value,r.value),n("update:modelValue",i.value)):n("cancel",i.value,r.value)),n("beforeHide")}function x(){n("hide")}function w(){const z=t.default!==void 0?[].concat(t.default(c.value)):[];return e.title&&z.unshift(ae("div",{class:"q-dialog__title q-mt-sm q-mb-sm"},e.title)),e.buttons===!0&&z.push(ae("div",{class:"q-popup-edit__buttons row justify-center no-wrap"},[ae(Ne,{flat:!0,color:e.color,label:e.labelCancel||a.lang.label.cancel,onClick:u}),ae(Ne,{flat:!0,color:e.color,label:e.labelSet||a.lang.label.set,onClick:d})])),z}return Object.assign(o,{set:d,cancel:u,show(z){s.value?.show(z)},hide(z){s.value?.hide(z)},updatePosition:h}),()=>{if(e.disable!==!0)return ae(ta,{ref:s,class:"q-popup-edit",cover:e.cover,onBeforeShow:m,onShow:v,onBeforeHide:g,onHide:x,onEscapeKey:u},w)}}}),Mz=()=>ae("svg",{key:"svg",class:"q-radio__bg absolute non-selectable",viewBox:"0 0 24 24"},[ae("path",{d:"M12,22a10,10 0 0 1 -10,-10a10,10 0 0 1 10,-10a10,10 0 0 1 10,10a10,10 0 0 1 -10,10m0,-22a12,12 0 0 0 -12,12a12,12 0 0 0 12,12a12,12 0 0 0 12,-12a12,12 0 0 0 -12,-12"}),ae("path",{class:"q-radio__check",d:"M12,6a6,6 0 0 0 -6,6a6,6 0 0 0 6,6a6,6 0 0 0 6,-6a6,6 0 0 0 -6,-6"})]),Cz=Ot({name:"QRadio",props:{...Kn,...im,...Rl,modelValue:{required:!0},val:{required:!0},label:String,leftLabel:Boolean,checkedIcon:String,uncheckedIcon:String,color:String,keepColor:Boolean,dense:Boolean,disable:Boolean,tabindex:[String,Number]},emits:["update:modelValue"],setup(e,{slots:t,emit:n}){const{proxy:o}=wt(),a=Yn(e,o.$q),s=lm(e,yv),r=se(null),{refocusTargetEl:i,refocusTarget:l}=gv(e,r),c=D(()=>Ha(e.modelValue)===Ha(e.val)),d=D(()=>"q-radio cursor-pointer no-outline row inline no-wrap items-center"+(e.disable===!0?" disabled":"")+(a.value===!0?" q-radio--dark":"")+(e.dense===!0?" q-radio--dense":"")+(e.leftLabel===!0?" reverse":"")),u=D(()=>{const z=e.color!==void 0&&(e.keepColor===!0||c.value===!0)?` text-${e.color}`:"";return`q-radio__inner relative-position q-radio__inner--${c.value===!0?"truthy":"falsy"}${z}`}),h=D(()=>(c.value===!0?e.checkedIcon:e.uncheckedIcon)||null),f=D(()=>e.disable===!0?-1:e.tabindex||0),p=D(()=>{const z={type:"radio"};return e.name!==void 0&&Object.assign(z,{".checked":c.value===!0,"^checked":c.value===!0?"checked":void 0,name:e.name,value:e.val}),z}),m=sd(p);function v(z){z!==void 0&&($n(z),l(z)),e.disable!==!0&&c.value!==!0&&n("update:modelValue",e.val,z)}function g(z){(z.keyCode===13||z.keyCode===32)&&$n(z)}function x(z){(z.keyCode===13||z.keyCode===32)&&v(z)}Object.assign(o,{set:v});const w=Mz();return()=>{const z=h.value!==null?[ae("div",{key:"icon",class:"q-radio__icon-container absolute-full flex flex-center no-wrap"},[ae(Hn,{class:"q-radio__icon",name:h.value})])]:[w];e.disable!==!0&&m(z,"unshift"," q-radio__native q-ma-none q-pa-none");const y=[ae("div",{class:u.value,style:s.value,"aria-hidden":"true"},z)];i.value!==null&&y.push(i.value);const T=e.label!==void 0?ri(t.default,[e.label]):Ft(t.default);return T!==void 0&&y.push(ae("div",{class:"q-radio__label q-anchor--skip"},T)),ae("div",{ref:r,class:d.value,tabindex:f.value,role:"radio","aria-label":e.label,"aria-checked":c.value===!0?"true":"false","aria-disabled":e.disable===!0?"true":void 0,onClick:v,onKeydown:g,onKeyup:x},y)}}}),Rz=()=>ae("div",{key:"svg",class:"q-checkbox__bg absolute"},[ae("svg",{class:"q-checkbox__svg fit absolute-full",viewBox:"0 0 24 24"},[ae("path",{class:"q-checkbox__truthy",fill:"none",d:"M1.73,12.91 8.1,19.28 22.79,4.59"}),ae("path",{class:"q-checkbox__indet",d:"M4,14H20V10H4"})])]),K0=Ot({name:"QCheckbox",props:bv,emits:xv,setup(e){const t=Rz();function n(o,a){const s=D(()=>(o.value===!0?e.checkedIcon:a.value===!0?e.indeterminateIcon:e.uncheckedIcon)||null);return()=>s.value!==null?[ae("div",{key:"icon",class:"q-checkbox__icon-container absolute-full flex flex-center no-wrap"},[ae(Hn,{class:"q-checkbox__icon",name:s.value})])]:[t]}return _v("checkbox",n)}}),Wv={radio:Cz,checkbox:K0,toggle:Ht},Az=Object.keys(Wv);function wf(e,t){if(typeof e=="function")return e;const n=e!==void 0?e:t;return o=>o[n]}const Oz=Ot({name:"QOptionGroup",props:{...Kn,modelValue:{required:!0},options:{type:Array,validator:e=>e.every(gc),default:()=>[]},optionValue:[Function,String],optionLabel:[Function,String],optionDisable:[Function,String],name:String,type:{type:String,default:"radio",validator:e=>Az.includes(e)},color:String,keepColor:Boolean,dense:Boolean,size:String,leftLabel:Boolean,inline:Boolean,disable:Boolean},emits:["update:modelValue"],setup(e,{emit:t,slots:n}){const{proxy:{$q:o}}=wt(),a=Array.isArray(e.modelValue);e.type==="radio"?a===!0&&console.error("q-option-group: model should not be array"):a===!1&&console.error("q-option-group: model should be array in your case");const s=Yn(e,o),r=D(()=>Wv[e.type]),i=D(()=>wf(e.optionValue,"value")),l=D(()=>wf(e.optionLabel,"label")),c=D(()=>wf(e.optionDisable,"disable")),d=D(()=>e.options.map(p=>({val:i.value(p),name:p.name===void 0?e.name:p.name,disable:e.disable||c.value(p),leftLabel:p.leftLabel===void 0?e.leftLabel:p.leftLabel,color:p.color===void 0?e.color:p.color,checkedIcon:p.checkedIcon,uncheckedIcon:p.uncheckedIcon,dark:p.dark===void 0?s.value:p.dark,size:p.size===void 0?e.size:p.size,dense:e.dense,keepColor:p.keepColor===void 0?e.keepColor:p.keepColor}))),u=D(()=>"q-option-group q-gutter-x-sm"+(e.inline===!0?" q-option-group--inline":"")),h=D(()=>{const p={role:"group"};return e.type==="radio"&&(p.role="radiogroup",e.disable===!0&&(p["aria-disabled"]="true")),p});function f(p){t("update:modelValue",p)}return()=>ae("div",{class:u.value,...h.value},e.options.map((p,m)=>{const v=n["label-"+m]!==void 0?()=>n["label-"+m](p):n.label!==void 0?()=>n.label(p):void 0;return ae("div",[ae(r.value,{label:v===void 0?l.value(p):null,modelValue:e.modelValue,"onUpdate:modelValue":f,...d.value[m]},v)])}))}}),Ez=Ot({name:"QBanner",props:{...Kn,inlineActions:Boolean,dense:Boolean,rounded:Boolean},setup(e,{slots:t}){const{proxy:{$q:n}}=wt(),o=Yn(e,n),a=D(()=>"q-banner row items-center"+(e.dense===!0?" q-banner--dense":"")+(o.value===!0?" q-banner--dark q-dark":"")+(e.rounded===!0?" rounded-borders":"")),s=D(()=>`q-banner__actions row items-center justify-end col-${e.inlineActions===!0?"auto":"all"}`);return()=>{const r=[ae("div",{class:"q-banner__avatar col-auto row items-center self-start"},Ft(t.avatar)),ae("div",{class:"q-banner__content col text-body2"},Ft(t.default))],i=Ft(t.action);return i!==void 0&&r.push(ae("div",{class:s.value},i)),ae("div",{class:a.value+(e.inlineActions===!1&&i!==void 0?" q-banner--top-padding":""),role:"alert"},r)}}}),qz={key:0,class:"text-caption dim q-mt-xs"},Pz={class:"row no-wrap"},$z={class:"text-caption dim"},Iz={key:0,class:"text-caption dim q-mt-sm"},Dz=["src"],Bz={key:0,class:"text-caption dim q-ml-lg"},Fz={key:1,class:"text-caption text-warning q-mt-sm"},Nz={class:"q-ml-sm col"},Gz={class:"text-body2"},Vz={class:"text-caption dim"},Uz={class:"col"},Lz={key:3,class:"text-caption text-negative q-mt-sm"},jz={class:"row items-center"},Wz={class:"q-my-sm"},Hz={key:0},Xz={__name:"ProjectsDialog",setup(e){const t=se(null),n=se(!1),o=d=>d().catch(()=>{}),a=[{label:`${n0.browser.label}: kept in this browser, offline`,value:"browser"},{label:`${n0.folder.label}: synced with a folder you pick`,value:"folder",disable:!_e.value.folderSupported}],s=d=>o(d==="folder"?lt.linkFolder:lt.unlinkFolder),r=d=>{Pt.dialog=!1,o(()=>Ur(d))},i=se([]);Te(()=>Pt.dialog&&Pt.tab==="snapshots",async d=>d&&(i.value=await lt.snapshots().catch(()=>null)??[]));const l=d=>{Pt.dialog=!1,o(()=>qg(d))},c=d=>{Pt.dialog=!1,d!==_e.value.project?.id&&o(()=>f0(d))};return(d,u)=>(F(),te(Ve,null,[S(Do,{modelValue:H(Pt).dialog,"onUpdate:modelValue":u[8]||(u[8]=h=>H(Pt).dialog=h)},{default:E(()=>[S(go,{style:{width:"560px","max-width":"95vw"},"data-projects-dialog":""},{default:E(()=>[S(_0,{modelValue:H(Pt).tab,"onUpdate:modelValue":u[0]||(u[0]=h=>H(Pt).tab=h),dense:"",align:"left","active-color":"primary","indicator-color":"primary"},{default:E(()=>[S(Xs,{name:"projects","no-caps":"",label:"Projects"}),S(Xs,{name:"snapshots","no-caps":"",label:"Snapshots"}),S(Xs,{name:"storage","no-caps":"",label:"Storage"})]),_:1},8,["modelValue"]),S(Ca),S(Rm,{modelValue:H(Pt).tab,"onUpdate:modelValue":u[7]||(u[7]=h=>H(Pt).tab=h),animated:""},{default:E(()=>[S(Hr,{name:"projects"},{default:E(()=>[u[16]||(u[16]=B("div",{class:"text-subtitle2 q-mb-xs"},"New from an example",-1)),S(H0,{class:"examples",onPick:r}),u[17]||(u[17]=B("div",{class:"text-subtitle2 q-mt-md"},"Saved projects",-1)),H(_e).projects.length?Ie("",!0):(F(),te("div",qz,"None yet: Save (Ctrl S) keeps the scene as a project.")),S(Ks,{separator:"",class:"q-mt-xs project-list"},{default:E(()=>[(F(!0),te(Ve,null,ot(H(_e).projects,h=>(F(),xe(kt,{key:h.id,clickable:"",active:h.id===H(_e).project?.id,onClick:f=>c(h.id)},{default:E(()=>[S($e,null,{default:E(()=>[S(Iu,null,{default:E(()=>[Z(ye(h.name),1)]),_:2},1024),S(Iu,{caption:""},{default:E(()=>[Z("Saved "+ye(H(Yc)(h.saved)),1),S(Ke,null,{default:E(()=>[Z(ye(H(Ka)(h.saved)),1)]),_:2},1024)]),_:2},1024)]),_:2},1024),S($e,{side:""},{default:E(()=>[B("div",Pz,[S(Ne,{flat:"",dense:"",round:"",size:"sm",onClick:u[1]||(u[1]=gn(()=>{},["stop"]))},{default:E(()=>[S(H(Qy),{size:15}),S(Ke,null,{default:E(()=>u[13]||(u[13]=[Z("Rename")])),_:1}),S(Tz,{"model-value":h.name,"auto-save":"",onSave:f=>o(()=>H(lt).rename(h.id,f))},{default:E(f=>[S(or,{modelValue:f.value,"onUpdate:modelValue":p=>f.value=p,dense:"",autofocus:"",label:"Name",onKeyup:Ls(f.set,["enter"])},null,8,["modelValue","onUpdate:modelValue","onKeyup"])]),_:2},1032,["model-value","onSave"])]),_:2},1024),S(Ne,{flat:"",dense:"",round:"",size:"sm",onClick:gn(f=>o(()=>H(lt).duplicate(h.id)),["stop"])},{default:E(()=>[S(H(Ry),{size:15}),S(Ke,null,{default:E(()=>u[14]||(u[14]=[Z("Duplicate")])),_:1})]),_:2},1032,["onClick"]),S(Ne,{flat:"",dense:"",round:"",size:"sm",onClick:gn(f=>t.value=h,["stop"])},{default:E(()=>[S(H(Bm),{size:15}),S(Ke,null,{default:E(()=>u[15]||(u[15]=[Z("Delete")])),_:1})]),_:2},1032,["onClick"])])]),_:2},1024)]),_:2},1032,["active","onClick"]))),128))]),_:1})]),_:1}),S(Hr,{name:"snapshots"},{default:E(()=>[B("div",$z," Unsaved work on "+ye(H(_e).untitled?"the untitled scene":`"${H(_e).project?.name}"`)+" is kept here each time it is let go, until Reset or the browser clears its storage"+ye(H(_e).persisted?"":" when space runs low")+". ",1),i.value.length?Ie("",!0):(F(),te("div",Iz,"None yet.")),S(Ks,{separator:"",class:"q-mt-xs project-list"},{default:E(()=>[(F(!0),te(Ve,null,ot(i.value,h=>(F(),xe(kt,{key:h.time,clickable:"",onClick:f=>l(h.time)},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[h.thumbnail?(F(),te("img",{key:0,src:h.thumbnail,class:"thumbnail",alt:""},null,8,Dz)):Ie("",!0)]),_:2},1024),S($e,null,{default:E(()=>[S(Iu,null,{default:E(()=>[Z(ye(H(Yc)(h.time)),1)]),_:2},1024),S(Ke,null,{default:E(()=>[Z(ye(H(Ka)(h.time)),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["onClick"]))),128))]),_:1})]),_:1}),S(Hr,{name:"storage"},{default:E(()=>[u[20]||(u[20]=B("div",{class:"text-subtitle2"},"Where projects are kept",-1)),S(Oz,{"model-value":H(_e).backend==="folder"?"folder":"browser",options:a,"onUpdate:modelValue":s},null,8,["model-value"]),H(_e).folderSupported?Ie("",!0):(F(),te("div",Bz,"This browser cannot link folders: use Chrome or Edge.")),H(_e).warning?(F(),te("div",Fz,ye(H(_e).warning),1)):Ie("",!0),H(_e).folder?(F(),xe(go,{key:2,flat:"",bordered:"",class:"q-mt-md"},{default:E(()=>[S(Xt,{class:"row items-center no-wrap"},{default:E(()=>[S(H(M0),{size:22}),B("div",Nz,[B("div",Gz,'"'+ye(H(_e).folder.name)+'"',1),B("div",Vz,ye(H(X0)[H(_e).sync]?.text??H(_e).sync)+", last synced "+ye(H(Ka)(H(_e).syncedAt)),1)])]),_:1}),H(_e).sync==="needs-permission"?(F(),xe(Xt,{key:0,class:"q-pt-none"},{default:E(()=>[S(Ez,{dense:"",class:"warn"},{action:E(()=>[S(Ne,{unelevated:"","no-caps":"",color:"warning",label:"Allow folder",onClick:u[2]||(u[2]=h=>o(H(lt).allowFolder))})]),default:E(()=>[Z(' The browser asks again before this page may use "'+ye(H(_e).folder.name)+'". Work goes on in browser storage meanwhile. ',1)]),_:1})]),_:1})):Ie("",!0),H(_e).conflicts.length?(F(),xe(Xt,{key:1,class:"q-pt-none"},{default:E(()=>[u[18]||(u[18]=B("div",{class:"text-body2 text-warning"},"Changed both here and in the folder:",-1)),(F(!0),te(Ve,null,ot(H(_e).conflicts,h=>(F(),te("div",{key:h.id,class:"row items-center q-mt-xs"},[B("div",Uz,ye(h.name),1),S(Ne,{flat:"",dense:"",size:"sm",label:"Keep browser's",onClick:f=>o(()=>H(lt).resolve(h.id,"browser"))},null,8,["onClick"]),S(Ne,{flat:"",dense:"",size:"sm",label:"Keep folder's",onClick:f=>o(()=>H(lt).resolve(h.id,"folder"))},null,8,["onClick"]),S(Ne,{flat:"",dense:"",size:"sm",label:"Keep both",onClick:f=>o(()=>H(lt).resolve(h.id,"both"))},null,8,["onClick"])]))),128))]),_:1})):Ie("",!0),S(na,null,{default:E(()=>[S(Ne,{flat:"",dense:"","no-caps":"",label:"Sync now",disable:H(_e).sync==="needs-permission",onClick:u[3]||(u[3]=h=>o(H(lt).syncNow))},null,8,["disable"]),S(Ne,{flat:"",dense:"","no-caps":"",label:"Link another folder",onClick:u[4]||(u[4]=h=>o(H(lt).linkFolder))}),S(Ne,{flat:"",dense:"","no-caps":"",label:"Unlink",onClick:u[5]||(u[5]=h=>o(H(lt).unlinkFolder))})]),_:1})]),_:1})):Ie("",!0),H(_e).error?(F(),te("div",Lz,ye(H(_e).error),1)):Ie("",!0),S(Ca,{class:"q-my-md"}),B("div",jz,[u[19]||(u[19]=B("div",{class:"col text-caption dim"},"Clears this app's projects and settings in this browser. Other apps on this site are not touched.",-1)),S(Ne,{outline:"","no-caps":"",color:"negative",label:"Reset this app's data",onClick:u[6]||(u[6]=h=>n.value=!0)})])]),_:1})]),_:1},8,["modelValue"])]),_:1})]),_:1},8,["modelValue"]),S(Do,{"model-value":!!t.value,"onUpdate:modelValue":u[10]||(u[10]=h=>t.value=null)},{default:E(()=>[S(go,{style:{width:"380px"}},{default:E(()=>[S(Xt,{class:"text-body1"},{default:E(()=>[Z('Delete "'+ye(t.value?.name)+'"?',1)]),_:1}),S(Xt,{class:"q-pt-none text-body2"},{default:E(()=>[Z(" It is removed from this browser"+ye(H(_e).folder?` and, at the next sync, from "${H(_e).folder.name}"`:"")+". ",1)]),_:1}),S(na,{align:"right"},{default:E(()=>[je(S(Ne,{flat:"","no-caps":"",label:"Cancel"},null,512),[[ut]]),je(S(Ne,{unelevated:"","no-caps":"",color:"negative",label:"Delete",onClick:u[9]||(u[9]=h=>o(()=>H(Og)(t.value.id)))},null,512),[[ut]])]),_:1})]),_:1})]),_:1},8,["model-value"]),S(Do,{modelValue:n.value,"onUpdate:modelValue":u[12]||(u[12]=h=>n.value=h)},{default:E(()=>[S(go,{style:{width:"460px"},"data-reset-confirm":""},{default:E(()=>[S(Xt,{class:"text-h6"},{default:E(()=>u[21]||(u[21]=[Z("Reset SDF Editor's data?")])),_:1}),S(Xt,{class:"q-pt-none text-body2"},{default:E(()=>[u[22]||(u[22]=Z(" This clears, in this browser only: ")),B("ul",Wz,[(F(!0),te(Ve,null,ot(H(lt).resetScope(),h=>(F(),te("li",{key:h},ye(h),1))),128))]),H(_e).folder?(F(),te("span",Hz,'The folder "'+ye(H(_e).folder.name)+'" on disk keeps its files. ',1)):Ie("",!0),u[23]||(u[23]=Z(" Other apps on this site keep their data. The page then starts again. "))]),_:1}),S(na,{align:"right"},{default:E(()=>[je(S(Ne,{flat:"","no-caps":"",label:"Cancel"},null,512),[[ut]]),S(Ne,{unelevated:"","no-caps":"",color:"negative",label:"Reset",onClick:u[11]||(u[11]=h=>o(H(Eg)))})]),_:1})]),_:1})]),_:1},8,["modelValue"])],64))}},Kz=zt(Xz,[["__scopeId","data-v-7d657603"]]),Yz=["src"],Qz={class:"text-body2 q-mt-sm"},Zz={__name:"RecoveryPrompt",setup(e){const t=n=>n().catch(()=>{});return(n,o)=>(F(),xe(Do,{"model-value":!!H(_e).recovery,persistent:""},{default:E(()=>[S(go,{style:{width:"420px"},"data-recovery-prompt":""},{default:E(()=>[S(Xt,null,{default:E(()=>[o[2]||(o[2]=B("div",{class:"text-h6"},"Pick up where you left off?",-1)),H(_e).recovery?.thumbnail?(F(),te("img",{key:0,src:H(_e).recovery.thumbnail,class:"q-mt-sm",style:{width:"128px","border-radius":"4px"},alt:""},null,8,Yz)):Ie("",!0),B("div",Qz,[H(_e).untitled?(F(),te(Ve,{key:0},[Z("An untitled scene from "+ye(H(Yc)(H(_e).recovery?.time))+" was never saved.",1)],64)):(F(),te(Ve,{key:1},[Z('Unsaved work on "'+ye(H(_e).project?.name)+'" from '+ye(H(Yc)(H(_e).recovery?.time))+" is newer than the saved project.",1)],64))])]),_:1}),S(na,{align:"right"},{default:E(()=>[S(Ne,{flat:"","no-caps":"",label:H(_e).untitled?"Discard":"Open last save",onClick:o[0]||(o[0]=a=>t(H(lt).discardRecovery))},null,8,["label"]),S(Ne,{unelevated:"","no-caps":"",color:"primary",label:"Restore",onClick:o[1]||(o[1]=a=>t(H(Pg)))})]),_:1})]),_:1})]),_:1},8,["model-value"]))}},Jz={class:"places q-mt-md"},e5=["disabled","data-place","onClick"],t5={class:"title"},n5={class:"caption"},o5={__name:"SaveAsDialog",setup(e){const t=se(""),n=se("browser"),o=()=>{t.value=_e.value.project?`${_e.value.project.name} copy`:Pt.suggested,n.value=_e.value.folder?"folder":"browser"},a=D(()=>[{value:"browser",icon:Em,label:"Browser storage",caption:"In this browser, on this device",disable:!!_e.value.folder},{value:"folder",icon:M0,label:"Folder on disk",caption:_e.value.folder?`Synced with "${_e.value.folder.name}"`:_e.value.folderSupported?"Pick a folder to keep projects in":"Needs Chrome or Edge on a computer",disable:!_e.value.folderSupported}]);async function s(){if(t.value.trim())try{await $g(t.value.trim(),n.value),Pt.saveAs=!1}catch{}}return(r,i)=>(F(),xe(Do,{modelValue:H(Pt).saveAs,"onUpdate:modelValue":i[1]||(i[1]=l=>H(Pt).saveAs=l),onShow:o},{default:E(()=>[S(go,{class:"save-as","data-save-as":""},{default:E(()=>[S(Xt,{class:"text-h6"},{default:E(()=>[Z("Save "+ye(H(_e).untitled?"":"a copy ")+"as",1)]),_:1}),S(Xt,{class:"q-pt-none"},{default:E(()=>[S(or,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),dense:"",outlined:"",autofocus:"",label:"Name",onKeyup:Ls(s,["enter"])},null,8,["modelValue"]),B("div",Jz,[(F(!0),te(Ve,null,ot(a.value,l=>(F(),te("button",{key:l.value,class:xt(["place",{on:n.value===l.value}]),disabled:l.disable,"data-place":l.value,onClick:c=>n.value=l.value},[(F(),xe(Bo(l.icon),{size:22})),B("span",t5,ye(l.label),1),B("span",n5,ye(l.caption),1)],10,e5))),128))])]),_:1}),S(na,{align:"right"},{default:E(()=>[je(S(Ne,{flat:"","no-caps":"",label:"Cancel"},null,512),[[ut]]),S(Ne,{unelevated:"","no-caps":"",color:"primary",label:"Save",disable:!t.value.trim(),"data-save-as-confirm":"",onClick:s},null,8,["disable"])]),_:1})]),_:1})]),_:1},8,["modelValue"]))}},a5=zt(o5,[["__scopeId","data-v-8fb67ab5"]]),s5={__name:"DiscardPrompt",setup(e){function t(o){Pt.discard?.resolve(o),Pt.discard=null}function n(){t(!1),Pt.saveAs=!0}return(o,a)=>(F(),xe(Do,{"model-value":!!H(Pt).discard,"onUpdate:modelValue":a[2]||(a[2]=s=>s||t(!1))},{default:E(()=>[S(go,{class:"discard","data-discard-prompt":""},{default:E(()=>[S(Xt,null,{default:E(()=>a[3]||(a[3]=[B("div",{class:"text-h6"},"Discard the untitled scene?",-1),B("div",{class:"text-body2 q-mt-sm"},"Its edits were never saved. Save it first to keep them.",-1)])),_:1}),S(na,{align:"right"},{default:E(()=>[S(Ne,{flat:"","no-caps":"",label:"Cancel",onClick:a[0]||(a[0]=s=>t(!1))}),S(Ne,{flat:"","no-caps":"",color:"negative",label:"Discard",onClick:a[1]||(a[1]=s=>t(!0))}),S(Ne,{unelevated:"","no-caps":"",color:"primary",label:"Save…",onClick:n})]),_:1})]),_:1})]),_:1},8,["model-value"]))}},r5=zt(s5,[["__scopeId","data-v-130ea532"]]),i5={class:"row q-gutter-xs"},l5={__name:"StartDialog",setup(e){const t=D(()=>[..._e.value.projects].sort((s,r)=>(r.saved??0)-(s.saved??0)).slice(0,6)),n=se(lt.prefs.get("examplesAtStart")??!0);Te(n,s=>lt.prefs.set("examplesAtStart",s));const o=s=>s().catch(()=>{});function a(s){Pt.examples=!1,o(()=>Ur(s))}return(s,r)=>(F(),xe(Do,{modelValue:H(Pt).examples,"onUpdate:modelValue":r[1]||(r[1]=i=>H(Pt).examples=i)},{default:E(()=>[S(go,{class:"start","data-start":""},{default:E(()=>[S(Xt,{class:"row items-center q-pb-sm"},{default:E(()=>[r[2]||(r[2]=B("div",{class:"text-h6 col"},"Start from an example",-1)),je((F(),xe(Ne,{flat:"",round:"",dense:"","aria-label":"Close"},{default:E(()=>[S(H(rb),{size:18})]),_:1})),[[ut]])]),_:1}),S(Xt,{class:"q-pt-none"},{default:E(()=>[S(H0,{onPick:a})]),_:1}),t.value.length?(F(),xe(Xt,{key:0,class:"q-pt-none"},{default:E(()=>[r[3]||(r[3]=B("div",{class:"text-subtitle2 q-mb-xs"},"Recent projects",-1)),B("div",i5,[(F(!0),te(Ve,null,ot(t.value,i=>je((F(),xe(Ne,{key:i.id,outline:"",dense:"","no-caps":"",label:i.name,onClick:l=>o(()=>H(f0)(i.id))},null,8,["label","onClick"])),[[ut]])),128))])]),_:1})):Ie("",!0),S(Xt,{class:"row items-center q-pt-none text-caption"},{default:E(()=>[r[4]||(r[4]=B("div",{class:"col"},"Or drop a scene file anywhere in the editor.",-1)),S(K0,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=i=>n.value=i),dense:"",label:"Show at start"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1},8,["modelValue"]))}},c5=zt(l5,[["__scopeId","data-v-f310a2ea"]]),d5={key:0,class:"drop","data-drop-overlay":""},u5={class:"text-h6 q-mt-sm"},f5={__name:"DropOverlay",setup(e){const t=se(!1),n=se("");let o=0;const a=p=>[...p.dataTransfer?.types??[]].includes("Files");function s(p){a(p)&&(o++,t.value=!0)}function r(p){a(p)&&(o=Math.max(0,o-1),t.value=o>0)}function i(p){a(p)&&p.preventDefault()}async function l(p){if(!a(p))return;p.preventDefault(),o=0,t.value=!1;const m=p.dataTransfer.files[0];if(m&&Ig(m))return u(m);const v=m&&await um(m);if(v)return Ur(v,m.name.replace(/(\.project)?\.json$/i,""));n.value=m?.name??"That",setTimeout(()=>n.value="",2500)}const c=se(null),d=se(!1);function u(p){const m=lt.prefs.get("droppedModel","ask");if(m!=="ask")return uh(p,m);d.value=!1,c.value=p}function h(p){d.value&&lt.prefs.set("droppedModel",p),uh(c.value,p),c.value=null}const f={dragenter:s,dragleave:r,dragover:i,drop:l};return Fn(()=>Object.entries(f).forEach(([p,m])=>addEventListener(p,m))),At(()=>Object.entries(f).forEach(([p,m])=>removeEventListener(p,m))),(p,m)=>(F(),te(Ve,null,[(F(),xe(ml,{to:"body"},[t.value||n.value?(F(),te("div",d5,[B("div",{class:xt(["card",{refused:n.value}])},[(F(),xe(Bo(n.value?H($y):H(Py)),{size:40})),B("div",u5,ye(n.value?`${n.value} is not a scene or a model`:"Drop to open"),1),m[4]||(m[4]=B("div",{class:"text-body2 q-mt-xs"},"A scene JSON or project.json opens as an untitled scene. A .glb or .gltf model joins this scene or opens as a new one.",-1))],2)])):Ie("",!0)])),S(Do,{"model-value":!!c.value,dark:"","onUpdate:modelValue":m[3]||(m[3]=v=>v||(c.value=null))},{default:E(()=>[S(go,{dark:"",class:"q-pa-sm","data-model-drop":""},{default:E(()=>[S(Xt,{class:"text-subtitle1"},{default:E(()=>[Z(ye(c.value?.name),1)]),_:1}),S(Xt,{class:"q-pt-none"},{default:E(()=>m[5]||(m[5]=[Z("Add this model to the scene, or open it as a new scene?")])),_:1}),S(na,{align:"between"},{default:E(()=>[S(K0,{modelValue:d.value,"onUpdate:modelValue":m[0]||(m[0]=v=>d.value=v),dense:"",dark:"",label:"Remember my choice"},null,8,["modelValue"]),B("div",null,[S(Ne,{flat:"","no-caps":"",label:"New scene",onClick:m[1]||(m[1]=v=>h("new"))}),S(Ne,{flat:"","no-caps":"",color:"primary",label:"Add to scene",onClick:m[2]||(m[2]=v=>h("add"))})])]),_:1})]),_:1})]),_:1},8,["model-value"])],64))}},h5=zt(f5,[["__scopeId","data-v-ba2a6215"]]),p5={key:0,class:"q-ml-xs text-caption"},m5={key:0,class:"q-ml-xs text-caption"},v5={__name:"StorageStatus",props:{compact:Boolean},setup(e){const t=se(!1),n=D(()=>_e.value.readOnly?"Read only":_e.value.untitled&&_e.value.save==="saved"?"New":rz[_e.value.save]),o=D(()=>n0[_e.value.backend]),a=D(()=>_e.value.folder?X0[_e.value.sync]??null:null),s=D(()=>_e.value.sync==="conflict"?`${_e.value.conflicts.length} conflict${_e.value.conflicts.length===1?"":"s"}`:a.value?.text);return(r,i)=>(F(),te(Ve,null,[B("div",{class:"storage-status row items-center no-wrap cursor-pointer q-px-sm","data-storage-status":"",onClick:i[0]||(i[0]=l=>t.value=e.compact)},[(F(),xe(Bo(o.value.icon),{size:15,color:H(_e).persistent?void 0:"var(--q-warning)"},null,8,["color"])),B("span",{class:xt(["q-ml-xs ellipsis project-name",{compact:e.compact}])},ye(H(_e).project?.name??(H(_e).untitled?"Untitled":"No project")),3),B("span",{class:xt(["save-dot q-ml-sm",`save-${H(_e).untitled&&H(_e).save==="saved"?"new":H(_e).save}`])},null,2),e.compact?Ie("",!0):(F(),te("span",p5,ye(n.value),1)),a.value?(F(),te(Ve,{key:1},[(F(),xe(Bo(a.value.icon),{class:xt(["q-ml-sm",{spin:a.value.spin}]),size:15,color:a.value.color},null,8,["color","class"])),e.compact?Ie("",!0):(F(),te("span",m5,ye(s.value),1))],64)):Ie("",!0),e.compact?Ie("",!0):(F(),xe(Ke,{key:2},{default:E(()=>[Z(ye(o.value.label)+ye(H(_e).folder?` "${H(_e).folder.name}"`:"")+": click for details",1)]),_:1})),e.compact?Ie("",!0):(F(),xe(ta,{key:3,anchor:"bottom right",self:"top right",offset:[0,4]},{default:E(()=>[S(Cp)]),_:1}))]),e.compact?(F(),xe(Do,{key:0,modelValue:t.value,"onUpdate:modelValue":i[1]||(i[1]=l=>t.value=l),position:"bottom"},{default:E(()=>[S(Cp)]),_:1},8,["modelValue"])):Ie("",!0),S(Kz),S(a5),S(r5),S(c5),S(h5),S(Zz)],64))}},g5=zt(v5,[["__scopeId","data-v-6fa66c0c"]]),y5={class:"node-preview"},b5={key:0,class:"slice-bar row items-center no-wrap q-gutter-x-sm"},x5=300,_5={__name:"NodePreview",setup(e){const t=[{label:"Shaded",value:"shaded"},{label:"Distance",value:"distance"}],n=["x","y","z"].map(b=>({label:b.toUpperCase(),value:b})),o=Rt("engine"),a=Rt("sdf_scene"),s=Rt("state"),r=Rt("global_settings"),i=(b,O)=>{const k=se(JSON.parse(localStorage.getItem(b)??JSON.stringify(O)));return Te(k,$=>localStorage.setItem(b,JSON.stringify($))),k},l=i("preview-open",!matchMedia("(max-width: 900px)").matches),c=i("preview-height",160),d=i("preview-mode","shaded"),u=se("z"),h=se(0),f=se(1),p=se(null),m=se(null),v=to(null),g=()=>a.value?.findNodeById(s.value.selected_shape_id)??a.value?.root;function x({reframe:b}){v.value?.setNode(g(),{reframe:b}),f.value=v.value?.reach()??1}function w(b){v.value?.dispose(),v.value=null,!(!b||b.isDisposed||!m.value)&&(v.value=N4({engine:b,canvas:m.value,march:()=>({...r.value.display.raymarch,resolution_multiplier:1,debug:"none"})}),Object.assign(v.value.view,{mode:d.value,axis:u.value,offset:h.value}),v.value.setVisible(l.value),x({reframe:!0}))}Te(()=>s.value.selected_shape_id,()=>{h.value=0,x({reframe:!0})});let z=null;const y=()=>{clearTimeout(z),z=setTimeout(()=>x({reframe:!1}),x5)};let T=null;Te(a,(b,O)=>{O?.onNeedsRedrawObservable.remove(T),T=b?.onNeedsRedrawObservable.add(y),b&&w(o.value)},{immediate:!0,flush:"sync"}),Te(d,b=>{v.value.view.mode=b,v.value.frame()}),Te(u,b=>{v.value.view.axis=b,h.value=0,v.value.frame(),f.value=v.value.reach()}),Te(h,b=>v.value.view.offset=b),Te(l,b=>v.value?.setVisible(b));const A=new ResizeObserver(([b])=>{const O=Math.min(1.5,devicePixelRatio);m.value.width=Math.max(1,Math.round(b.contentRect.width*O)),m.value.height=Math.max(1,Math.round(b.contentRect.height*O))});function P(b,O){b.target.setPointerCapture(b.pointerId);let k=b;const $=I=>{O(I.clientX-k.clientX,I.clientY-k.clientY),k=I};b.target.addEventListener("pointermove",$),b.target.addEventListener("pointerup",()=>b.target.removeEventListener("pointermove",$),{once:!0})}const _=b=>P(b,(O,k)=>v.value?.orbit(O*.01,k*.01)),C=b=>P(b,(O,k)=>c.value=Math.min(600,Math.max(80,c.value+k))),M=b=>v.value?.zoom(Math.pow(1.1,Math.sign(b.deltaY)));return Fn(()=>{A.observe(m.value),a.value&&w(o.value)}),At(()=>{A.disconnect(),clearTimeout(z),a.value?.onNeedsRedrawObservable.remove(T),v.value?.dispose()}),(b,O)=>(F(),te("div",y5,[B("div",{class:"preview-header row items-center no-wrap",onClick:O[2]||(O[2]=k=>l.value=!H(l))},[S(Hn,{name:H(l)?"mdi-chevron-down":"mdi-chevron-right",size:"xs"},null,8,["name"]),O[6]||(O[6]=B("span",{class:"text-caption q-ml-xs"},"Preview",-1)),S(wl),je(S(Wf,{modelValue:H(d),"onUpdate:modelValue":O[0]||(O[0]=k=>_g(d)?d.value=k:null),dense:"",flat:"","no-caps":"",size:"sm","toggle-color":"amber",options:t,onClick:O[1]||(O[1]=gn(()=>{},["stop"]))},null,8,["modelValue"]),[[ea,H(l)]])]),je(B("div",{ref_key:"stage",ref:p,class:"preview-stage",style:sn({height:`${H(c)}px`})},[B("canvas",{ref_key:"canvas",ref:m,title:"Drag to orbit, wheel to zoom, double-click to frame",onPointerdown:_,onWheel:gn(M,["prevent"]),onDblclick:O[3]||(O[3]=k=>v.value?.frame())},null,544),B("div",{class:"preview-resize",onPointerdown:C},null,32)],4),[[ea,H(l)]]),H(l)&&H(d)==="distance"?(F(),te("div",b5,[S(Wf,{modelValue:u.value,"onUpdate:modelValue":O[4]||(O[4]=k=>u.value=k),dense:"",flat:"",size:"xs","toggle-color":"amber",options:H(n)},null,8,["modelValue","options"]),S(Nv,{modelValue:h.value,"onUpdate:modelValue":O[5]||(O[5]=k=>h.value=k),dark:"",dense:"",class:"col",min:-f.value,max:f.value,step:f.value/200},null,8,["modelValue","min","max","step"])])):Ie("",!0)]))}},w5=zt(_5,[["__scopeId","data-v-5b714e1f"]]),S5={class:"material"},k5={class:"colour"},z5=["value"],T5={class:"column"},M5={class:"code"},C5={class:"presets"},R5=["aria-label","onClick"],A5={key:1,class:"swatch"},O5=["value","onInput"],E5={__name:"MaterialPanel",props:{material:{type:Object,required:!0}},setup(e){const t=e,n=["#ffffff","#9e9e9e","#212121","#e53935","#fb8c00","#fdd835","#43a047","#1e88e5","#8e24aa","#f48fb1"],o=h=>Math.round(Math.min(1,Math.max(0,h??0))*255).toString(16).padStart(2,"0"),a=D(()=>u({r:t.material.r??1,g:t.material.g??1,b:t.material.b??1})),s=h=>({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255}),r=h=>Object.assign(t.material,h),i=D(()=>E0({...t.material})),l=Object.fromEntries(Object.entries(bc).filter(([,h])=>!("default"in h)).map(([h,f])=>{const p=Object.keys(f).find(m=>m.startsWith("is"));return[h,{on:p,rest:Object.keys(f).filter(m=>m!==p)}]})),c=(h,f,p)=>r({[h]:{...t.material[h]??{},[f]:p}}),d=h=>h.replace(/^is|Enabled$/g,"").replace(/([A-Z])/g," $1").replace(/^./,f=>f.toUpperCase()).trim(),u=h=>`#${o(h.r)}${o(h.g)}${o(h.b)}`;return(h,f)=>(F(),te("div",S5,[B("div",k5,[B("label",{class:"pick",style:sn({background:a.value})},[B("input",{type:"color",value:a.value,"aria-label":"Colour",onInput:f[0]||(f[0]=p=>r(s(p.target.value)))},null,40,z5)],4),B("div",T5,[f[4]||(f[4]=B("span",null,"Colour",-1)),B("span",M5,ye(a.value),1)])]),B("div",C5,[(F(),te(Ve,null,ot(n,p=>B("button",{key:p,type:"button",style:sn({background:p}),"aria-label":p,class:xt({on:p===a.value}),onClick:m=>r(s(p))},null,14,R5)),64))]),S(_a,{"model-value":e.material.a??1,label:"Opacity",min:0,max:1,step:.01,"onUpdate:modelValue":f[1]||(f[1]=p=>r({a:p}))},null,8,["model-value"]),S(_a,{"model-value":i.value.metallic,label:"Metallic",min:0,max:1,step:.01,"onUpdate:modelValue":f[2]||(f[2]=p=>r({metallic:p}))},null,8,["model-value"]),S(_a,{"model-value":i.value.roughness,label:"Roughness",min:0,max:1,step:.01,"onUpdate:modelValue":f[3]||(f[3]=p=>r({roughness:p}))},null,8,["model-value"]),(F(!0),te(Ve,null,ot(H(l),(p,m)=>(F(),te("section",{key:m,class:"layer"},[S(Ht,{"model-value":i.value[m][p.on],dense:"",dark:"",label:d(m),"onUpdate:modelValue":v=>c(m,p.on,v)},null,8,["model-value","label","onUpdate:modelValue"]),i.value[m][p.on]?(F(!0),te(Ve,{key:0},ot(p.rest,v=>(F(),te(Ve,{key:v},[typeof i.value[m][v]=="boolean"?(F(),xe(Ht,{key:0,"model-value":i.value[m][v],dense:"",dark:"",label:d(v),"onUpdate:modelValue":g=>c(m,v,g)},null,8,["model-value","label","onUpdate:modelValue"])):"r"in Object(i.value[m][v])?(F(),te("label",A5,[B("input",{type:"color",value:u(i.value[m][v]),onInput:g=>c(m,v,s(g.target.value))},null,40,O5),Z(" "+ye(d(v)),1)])):"x"in Object(i.value[m][v])?(F(),te(Ve,{key:2},ot(["x","y"],g=>S(_a,{key:g,"model-value":i.value[m][v][g],label:`${d(v)} ${g}`,min:-1,max:1,step:.01,"onUpdate:modelValue":x=>c(m,v,{...i.value[m][v],[g]:x})},null,8,["model-value","label","onUpdate:modelValue"])),64)):(F(),xe(_a,{key:3,"model-value":i.value[m][v],label:d(v),min:H(bc)[m][v].min,max:H(bc)[m][v].max,step:.01,"onUpdate:modelValue":g=>c(m,v,g)},null,8,["model-value","label","min","max","onUpdate:modelValue"]))],64))),128)):Ie("",!0)]))),128))]))}},q5=zt(E5,[["__scopeId","data-v-17e06910"]]);function P5(e,t,n=!0){let o;Fn(()=>{n&&e(),o=setInterval(e,t)}),Jp(()=>{clearInterval(o)})}const $5={name:"EditorOverlay",components:{MobileSheet:Vk,FileMenu:lz,ViewportToolbar:yz,Menu:Ly,Settings:$m,CircleHelp:My,ListTree:qm,SlidersHorizontal:Dm,Undo2:Fm,Redo2:Pm,GripVertical:Gy,Trash2:Bm,StorageStatus:g5,SceneOutliner:mS,PropertyField:DS,CheatSheetOverlay:NS,GlobalSettingsPane:Mk,SidePane:Ok,NodePreview:w5,MaterialPanel:q5,ExportDialog:wv},inject:["sdf_scene","adapter","state","viewport"],setup(){const{orientation:e}=Jk(),t=se(new Date);P5(()=>{t.value=new Date},6e4);const n=D(()=>{const s=t.value,i=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][s.getDay()],l=String(s.getDate()).padStart(2,"0"),c=String(s.getHours()).padStart(2,"0"),d=String(s.getMinutes()).padStart(2,"0");return`${i} ${l}, ${c}:${d}`}),o=jv("(max-width: 900px)"),a=D(()=>e.value?.startsWith("portrait")??!1);return{time:t,orientation:e,portrait:a,narrow:o,formattedTime:n,ui:Pt}},data(){return{PROPERTY_TABS:[{name:"object",icon:"mdi-cube-outline",label:"Node"},{name:"material",icon:"mdi-palette-outline",label:"Material"},{name:"modifiers",icon:"mdi-wrench-outline",label:"Modifiers"}],splitWidth:70,splitPanelHeight:35,activeTab:"object",draggingId:null,fabPos:[18,18],draggingFab:!1,showSettings:lt.prefs.get("settings-pane-open",localStorage.getItem("settings-pane-open")!=="false"),showSide:lt.prefs.get("side-pane-open",!0),showHeader:lt.prefs.get("header-open",!0),movingModifier:null,dropAt:null,VISIBILITY:[{kind:"viewport",label:"Show in viewport",on:Co(Hy),off:Co(Wy)},{kind:"render",label:"Show when Rendered",on:Co(Om),off:Co(Am)}],PANE_TOGGLES:[{pane:"left",label:"Settings (T)",icon:Co(Ky)},{pane:"right",label:"Scene and properties (N)",icon:Co(Yy)},{pane:"both",label:"Viewport only (Ctrl Space); Ctrl Alt Space hides this bar too",icon:Co(Uy)}],showCheatSheet:!1,sheet:{open:!1,tab:"tree"}}},watch:{showSettings(e){lt.prefs.set("settings-pane-open",e)},showSide(e){lt.prefs.set("side-pane-open",e)},showHeader(e){lt.prefs.set("header-open",e)},"sheet.open"(){this.coverViewport()},narrow(){this.coverViewport()},orientation(e,t){debugger}},computed:{selected(){return this.sdf_scene?.findNodeById(this.state.selected_shape_id)??null}},provide(){return{draggingId:()=>this.draggingId,startDrag:this.startDrag,validateDrop:this.validateDrop,doMove:this.doMove,doSelect:this.doSelect}},mounted(){window.addEventListener("keydown",this.paneKey)},beforeUnmount(){window.removeEventListener("keydown",this.paneKey)},methods:{opIcon:Kc,dropModifier(e){this.movingModifier!==null&&this.selected.moveModifier(this.movingModifier,e),this.movingModifier=this.dropAt=null},kindColour:e=>Dv[Je[e]?.kind]?.color??"#888",pane(e){return{left:this.showSettings,right:this.showSide,both:!this.showSettings&&!this.showSide}[e]},togglePane(e,t=!1){if(e==="left")this.showSettings=!this.showSettings;else if(e==="right")this.showSide=!this.showSide;else{const n=t?!this.showHeader:this.pane("both");this.showSettings=this.showSide=n,(t||n)&&(this.showHeader=n)}},paneKey(e){if(this.narrow||e.target.closest?.("input, textarea, [contenteditable]"))return;const t=e.key.toLowerCase(),n=e.ctrlKey||e.metaKey,o=n&&t===" "?"both":!n&&!e.altKey&&!e.shiftKey&&{t:"left",n:"right"}[t];o&&(e.preventDefault(),this.togglePane(o,o==="both"&&e.altKey))},showSheet(e){this.sheet={open:!(this.sheet.open&&this.sheet.tab===e),tab:e}},coverViewport(){this.$nextTick(()=>{const e=this.narrow&&this.sheet.open&&document.querySelector("[data-mobile-sheet]");this.viewport.sheet=e?Co(e):null})},openSettings(){this.narrow?this.showSheet("settings"):this.showSettings=!this.showSettings},findById(e,t=this.sdf_scene.root){if(t.id===e)return t;for(const n of t.children||[]){const o=this.findById(e,n);if(o)return o}return null},isGroupOp(e){return Object.prototype.hasOwnProperty.call(eo.BOOLEAN_OPS,e)},validateDrop(e){const t=this.findById(e);return t&&this.isGroupOp(t.op)},startDrag(e){this.draggingId=e},doMove(e){const t=this.draggingId;if(!t||t===e){this.draggingId=null;return}const n=(r,i,l=null)=>{if(r.id===i)return{node:r,parent:l};for(const c of r.children||[]){const d=n(c,i,r);if(d)return d}},o=n(this.sdf_scene.root,t),a=this.findById(e);if(!o?.parent||!a){this.draggingId=null;return}const s=o.parent.children;s.splice(s.findIndex(r=>r.id===t),1),a.children=a.children||[],a.children.push(o.node),this.draggingId=null},doSelect(e){this.state.selected_shape_id=e.id},addNode(e,t){const n=this.findById(e);if(!n)return console.warn("Parent not found:",e);const o=this.makeConfigFromLib(t);n.children=n.children||[],n.addChild(o)}}},I5={class:"shell-bar"},D5={class:"q-px-sm"},B5={class:"shell-body"},F5={class:"column no-wrap",style:{height:"100%"}},N5={class:"text-subtitle2 q-mb-sm"},G5={key:1,class:"hint"},V5={key:0},U5={key:1,class:"hint"},L5=["onDragover","onDragleave","onDrop"],j5=["onDragstart"],W5=["aria-label","aria-pressed","onClick"],H5=["onClick"];function X5(e,t,n,o,a,s){const r=jt("Menu"),i=jt("Settings"),l=jt("CircleHelp"),c=jt("FileMenu"),d=jt("StorageStatus"),u=jt("Undo2"),h=jt("Redo2"),f=jt("ListTree"),p=jt("SlidersHorizontal"),m=jt("GlobalSettingsPane"),v=jt("CheatSheetOverlay"),g=jt("ExportDialog"),x=jt("MobileSheet"),w=jt("ViewportToolbar"),z=jt("SidePane"),y=jt("SceneOutliner"),T=jt("NodePreview"),A=jt("property-field"),P=jt("MaterialPanel"),_=jt("GripVertical"),C=jt("Trash2");return F(),te("div",{class:xt(["shell absolute-full",{narrow:o.narrow,bare:!a.showHeader&&!o.narrow}])},[je(B("header",I5,[o.narrow?(F(),xe(gh,{key:0,class:"fit narrow-bar","data-narrow-bar":""},{default:E(()=>[S(Ne,{flat:"","aria-label":"Menu"},{default:E(()=>[S(r,{size:20}),S(ta,null,{default:E(()=>[S(c,null,{default:E(()=>[S(Ca),je((F(),xe(kt,{clickable:"",onClick:s.openSettings},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(i,{size:16})]),_:1}),S($e,null,{default:E(()=>t[17]||(t[17]=[Z("Settings")])),_:1})]),_:1},8,["onClick"])),[[ut]]),je((F(),xe(kt,{clickable:"",onClick:t[0]||(t[0]=M=>a.showCheatSheet=!0)},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(l,{size:16})]),_:1}),S($e,null,{default:E(()=>t[18]||(t[18]=[Z("Help")])),_:1})]),_:1})),[[ut]])]),_:1})]),_:1})]),_:1}),S(d,{compact:""}),S(wl),a.sheet.open?(F(),te(Ve,{key:0},[S(Ne,{flat:"","aria-label":"Undo",onClick:t[1]||(t[1]=M=>s.viewport.undo())},{default:E(()=>[S(u,{size:20})]),_:1}),S(Ne,{flat:"","aria-label":"Redo",onClick:t[2]||(t[2]=M=>s.viewport.redo())},{default:E(()=>[S(h,{size:20})]),_:1})],64)):Ie("",!0),S(Ne,{flat:"","aria-label":"Scene",class:xt({on:a.sheet.open&&a.sheet.tab==="tree"}),onClick:t[3]||(t[3]=M=>s.showSheet("tree"))},{default:E(()=>[S(f,{size:20})]),_:1},8,["class"]),S(Ne,{flat:"","aria-label":"Properties",class:xt({on:a.sheet.open&&a.sheet.tab==="props"}),onClick:t[4]||(t[4]=M=>s.showSheet("props"))},{default:E(()=>[S(p,{size:20})]),_:1},8,["class"])]),_:1})):(F(),xe(gh,{key:1,class:"fit"},{default:E(()=>[t[20]||(t[20]=B("div",{class:"q-px-xs text-weight-medium"},"SDF Editor",-1)),S(Ne,{flat:"",dense:"","no-caps":"",label:"File",class:"q-ml-sm","data-file":""},{default:E(()=>[S(ta,null,{default:E(()=>[S(c,null,{default:E(()=>[S(Ca),je((F(),xe(kt,{clickable:"",onClick:s.openSettings},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(i,{size:16})]),_:1}),S($e,null,{default:E(()=>[Z(ye(a.showSettings?"Hide settings":"Settings"),1)]),_:1})]),_:1},8,["onClick"])),[[ut]]),je((F(),xe(kt,{clickable:"",onClick:t[5]||(t[5]=M=>a.showCheatSheet=!0)},{default:E(()=>[S($e,{avatar:""},{default:E(()=>[S(l,{size:16})]),_:1}),S($e,null,{default:E(()=>t[19]||(t[19]=[Z("Help")])),_:1})]),_:1})),[[ut]])]),_:1})]),_:1})]),_:1}),S(wl),(F(!0),te(Ve,null,ot(a.PANE_TOGGLES,M=>(F(),xe(Ne,{key:M.pane,flat:"",dense:"","aria-label":M.label,class:xt({on:s.pane(M.pane)}),onClick:b=>s.togglePane(M.pane)},{default:E(()=>[(F(),xe(Bo(M.icon),{size:16})),S(Ke,null,{default:E(()=>[Z(ye(M.label),1)]),_:2},1024)]),_:2},1032,["aria-label","class","onClick"]))),128)),S(d),B("div",D5,ye(o.formattedTime),1)]),_:1}))],512),[[ea,a.showHeader||o.narrow]]),B("div",B5,[S(Mh,{"before-class":"sdfe-do-not-overflow","after-class":"se_column",class:xt(["fill",{"sheet-mode":o.narrow,"right-hidden":!a.showSide&&!o.narrow}]),horizontal:o.portrait,modelValue:a.splitWidth,"onUpdate:modelValue":t[16]||(t[16]=M=>a.splitWidth=M)},ch({before:E(()=>[S(z,{open:a.showSettings&&!o.narrow,"storage-key":"settings-pane-width"},{pane:E(()=>[o.narrow?Ie("",!0):(F(),xe(m,{key:0}))]),default:E(()=>[S(v,{modelValue:a.showCheatSheet,"onUpdate:modelValue":t[6]||(t[6]=M=>a.showCheatSheet=M)},null,8,["modelValue"]),S(g,{node:o.ui.exporting?s.sdf_scene.root:null,onClose:t[7]||(t[7]=M=>o.ui.exporting=!1)},null,8,["node"]),je(B("div",null,[S(x,{open:a.sheet.open,"onUpdate:open":t[8]||(t[8]=M=>a.sheet.open=M),tab:a.sheet.tab,"onUpdate:tab":t[9]||(t[9]=M=>a.sheet.tab=M)},ch({_:2},[o.narrow?{name:"settings",fn:E(()=>[S(m)]),key:"0"}:void 0]),1032,["open","tab"])],512),[[ea,o.narrow]]),tr(e.$slots,"default",{},void 0,!0),o.narrow&&!a.sheet.open?(F(),xe(w,{key:0})):Ie("",!0)]),_:3},8,["open"])]),_:2},[s.sdf_scene?{name:"after",fn:E(()=>[S(Mh,{"before-class":"se_panel","after-class":"se_panel",id:"splitter_view",modelValue:a.splitPanelHeight,"onUpdate:modelValue":t[15]||(t[15]=M=>a.splitPanelHeight=M),horizontal:!o.portrait,limits:[20,80]},{before:E(()=>[(F(),xe(ml,{defer:"",to:"#sheet-tree",disabled:!o.narrow},[S(y,{root:s.sdf_scene.root},null,8,["root"])],8,["disabled"]))]),after:E(()=>[(F(),xe(ml,{defer:"",to:"#sheet-props",disabled:!o.narrow},[B("div",F5,[S(T),B("div",{class:xt(["prop-container",{stacked:o.narrow}]),style:{"min-height":"0"}},[S(_0,{dark:"",vertical:!o.narrow,dense:"","inline-label":"","no-caps":"",class:"icon-tabs",modelValue:a.activeTab,"onUpdate:modelValue":t[10]||(t[10]=M=>a.activeTab=M)},{default:E(()=>[(F(!0),te(Ve,null,ot(a.PROPERTY_TABS,M=>(F(),xe(Xs,{key:M.name,name:M.name,icon:M.icon,label:o.narrow?M.label:void 0},{default:E(()=>[o.narrow?Ie("",!0):(F(),xe(Ke,{key:0,anchor:"center right",self:"center left"},{default:E(()=>[Z(ye(M.label),1)]),_:2},1024))]),_:2},1032,["name","icon","label"]))),128))]),_:1},8,["vertical","modelValue"]),S(Rm,{dark:"",vertical:"",class:"bg-transparent tab-content",modelValue:a.activeTab,"onUpdate:modelValue":t[14]||(t[14]=M=>a.activeTab=M)},{default:E(()=>[S(Hr,{name:"object"},{default:E(()=>[s.selected?(F(),xe(ny,{key:0,dense:"",dark:""},{default:E(()=>[S(or,{dense:"",dark:"",modelValue:s.selected.name,"onUpdate:modelValue":t[11]||(t[11]=M=>s.selected.name=M),label:"Name",class:"q-mb-sm"},null,8,["modelValue"]),B("div",N5,ye(s.selected.def?.title??s.selected.op),1),(F(!0),te(Ve,null,ot(s.selected.args,(M,b)=>(F(),xe(A,{key:b,modelValue:s.selected.args[b],"onUpdate:modelValue":O=>s.selected.args[b]=O,op:s.selected.op,name:b,type:s.selected.def?.args?.[b]},null,8,["modelValue","onUpdate:modelValue","op","name","type"]))),128))]),_:1})):(F(),te("div",G5,ye(o.narrow?"Tap":"Click")+" a shape in the view, or a row in the Scene list, to edit it here.",1))]),_:1}),S(Hr,{name:"material"},{default:E(()=>[s.selected?.material?.r!==void 0?(F(),te("div",V5,[S(P,{material:s.selected.material},null,8,["material"])])):(F(),te("div",U5,ye(s.selected?"A combine takes its children's colours.":"Select a shape to colour it."),1))]),_:1}),s.selected&&s.selected.modifiers?(F(),xe(Hr,{key:"selected.id",name:"modifiers"},{default:E(()=>[S(Ne,{dense:"",flat:"","no-caps":"",size:"sm",icon:"mdi-plus",label:"Add Modifier",style:{"pointer-events":"auto"},onClick:t[12]||(t[12]=M=>s.state.modify=(s.state.modify??0)+1)}),s.selected?.modifiers?.length?(F(!0),te(Ve,{key:0},ot(s.selected.modifiers,(M,b)=>(F(),te("div",{key:M.id??b,class:xt(["modifier-item q-mb-sm q-pa-sm bg-grey-8 rounded",{"drop-here":a.dropAt===b}]),style:sn({borderLeft:`3px solid ${s.kindColour(M.op)}`}),onDragover:gn(O=>a.dropAt=b,["prevent"]),onDragleave:O=>a.dropAt===b&&(a.dropAt=null),onDrop:gn(O=>s.dropModifier(b),["prevent"])},[B("div",{class:"modifier-head",draggable:"true",onDragstart:O=>(a.movingModifier=b,O.dataTransfer.setData("text/plain","")),onDragend:t[13]||(t[13]=O=>a.movingModifier=a.dropAt=null)},[S(_,{size:14,class:"grip"}),B("img",ei({class:"modifier-icon",ref_for:!0},s.opIcon(M.op,!0),{alt:"",draggable:"false"}),null,16),B("span",{class:xt(["modifier-title",{muted:M.hidden?.viewport}])},ye(M.def?.title??M.op),3),(F(!0),te(Ve,null,ot(a.VISIBILITY,O=>(F(),te("button",{key:O.kind,type:"button",class:xt(["visibility",{off:M.hidden?.[O.kind]}]),"aria-label":O.label,"aria-pressed":!M.hidden?.[O.kind],onClick:gn(k=>M.setHidden(O.kind,!M.hidden?.[O.kind]),["stop"])},[(F(),xe(Bo(M.hidden?.[O.kind]?O.off:O.on),{size:14})),S(Ke,null,{default:E(()=>[Z(ye(O.label),1)]),_:2},1024)],10,W5))),128)),B("button",{type:"button",class:"visibility","aria-label":"Remove",onClick:gn(O=>s.selected.removeModifier(b),["stop"])},[S(C,{size:14}),S(Ke,null,{default:E(()=>t[21]||(t[21]=[Z("Remove")])),_:1})],8,H5)],40,j5),(F(!0),te(Ve,null,ot(M.args,(O,k)=>(F(),xe(A,{key:k,modelValue:M.args[k],"onUpdate:modelValue":$=>M.args[k]=$,op:M.op,name:k,type:M.def?.args?.[k]},null,8,["modelValue","onUpdate:modelValue","op","name","type"]))),128))],46,L5))),128)):(F(),te(Ve,{key:1},[Z(" No modifiers ")],64))]),_:1})):Ie("",!0)]),_:1},8,["modelValue"])],2)])],8,["disabled"]))]),_:1},8,["modelValue","horizontal"])]),key:"0"}:void 0]),1032,["class","horizontal","modelValue"])])],2)}const K5=zt($5,[["render",X5],["__scopeId","data-v-1e3640e6"]]);function Y5(e,t="wgsl"){const n=t==="glsl"?e.GLSL:e,o=t==="glsl"?Object.entries(n.args).map(([a,s])=>`${s} ${a}`).join(", "):Object.entries(n.args).map(([a,s])=>`${a}: ${s}`).join(", ");return t==="glsl"?`${n.returns} ${e.fn_name}(${o}) {
  ${n.body.replace(/\n/g,`
  `)}
}`:`fn ${n.fn_name}(${o}) -> ${n.returns} {
  ${n.body.replace(/\n/g,`
  `)}
}`}function Q5(e,t="wgsl",{include_referenced_fn_defs:n=!0,with_materials:o=!1}={}){const a=new Set(["opUnion","opSubtract","opIntersect","opChamferUnion","opChamferSubtract","opChamferIntersect","opSmoothUnion","opSmoothSubtract","opSmoothIntersect"]),i={wgsl:{header:`// Auto-generated scene (with materials)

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
`,funcStart:()=>o?"fn sdScene(p: vec3f) -> SdResult {":"fn sdScene(p: vec3f) -> f32 {",varDecl:(v,g,x)=>{switch(v){case"vec3":return`  var ${g}: vec3f = ${x};`;case"vec4":return`  var ${g}: vec4f = ${x};`;case"f32":return`  var ${g}: f32       = ${x};`;case"u32":return`  var ${g}: u32       = ${x};`;case"SdResult":return`  var ${g}: SdResult  = ${x};`;default:throw new Error(`Unknown varDecl type: ${v}`)}},assign:(v,g)=>`  ${v} = ${g};`,ret:v=>`  return ${v};`,ternary:(v,g,x,w)=>w==="SdResult"?`selectSdResult(${x}, ${g}, ${v})`:`select(${x}, ${g}, ${v})`,fmtVal:v=>{if(typeof v=="number"){let g=v.toFixed(6);return g.includes(".")||(g+=".0"),g}if(Array.isArray(v)&&v.length===3)return`vec3f(${v.map(g=>g.toFixed(6)).join(", ")})`;if(Array.isArray(v)&&v.length===4)return`vec4f(${v.map(g=>g.toFixed(6)).join(", ")})`;if(Array.isArray(v)&&v.length===16)return`mat4x4f(${v.map(g=>g.toFixed(6)).join(", ")})`;throw new Error(`WGSL fmtVal can't handle ${JSON.stringify(v)}`)},call:(v,g)=>`${v}(${g.join(", ")})`},glsl:{header:`// Auto-generated scene (with materials)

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
`,funcStart:()=>o?"SdResult sdScene(vec3 p) {":"float sdScene(vec3 p) {",varDecl:(v,g,x)=>{switch(v){case"vec3":return`  vec3  ${g} = ${x};`;case"vec4":return`  vec4  ${g} = ${x};`;case"f32":case"float":return`  float ${g} = ${x};`;case"u32":case"uint":return`  uint  ${g} = ${x};`;case"SdResult":return`  SdResult ${g} = ${x};`;default:throw new Error(`Unknown varDecl type: ${v}`)}},assign:(v,g)=>`  ${v} = ${g};`,ret:v=>`  return ${v};`,ternary:(v,g,x,w)=>w==="SdResult"?`selectSdResult(${g}, ${x}, ${v})`:`(${v} ? ${x} : ${g})`,fmtVal:v=>{if(typeof v=="number"){let g=v.toFixed(6);return g.includes(".")||(g+=".0"),g}if(Array.isArray(v)&&v.length===3)return`vec3(${v.map(g=>g.toFixed(6)).join(", ")})`;if(Array.isArray(v)&&v.length===4)return`vec4(${v.map(g=>g.toFixed(6)).join(", ")})`;if(Array.isArray(v)&&v.length===16)return`mat4(${v.map(g=>g.toFixed(6)).join(", ")})`;throw new Error(`GLSL fmtVal can't handle ${JSON.stringify(v)}`)},call:(v,g)=>`${v}(${g.join(", ")})`}},l=i[t]||i.wgsl;let c=0;function d(v){return`${v}_${c++}`}const u=new Set;function h(v){u.add(v.op),(v.modifiers||[]).forEach(g=>u.add(g.op)),(v.children||[]).forEach(h)}h(e);const f=[];if(n)for(let v of u){const g=eo[v];g&&f.push(Y5(g,t),"")}f.push(l.header);function p(v,g){f.push(`  // node ${v.name||v.op}`);const x=d("scale_bak");f.push(`  let ${x}: f32 = scale;`);const w=d("p");f.push(l.varDecl("vec3",w,g));for(let y of v.modifiers||[]){const T=eo[y.op],A=Xr[T.category]||new Set;if(y.op==="opTranslate")f.push(l.assign(w,`opTranslate(${w}, ${l.fmtVal(y.args.t)})`));else if(y.op==="opScale")f.push(l.assign(w,`opScale(${w}, ${l.fmtVal(y.args.s)})`)),f.push(l.assign("scale",`scale * ${l.fmtVal(y.args.s)}`));else if(y.op==="opTransform"){const P=y.args.transform;f.push(l.assign(w,l.call("opTransform",[w,l.fmtVal(P)])));const _=P[0],C=P[5],M=P[10],b=1e-6;if(Math.abs(_-C)<b&&Math.abs(_-M)<b){const O=1/_;f.push(l.assign("scale",`scale * ${O.toFixed(6)}`))}else console.warn(`Non-uniform inverse matrix on node ${v.op}`)}else{const P=[w];for(let _ of Object.keys(T.args))A.has(_)||P.push(l.fmtVal(y.args[_]));f.push(l.assign(w,l.call(y.op,P)))}}if(v.op in eo.DISTANCE_FUNCTIONS){const y=eo[v.op],T=Xr[y.category]||new Set,A=[w];for(let O of Object.keys(y.args))T.has(O)||A.push(l.fmtVal(v.args[O]));const P=d("d");if(f.push(l.varDecl("f32",P,l.call(v.op,A))),!o){const O=d("d_scaled");return f.push(l.varDecl("f32",O,`${P} * scale`)),f.push(`  scale = ${x};`),O}const _=d("r"),C=v.material||{r:0,g:0,b:0,a:1},M=l.fmtVal([C.r,C.g,C.b,C.a]),b=v.id!=null?`${v.id}u`:"0u";return f.push(l.varDecl("SdResult",_,`SdResult(${P} * scale, 0.0, ${l.fmtVal([0,0,0])}, 1.0, ${M}, ${b})`)),f.push(`  scale = ${x};`),_}if(a.has(v.op)||eo[v.op].category==="DISPLACEMENT_OPS"){const y=(v.children||[]).map(T=>p(T,w));if(y.length===0)if(o){const T=d("r");return f.push(l.varDecl("SdResult",T,`SdResult(1e6 * scale, 0.0, ${l.fmtVal([0,0,0])}, 1.0, ${l.fmtVal([0,0,0,0])}, 0u)`)),f.push(`  scale = ${x};`),T}else{const T=d("d");return f.push(`  scale = ${x};`),f.push(l.varDecl("f32",T,"0.0")),T}if(o){const T=d("r");f.push(l.varDecl("SdResult",T,y[0]));for(let A=1;A<y.length;A++){const P=y[A];if(["opUnion","opSubtract","opIntersect"].includes(v.op))f.push(l.assign(T,`${v.op}Mat(${T}, ${P})`));else{const _=v.args.k!=null?v.args.k:0,C=`${x} * ${l.fmtVal(_)}`;f.push(l.assign(T,`${v.op}Mat(${T}, ${P}, ${C})`))}}return f.push(`  scale = ${x};`),T}else{if(y.length===1)return f.push(`  scale = ${x};`),y[0];const T=eo[v.op],A=Xr[T.category]||new Set,P=Object.keys(T.args).filter(M=>!A.has(M)).map(M=>l.fmtVal(v.args[M])),_=l.call(v.op,[y[0],y[1],...P]),C=d("d");f.push(l.varDecl("f32",C,_));for(let M=2;M<y.length;M++)f.push(l.assign(C,l.call(v.op,[C,y[M],...P])));return f.push(`  scale = ${x};`),C}}throw new Error(`Unsupported op: ${v.op}`)}f.push(i[t].funcStart()),f.push("  var scale: f32 = 1.0;");const m=p(e,"p");return f.push(`  return ${m};`),f.push("}"),f.join(`
`)}const o0={};for(const e in eo)for(const t in eo[e])o0[t]={category:e,def:eo[e][t]};function Hv(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.every((n,o)=>n===t[o]):e===t}const Rp={DISTANCE_FUNCTIONS:new Set(["p"]),BOOLEAN_OPS:new Set(["d1","d2"]),DISPLACEMENT_OPS:new Set(["p","d1","d2"]),POSITIONING_OPS:new Set(["p"]),PRIMITIVE_OPS:new Set(["p","d"])};class Xv{constructor({op:t,args:n={},name:o=null,id:a=null},s,r=null){a!=null?(this.id=Number(a),s.registerId(this.id,this)):this.id=s.allocateId(this),this.op=t,this.name=o,this.scene=s,this.parent=r,this.onChange=()=>{this.scene?.onNeedsRedrawObservable.notifyObservers(!0)},this.onChangeDepth=()=>{this.scene?.onNeedsRedrawDepthObservable.notifyObservers(!0)},this.def=eo?.[t]??ad[t],this.args=new Proxy({...n},{set:(i,l,c)=>{const d=i[l];return Hv(d,c)?(i[l]=c,!0):(i[l]=c,this.onChange&&this.onChange(l,c),!0)}})}patch(t,n){}}function Z5(e,t){return new Proxy({...e},{set:(n,o,a)=>{const s=n[o];return Hv(s,a)||(n[o]=a,Array.isArray(t)?t.forEach(r=>r(o,a)):t(o,a)),!0}})}class Tl extends Xv{constructor({op:t,args:n={},hidden:o={}},a,s=null){super(...arguments),this.hidden={viewport:!!o.viewport,render:!!o.render}}setHidden(t,n){this.hidden[t]!==n&&(this.hidden={...this.hidden,[t]:n},this.onChange())}config(){return{op:this.op,args:JSON.parse(JSON.stringify(this.args)),...this.hidden.viewport||this.hidden.render?{hidden:{...this.hidden}}:{}}}}class Ml extends Xv{constructor({material:t={},modifiers:n=[],children:o=[],hidden:a={},view:s=null},r,i=null){super(...arguments),this.view=s,this.hidden={viewport:!!a.viewport,render:!!a.render},this.material=Z5(t,()=>this.onChange()),this.modifiers=n?.length?n.map(l=>new Tl(l,r,this)):[],this.children=[];for(const l of o)this.children.push(new Ml(l,r,this))}addModifier(t,n={}){const o=this.scene._makeConfigFromLib(t);o.args={...o.args,...n};const a=new Tl(o,this.scene,this);return this.modifiers.push(a),this.scene.updateAdapters(),a}setHidden(t,n){this.hidden[t]!==n&&(this.hidden={...this.hidden,[t]:n},this.onChange())}removeModifier(t){this.modifiers.splice(t,1),this.scene.updateAdapters()}moveModifier(t,n){t===n||!this.modifiers[t]||(this.modifiers.splice(n,0,...this.modifiers.splice(t,1)),this.scene.updateAdapters(),this.onChange())}addChild(t){const n=new Ml(t,this.scene,this);return this.children.push(n),this.scene.updateAdapters(),n}removeChild(t){const n=typeof t=="number"?this.children.find(s=>s.id===t):t;if(!n)return!1;const o=s=>{for(const r of s.children)o(r);this.scene.releaseId(s.id)};o(n);const a=this.children.indexOf(n);return a!==-1&&this.children.splice(a,1),n.parent=null,this.scene.updateAdapters(),!0}snapshot(){return{...this.serialize(!1),id:this.id,modifiers:this.modifiers.map(t=>({...t.config(),id:t.id})),children:this.children.map(t=>t.snapshot())}}serialize(t=!1){let n={op:this.op,args:{...this.args},material:{...this.material},modifiers:this.modifiers.map(o=>o.config()),children:[]};return n=JSON.parse(JSON.stringify(n)),t&&(n.children=this.children.map(o=>o.serialize(!0))),this.name!=null&&(n.name=this.name),(this.hidden?.viewport||this.hidden?.render)&&(n.hidden={...this.hidden}),this.view&&(n.view=JSON.parse(JSON.stringify(this.view))),n}toGLSL(t){return this._generateShader("glsl",t)}toWGSL(t){return this._generateShader("wgsl",t)}_generateShader(t,n){return Q5(this,t,n)}_safeName(t){return t.replace(/\W+/g,"_")}_safeTemp(t,n){return`${t}_${Math.random().toString(36).slice(2,5)} = ${n}`}_formatVal(t,n,o=s=>`vec${s}<f32>`,a="mat4x4<f32>"){if(Array.isArray(t))return`${n.startsWith("vec")?o(t.length):a}(${t.map(i=>i.toFixed(8)).join(", ")})`;let s=t.toFixed(8);return s.includes(".")||(s+=".0"),s}_emit(t,{vec:n,mat4:o}){const{category:a,def:s}=o0[this.op];let r=t;for(const c of this.modifiers){const d=o0[c.op],h=Object.keys(d.def.args).filter(f=>!Rp[d.category].has(f)).map(f=>{if(c.op==="opTransform"&&f==="transform"){const p=c.args[f].map(m=>this._fmtNum(m)).join(", ");return`${o}(${p})`}return this._lit(c.args[f],d.def.args[f],{vec:n,mat4:o})});r=`${c.op}(${r}${h.length?", "+h.join(", "):""})`}const i=(this.children||[]).map(c=>c._emit("p",{vec:n,mat4:o})),l=Object.keys(s.args).filter(c=>!Rp[a].has(c)).map(c=>this._lit(this.args[c],s.args[c],{vec:n,mat4:o}));if(a==="DISTANCE_FUNCTIONS"||a==="PRIMITIVE_OPS"){const c=`${this.op}(${[r,...l].join(", ")})`;let d=1;const u=this.modifiers.find(p=>p.op==="opScale"),h=this.modifiers.find(p=>p.op==="opTransform");if(u)d=u.args.s;else if(h){const p=h.args.transform;d=Math.hypot(p[0],p[1],p[2])}const f=this._fmtNum(d);return`(${c}) * ${f}`}if(a==="BOOLEAN_OPS"||a==="DISPLACEMENT_OPS"){let c=i[0];const d=i.slice(1),u=l.join(", ");for(const h of d)c=u?`${this.op}(${c}, ${h}, ${u})`:`${this.op}(${c}, ${h})`;return c}throw new Error(`Unsupported category "${a}" for "${this.op}"`)}_lit(t,n,{vec:o,mat4:a}){if(Array.isArray(t)&&n.startsWith("mat4")){const s=t.map(r=>this._fmtNum(r)).join(", ");return`${a}(${s})`}if(Array.isArray(t)){const s=(n.match(/^vec(\d+)/)||[])[1]||t.length,r=t.map(i=>this._fmtNum(i)).join(", ");return`${o(s)}(${r})`}return this._fmtNum(t)}_fmtNum(t){let n=t.toString();return!n.includes(".")&&!n.toLowerCase().includes("e")&&(n+=".0"),n}}class J5{constructor(t){if(!t)throw new Error("SDFScene requires a valid scene JSON");this.nextId=1,this.freeIds=[],this.usedIds=new Set,this.nodeMap=new Map,this.modifierMap=new Map,this.adapters=new Set,this._setRoot(t),this.world=Xa(t.world),this.meshes=t.meshes??[],this.onWorldChangedObservable=new ln,this.onNeedsRedrawObservable=new ln,this.onNeedsRedrawDepthObservable=new ln,this.selectedNodeId=0,this.onNodeSelectedObservable=new ln}_setRoot(t){this.root=new Ml(t,this,null)}restore(t){this.nextId=1,this.freeIds=[],this.usedIds=new Set,this.nodeMap=new Map,this.modifierMap=new Map,this._setRoot(t),this.setWorld(t.world,!1),this.meshes=t.meshes??[],this.updateAdapters()}snapshot(){return{...this.root.snapshot(),world:JSON.parse(JSON.stringify(this.world)),...this.meshes.length?{meshes:JSON.parse(JSON.stringify(this.meshes))}:{}}}setWorld(t,n=!0){this.world=Xa(t),this.onWorldChangedObservable.notifyObservers(this.world),n&&this.onNeedsRedrawObservable.notifyObservers(!0)}registerAdapter(t){this.adapters.add(t)}updateAdapters(){for(let t of this.adapters)t.sync();this.onNeedsRedrawObservable.notifyObservers(!0)}_reserveId(t,n){const o=Number(t);if(!Number.isInteger(o)||o<1)throw new Error(`Invalid ID: ${t}`);if(this.usedIds.has(o))throw new Error(`Duplicate ID: ${o}`);this.usedIds.add(o),o>=this.nextId&&(this.nextId=o+1),n instanceof Tl?this.modifierMap.set(o,n):this.nodeMap.set(o,n)}_allocateId(t){let n;return this.freeIds.length?(this.freeIds.sort((o,a)=>o-a),n=this.freeIds.shift()):n=this.nextId++,this.usedIds.add(n),t instanceof Tl?this.modifierMap.set(n,t):this.nodeMap.set(n,t),n}_freeId(t){const n=Number(t);this.usedIds.delete(n)&&(this.freeIds.push(n),this.nodeMap.delete(n),this.modifierMap.delete(n))}registerId(t,n){this._reserveId(t,n)}allocateId(t){return this._allocateId(t)}releaseId(t){this._freeId(t)}findNodeById(t){return this.nodeMap.get(Number(t))||null}findModifierById(t){return this.modifierMap.get(Number(t))||null}getDescendentById(t){const n=Number(t);return this.nodeMap.get(n)??this.modifierMap.get(n)??null}traverse(t){function n(o){t(o);for(let a of o.children)n(a)}n(this.root)}removeNodeById(t){const n=this.findNodeById(t);if(!n)throw new Error(`Node ${t} not found`);if(!n.parent)throw new Error("Cannot remove the root node");const o=n.parent.removeChild(n);if(o){const a=s=>{for(let r of s.children)a(r);for(let r of s.modifiers)this.releaseId(r.id);this.releaseId(s.id)};a(n)}return o}addNode(t,n){const o=typeof t=="number"?this.findNodeById(t):t;if(!o)throw new Error(`Parent node ${t} not found`);const a=this._makeConfigFromLib(n);return o.addChild(a)}duplicateNode(t,n=!1){const o=typeof t=="number"?this.findNodeById(t):t;if(!o)throw new Error(`Node ${t} not found`);if(!o.parent)throw new Error("Cannot duplicate the root node");const a=o.serialize(n);return o.parent.addChild(a)}moveNode(t,n,o){const a=this.findNodeById(t),s=this.findNodeById(n);if(!a?.parent||!s)return!1;for(let i=s;i;i=i.parent)if(i===a)return!1;const r=a.parent.children;return r.splice(r.indexOf(a),1),s.children.splice(Math.max(0,Math.min(o,s.children.length)),0,a),a.parent=s,this.updateAdapters(),!0}_makeConfigFromLib(t){let n=null;for(const o of Object.values(eo))if(o[t]){n=o[t];break}if(n??=ad[t],!n)throw new Error(`Unknown SD_LIB op "${t}"`);return n.getInstance()}_defaultValueForType(t){if(t==="f32")return 0;const n=t.match(/^vec(\d+)f$/);return n?Array(parseInt(n[1],10)).fill(0):null}}const eT=["opTranslate","opRotateX","opRotateY","opRotateZ","opScale"],Ap=(e,t)=>e.modifiers.filter(n=>!t.includes(n.op)||void e.scene.releaseId(n.id));class tT{constructor(t,n){this.sdfScene=t,this.babylonScene=n,this.nodeMap=new Map,this.sync()}sync(){this.sdfScene.traverse(t=>{this.nodeMap.has(t)||this.nodeMap.set(t,this._createMeshFromNode(t))});for(let[t,n]of this.nodeMap)this._nodeStillInScene(t)||(n.dispose(),this.nodeMap.delete(t))}_nodeStillInScene(t){let n=!1;return this.sdfScene.traverse(o=>{o===t&&(n=!0)}),n}_getNodeById(t){let n=null;return this.sdfScene.traverse(o=>{(o.id===t||o.name===t)&&(n=o)}),n}_createMeshFromNode(t){const n=yl.CreateBox(t.id||t.name||"bbox",{size:1},this.babylonScene);n.isVisible=!1,n.isPickable=!1,n.name=`node_${t.id}`,this._applyModifiersToMesh(t,n);for(let o of t.modifiers)o.onChange=()=>this._applyModifiersToMesh(t,n);return n.registerAfterWorldMatrixUpdate(()=>{if(this._applying||n.getWorldMatrix().equals(n.metadata.placed))return;const o=new ce,a=new Qt,s=new ce;n.getWorldMatrix().decompose(o,a,s);const{x:r,y:i,z:l}=s,{x:c,y:d,z:u}=a.toEulerAngles(),{x:h}=o;function f(g,x,w=1e-5){return Math.abs(x-g)<w}const p={opTranslate:!f(r,0)||!f(i,0)||!f(l,0),opRotateX:!f(c,0),opRotateY:!f(d,0),opRotateZ:!f(u,0),opScale:!f(h,1)},m=g=>t.modifiers.some(x=>x.op===g);if(Object.entries(p).some(([g,x])=>x&&!m(g))||m("opTransform")){t.modifiers=Ap(t,eT);const w=[...n.getWorldMatrix().clone().invert().m];let z=t.modifiers.find(y=>y.op==="opTransform");z?z.args.transform=w:t.modifiers.push(new Tl({op:"opTransform",args:{transform:w}},t.scene,t))}else this._writeBackModifier(t,"opTranslate",[r,i,l]),this._writeBackModifier(t,"opRotateX",c),this._writeBackModifier(t,"opRotateY",d),this._writeBackModifier(t,"opRotateZ",u),this._writeBackModifier(t,"opScale",h),m("opTransform")&&(t.modifiers=Ap(t,["opTransform"]))}),n}_applyModifiersToMesh(t,n){if(n.parent)return;const o=t.modifiers.find(u=>u.op==="opTransform");if(o){const h=en.FromArray(o.args.transform).clone().invert(),f=new ce,p=new Qt,m=new ce;return h.decompose(f,p,m),n.position.copyFrom(m),n.scaling.copyFrom(f),n.rotationQuaternion=p,this._follow(n)}const a=u=>t.modifiers.find(h=>h.op===u)?.args,s=a("opTranslate")?.t??[0,0,0],r=a("opRotateX")?.a??0,i=a("opRotateY")?.a??0,l=a("opRotateZ")?.a??0,c=a("opScale")?.s??1,d=c!=null?[c,c,c]:[1,1,1];n.position.set(...s),n.rotation.set(r,i,l),n.scaling.set(...d),this._follow(n)}_follow(t){this._applying=!0;try{t.metadata={...t.metadata,placed:t.computeWorldMatrix(!0).clone()}}finally{this._applying=!1}}_writeBackModifier(t,n,o){const a=t.modifiers.find(i=>i.op===n);if(!a)return;const s=(i,l)=>Array.isArray(i)?i.length===l.length&&i.every((c,d)=>c===l[d]):i===l;let r=n==="opTranslate"?a.args.t:n==="opScale"?a.args.s:a.args.a;s(r,o)||(n==="opTranslate"?a.args.t=o:n==="opScale"?a.args.s=o:a.args.a=o)}}function nT(e,t){const n=new tT(e,t);return{sdf:e,adapter:n}}const Op={x:ce.Right(),y:ce.Up(),z:ce.Forward()},Kv=(e,t)=>e.getMeshByName("node_"+t.id);function Yv(e,t){let n=en.Identity();for(let o=t.parent;o;o=o.parent){const a=Kv(e,o);a&&(n=n.multiply(a.computeWorldMatrix(!0)))}return n}const Ep=(e,t)=>en.Translation(-e.x,-e.y,-e.z).multiply(t).multiply(en.Translation(e.x,e.y,e.z));function oT(e,t){const n=t-1;return en.FromValues(1+n*e.x*e.x,n*e.x*e.y,n*e.x*e.z,0,n*e.y*e.x,1+n*e.y*e.y,n*e.y*e.z,0,n*e.z*e.x,n*e.z*e.y,1+n*e.z*e.z,0,0,0,0,1)}function aT({scene:e,camera:t,nodes:n}){const o=e.getEngine(),a=n.map(m=>{const v=Kv(e,m);if(!v)return null;const g=v.computeWorldMatrix(!0).clone(),x=Yv(e,m);return{mesh:v,local:g,parentInverse:x.clone().invert(),world:g.multiply(x)}}).filter(Boolean),s=a.reduce((m,v)=>m.addInPlace(v.world.getTranslation()),ce.Zero()).scaleInPlace(1/Math.max(1,a.length)),r=()=>t.viewport.toGlobal(o.getRenderWidth(),o.getRenderHeight()),i=m=>{const v=ce.Project(m,en.Identity(),e.getTransformMatrix(),r());return new ce(v.x,v.y,v.z)},l=(m,v,g)=>ce.Unproject(new ce(m,v,g),o.getRenderWidth(),o.getRenderHeight(),en.Identity(),t.getViewMatrix(),t.getProjectionMatrix()),c=i(s),d=m=>new Ac(m.x,m.y),u=(m,v,g)=>v?g?ce.TransformNormal(Op[v],m.world).normalize():Op[v].clone():s.subtract(t.globalPosition).normalize();function h(m){const v=ce.Cross(m,Math.abs(m.y)<.9?ce.Up():ce.Right()).normalize(),g=d(i(s.add(v))).subtract(d(c)),x=d(i(s.add(ce.TransformNormal(v,en.RotationAxis(m,.01))))).subtract(d(c)),w=g.x*x.y-g.y*x.x;return Math.abs(w)<1e-9?1:Math.sign(w)}function f(m){for(const v of a){const g=v.world.multiply(m(v)).multiply(v.parentInverse),x=new ce,w=new Qt,z=new ce;g.decompose(x,w,z),v.mesh.scaling.copyFrom(x),v.mesh.rotationQuaternion=w,v.mesh.position.copyFrom(z)}}function p({mode:m,axis:v,local:g,amount:x,from:w,to:z}){const y=a[0];if(!y)return 0;const T=x!==void 0;if(m==="translate"){if(!v&&!T){const b=l(z.x,z.y,c.z).subtract(l(w.x,w.y,c.z));return f(()=>en.Translation(b.x,b.y,b.z)),b.asArray()}const P=v??"x",_=u(y,P,g),C=d(i(s.add(_))).subtract(d(c)),M=T?x:Ac.Dot(z.subtract(w),C)/Math.max(C.lengthSquared(),1e-9);return f(b=>{const O=u(b,P,g).scale(M);return en.Translation(O.x,O.y,O.z)}),M}if(m==="rotate"){const P=h(u(y,v,g)),_=T?x*Math.PI/180:Math.atan2(z.y-c.y,z.x-c.x)-Math.atan2(w.y-c.y,w.x-c.x);return f(C=>Ep(s,en.RotationAxis(u(C,v,g),P*_))),_*180/Math.PI}const A=T?x:z.subtract(d(c)).length()/Math.max(w.subtract(d(c)).length(),1);return f(P=>Ep(s,v?oT(u(P,v,g),A):en.Scaling(A,A,A))),A}return{pivot:d(c),set:p,cancel:()=>f(()=>en.Identity())}}function sT(e,t,n,o,a,s,r,i){const l=e.getEngine();var c=null;const d=L=>`${L.toFixed(4)} m`;function u({mode:L,axis:le,local:pe,shown:be,inputStr:He}){const Re=le?` along ${pe?"local":"global"} ${le.toUpperCase()}`:"",de=He?`[${He}|] = `:"";return Array.isArray(be)?`D: ${be.map(d).join(" | ")} (${d(Math.hypot(...be))})`:L==="translate"?`D: ${de}${d(be)} (${d(Math.abs(be))})${Re}`:L==="rotate"?`Rot: ${de}${be.toFixed(2)}°${Re}`:le?`Scale: ${de}${be.toFixed(4)}${Re}`:`Scale X: ${de}${be.toFixed(4)}  Y: ${be.toFixed(4)}  Z: ${be.toFixed(4)}`}function h(){return r?.release(),o.transforming=!1,o.transform_header="",{mode:null,axis:null,amount:0,inputStr:"",local:!1,tool:null,from:null,current:null}}var f=h();const p=()=>o.trigger_redraw=Math.max(o.trigger_redraw,3);function m(L){f=h(),c=e.getMeshByName("node_"+L),p()}function v(){const L=f;if(!L.mode||!L.tool)return;const le=L.inputStr!=="";(le||L.current)&&(L.shown=L.tool.set({mode:L.mode,axis:L.axis,local:L.local,amount:le?L.amount:void 0,from:L.from,to:L.current})),o.transform_header=u({...L,shown:L.shown??(L.mode==="scale"?1:0)}),!(!le&&!L.current)&&a.onNeedsRedrawObservable.notifyObservers(!0)}let g=null;e.actionManager=new Nl(e),e.actionManager.registerAction(new Bu(Nl.OnKeyDownTrigger,function(L){var le=L.sourceEvent.key,pe=le.toLowerCase();if(pe==="delete"){f=h();for(const be of Ir(o,a))a.removeNodeById(be.id);Nf(o);return}if(pe==="g"&&(L.sourceEvent.ctrlKey||L.sourceEvent.metaKey)&&!f.mode){L.sourceEvent.preventDefault(),o.group=(o.group??0)+1;return}if((pe==="b"||pe==="c")&&!f.mode&&!L.sourceEvent.ctrlKey&&!L.sourceEvent.metaKey&&!L.sourceEvent.altKey){i?.[pe==="b"?"box":"circle"]();return}if(pe==="h"&&!f.mode&&!L.sourceEvent.ctrlKey&&!L.sourceEvent.metaKey){x(L.sourceEvent);return}if(pe==="a"&&L.sourceEvent.shiftKey&&!f.mode&&!L.sourceEvent.ctrlKey&&!L.sourceEvent.metaKey){L.sourceEvent.preventDefault(),o.add=(o.add??0)+1;return}if(!(!f.mode&&Um(L.sourceEvent,o,a))){if(pe==="z"&&!f.mode&&!L.sourceEvent.ctrlKey&&!L.sourceEvent.metaKey&&!L.sourceEvent.repeat){const be=n.display;if(L.sourceEvent.altKey)be.wireframe.xray=be.wireframe.xray===!1;else if(L.sourceEvent.shiftKey){const He=be.shading==="wireframe"?g??"solid":"wireframe";g=be.shading==="wireframe"?null:be.shading,be.shading=He}else o.pie=(o.pie??0)+1;L.sourceEvent.preventDefault();return}if(pe==="i"&&L.sourceEvent.ctrlKey&&L.sourceEvent.altKey&&(e.debugLayer.isVisible()?e.debugLayer.hide():wg(()=>import("./babylon.inspector.bundle.max-Da_HShO-.js").then(be=>be.b),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])).then(()=>e.debugLayer.show())),pe==="d"&&L.sourceEvent.shiftKey){const be=Ir(o,a).map(He=>a.duplicateNode(He.id,!0));be.length&&(f=h(),o.selection=be.map(He=>He.id),o.selected_shape_id=be.at(-1).id,yn(()=>z("g")))}}}));function x(L){if(L.altKey){const be=[];a.traverse(He=>He.hidden?.viewport&&(He.setHidden("viewport",!1),be.push(He.id))),be.length&&(o.selection=be,o.selected_shape_id=be.at(-1));return}const le=Ir(o,a),pe=L.shiftKey?w(le):le;for(const be of pe)be.setHidden("viewport",!0);L.shiftKey||Nf(o)}function w(L){const le=new Set(L),pe=new Set;for(const He of L)for(let Re=He.parent;Re;Re=Re.parent)pe.add(Re);const be=[];for(const He of pe)for(const Re of He.children)!pe.has(Re)&&!le.has(Re)&&be.push(Re);return be}function z(L,le){var pe=L.toLowerCase();if(["r","s","g"].includes(pe)&&!le?.ctrlKey&&!le?.metaKey&&!le?.altKey&&!le?.shiftKey){f=h();const be=Ir(o,a,!0);if(!be.length)return;f.mode=pe==="r"?"rotate":pe==="s"?"scale":"translate",f.tool=aT({scene:e,camera:t,nodes:be}),o.transforming=!0,f.from=M??f.tool.pivot,v()}else if(["x","y","z"].includes(pe)){const be=f;be.axis!==pe?Object.assign(be,{axis:pe,local:!1}):be.local?Object.assign(be,{axis:null,local:!1}):be.local=!0,v()}else pe==="backspace"?(f.inputStr.length>0&&(f.inputStr=f.inputStr.slice(0,-1)),f.amount=f.inputStr===""?void 0:parseFloat(f.inputStr),v()):pe==="enter"?f=h():pe==="-"&&f.mode?(f.inputStr=f.inputStr.startsWith("-")?f.inputStr.slice(1):"-"+f.inputStr,f.amount=parseFloat(f.inputStr)||void 0,v()):pe==="escape"?y():(!isNaN(parseInt(L))||pe===".")&&(f.inputStr+=L,f.amount=parseFloat(f.inputStr),v())}function y(){f.tool&&(f.tool.cancel(),a.onNeedsRedrawObservable.notifyObservers(!0)),f=h()}e.actionManager.registerAction(new Bu(Nl.OnKeyDownTrigger,function(L){var le=L.sourceEvent.key;z(le,L.sourceEvent)})),Te(Vr(o,"selected_shape_id"),(L,le)=>{a.onNodeSelectedObservable.notifyObservers([L,le]),m(L)},{immediate:!0});const T=l.getRenderingCanvas();let A=null;const P=L=>A=[L.clientX,L.clientY];async function _(L){const le=A&&Math.hypot(L.clientX-A[0],L.clientY-A[1])>4;if(!f.mode&&!le){const pe=await s(L.offsetX,L.offsetY);pe!==void 0&&(L.shiftKey?R0:ii)(o,pe)}f.mode&&(f=new h),p()}T.addEventListener("click",_),T.addEventListener("pointerdown",P);const C=()=>document.activeElement?.closest?.("input, textarea, [contenteditable]")||T.focus({preventScroll:!0});T.addEventListener("pointerenter",C),e.onDisposeObservable.add(()=>{T.removeEventListener("click",_),T.removeEventListener("pointerdown",P),T.removeEventListener("pointerenter",C)}),T.tabIndex=0;let M=null;e.onPointerMove=function(L){const le=T.getBoundingClientRect();M=new Ac((L.clientX-le.left)*l.getRenderWidth()/le.width,(L.clientY-le.top)*l.getRenderHeight()/le.height),f.mode&&(f.current=M,f.inputStr===""&&v())};const b={initial:{alpha:t.alpha,beta:t.beta,radius:t.radius,target:t.getTarget().clone(),mode:t.mode},backup:null,lastView:null};function O(){b.backup={alpha:t.alpha,beta:t.beta,radius:t.radius,target:t.getTarget().clone(),mode:t.mode}}function k(){b.backup&&(t.alpha=b.backup.alpha,t.beta=b.backup.beta,t.radius=b.backup.radius,t.setTarget(b.backup.target),I(b.backup.mode))}const $=()=>Math.min(Math.max(t.radius*.005,1e-4),1),I=L=>{t.mode=L,t.minZ=L===Ro.ORTHOGRAPHIC_CAMERA?-t.maxZ/2:$()};function X(L){b.lastView===L?(k(),b.lastView=null):(O(),N(L),b.lastView=L)}function N(L){switch(L){case"front":t.alpha=0,t.beta=Math.PI/2;break;case"back":t.alpha=Math.PI,t.beta=Math.PI/2;break;case"right":t.alpha=Math.PI/2,t.beta=Math.PI/2;break;case"left":t.alpha=-Math.PI/2,t.beta=Math.PI/2;break;case"top":t.alpha=0,t.beta=0;break;case"bottom":t.alpha=0,t.beta=Math.PI;break;case"camera":t.alpha=b.initial.alpha,t.beta=b.initial.beta,t.radius=b.initial.radius,t.setTarget(b.initial.target),I(b.initial.mode);break}}function q(){if(t.mode===Ro.PERSPECTIVE_CAMERA){const L=Math.tan(t.fov/2)*t.radius,le=e.getEngine().getAspectRatio(t,!0);I(Ro.ORTHOGRAPHIC_CAMERA),t.orthoLeft=-L*le,t.orthoRight=L*le,t.orthoTop=L,t.orthoBottom=-L}else{const L=t.orthoTop;t.radius=L/Math.tan(t.fov/2),I(Ro.PERSPECTIVE_CAMERA)}}function V(L){const le=fn.ToRadians(15);switch(L){case"left":t.alpha-=le;break;case"right":t.alpha+=le;break;case"up":t.beta=Math.max(.01,t.beta-le);break;case"down":t.beta=Math.min(Math.PI-.01,t.beta+le);break}}function j(L){const le=t.radius*.1,pe=t.getTarget().clone(),be=t.upVector.clone(),He=t.position.subtract(pe).normalize(),Re=ce.Cross(He,be).normalize();switch(L){case"left":pe.addInPlace(Re.scale(-le));break;case"right":pe.addInPlace(Re.scale(le));break;case"up":pe.addInPlace(be.scale(le));break;case"down":pe.addInPlace(be.scale(-le));break}t.setTarget(pe)}function W(){if(!c)return;const L=c.getBoundingInfo(),le=L.boundingSphere.centerWorld.clone(),pe=L.boundingSphere.radiusWorld;O(),t.setTarget(le),t.radius=pe*3,b.lastView=null}function Q(){b.initial={alpha:t.alpha,beta:t.beta,radius:t.radius,target:t.getTarget().clone(),mode:t.mode}}e.actionManager.registerAction(new Bu(Nl.OnKeyUpTrigger,function(L){const le=L.sourceEvent.key.toLowerCase(),pe=L.sourceEvent.ctrlKey,be=L.sourceEvent.altKey;if(!f.mode)switch(t.inertialAlphaOffset=0,t.inertialBetaOffset=0,le){case"1":X(pe?"back":"front");break;case"3":X(pe?"right":"left");break;case"7":X(pe?"bottom":"top");break;case"5":q();break;case"0":pe&&be?Q():X("camera");break;case"2":pe?j("up"):V("up");break;case"4":pe?j("left"):V("left");break;case"6":pe?j("right"):V("right");break;case"8":pe?j("down"):V("down");break;case"/":break;case".":W();break;case"+":t.radius*=.8;break}})),t.inputs.removeByType("ArcRotateCameraMouseWheelInput");const ne=120,ie=50,ee=1.2,we=.1,me=40;let J=0;const re=(L,le)=>le===1?L/3:le===2?L*10:Math.abs(L)<ie?L/ne:Math.sign(L)*Math.max(1,Math.round(Math.abs(L)/ne)),Be=L=>L.ctrlKey&&L.deltaMode===0&&Math.abs(L.deltaY)<ie,Ue=()=>t.mode===Ro.ORTHOGRAPHIC_CAMERA?(t.orthoTop-t.orthoBottom)/2:t.radius*Math.tan(t.fov/2);function Qe(L){if(t.mode!==Ro.ORTHOGRAPHIC_CAMERA)return t.radius=Math.max(t.lowerRadiusLimit??0,t.radius*L);t.orthoLeft*=L,t.orthoRight*=L,t.orthoTop*=L,t.orthoBottom*=L}t.panningInertia=0,e.onBeforeRenderObservable.add(()=>{t.panningSensibility=T.clientHeight/(2*Ue()),t.mode!==Ro.ORTHOGRAPHIC_CAMERA&&(t.minZ=$())});function We(L,le){const pe=Ue()*we,be=t.getDirection(ce.Right()),He=t.getDirection(ce.Up());t.target.addInPlace(be.scale(L*pe).addInPlace(He.scale(le*pe)))}T.addEventListener("wheel",L=>{L.preventDefault();const le=re(L.deltaY,L.deltaMode);o.trigger_redraw=Math.max(o.trigger_redraw,3),Be(L)||!(L.ctrlKey||L.shiftKey)?J+=Math.log(ee)*le:L.ctrlKey?We(le,0):We(0,-(L.deltaY?le:re(L.deltaX,L.deltaMode)))},{passive:!1});let Ae=0;e.onBeforeRenderObservable.add(()=>{const L=performance.now(),le=Math.min(L-Ae,100);if(Ae=L,Math.abs(J)<1e-4)return J=0;const pe=J*(1-Math.exp(-le/me));Qe(Math.exp(pe)),J-=pe})}const Js=256,rT=new URL("/sdf-editor/assets/brdf-SgUEGSKO.png",import.meta.url);let iT=null;function Qv(e){if(e.environmentBRDFTexture)return e.environmentBRDFTexture;const t=new fm(null,Js,Js,jn.TEXTUREFORMAT_RGBA,e,!1,!1,fh.BILINEAR_SAMPLINGMODE,jn.TEXTURETYPE_HALF_FLOAT);return t.name="EnvironmentBRDFTexture",t.wrapU=t.wrapV=fh.CLAMP_ADDRESSMODE,t.getInternalTexture().isReady=!1,e.environmentBRDFTexture=t,(iT??=lT()).then(n=>e.isDisposed||t.update(n)),t}async function lT(){const e=await cT(new Uint8Array(await(await fetch(rT)).arrayBuffer())),t=new Float16Array(Js*Js*4);for(let n=0;n<t.length;n+=4){const o=e[n+3]/255;for(let a=0;a<3;a++)t[n+a]=(e[n+a]/255)**2.2/o;t[n+3]=1}return t}async function cT(e){const t=new DataView(e.buffer),n=[];for(let r=8;r<e.length;){const i=t.getUint32(r);String.fromCharCode(...e.subarray(r+4,r+8))==="IDAT"&&n.push(e.subarray(r+8,r+8+i)),r+=12+i}const o=new Uint8Array(await new Response(new Blob(n).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),a=Js*4,s=new Uint8Array(Js*a);for(let r=0;r<Js;r++){const i=o[r*(a+1)],l=o.subarray(r*(a+1)+1,(r+1)*(a+1));for(let c=0;c<a;c++){const d=r*a+c,u=c>=4?s[d-4]:0,h=r?s[d-a]:0,f=c>=4&&r?s[d-a-4]:0;s[d]=l[c]+[0,u,h,u+h>>1,dT(u,h,f)][i]&255}}return s}function dT(e,t,n){const o=e+t-n,a=Math.abs(o-e),s=Math.abs(o-t),r=Math.abs(o-n);return a<=s&&a<=r?e:s<=r?t:n}const Er=8,Fr=256,Qc=32,qr=12,uT={wgsl:`varying vUV: vec2f;
uniform size: f32;
var sdfDepth: texture_2d<f32>;
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let at = vec2i(fragmentInputs.position.xy) * ${Er};
  var least = 1e30;
  for (var y = 0; y < ${Er}; y++) {
    for (var x = 0; x < ${Er}; x++) {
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
  ivec2 at = ivec2(gl_FragCoord.xy) * ${Er};
  float least = 1e30;
  for (int y = 0; y < ${Er}; y++) {
    for (int x = 0; x < ${Er}; x++) {
      least = min(least, texelFetch(sdfDepth, at + ivec2(x, y), 0).r);
    }
  }
  gl_FragColor = vec4(least, 0.0, 0.0, 1.0);
}`},Y0=["sdfLeastNear","sdfLeastFar"],fT={"!\\bshadow\\s*=\\s*computeShadowWithPCSS(16|32|64)\\(":"shadow = sdfSoftShadow("},hT={wgsl:`var sdfLeastNear: texture_2d<f32>;
var sdfLeastFar: texture_2d<f32>;
// the least depth in the box of the pyramid's texels around uv that reach holds, at most 4 by 4 of them
fn sdfNearestCaster(uv: vec2f, reach: f32) -> f32 {
  let near = reach * ${Fr}.0 <= 1.5;
  let size = select(${Qc}.0, ${Fr}.0, near);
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
  for (var i = 0; i < ${qr}; i++) {
    let a = f32(i) * 2.3999632 + turn;
    let at = uv + sqrt((f32(i) + 0.5) / ${qr}.0) * radius * vec2f(cos(a), sin(a));
    lit += textureSampleCompareLevel(shadowTexture, shadowSampler, at, z);
  }
  let shade = mix(darkness, 1.0, lit / ${qr}.0);
  return mix(shade, 1.0, smoothstep(1.0 - falloff, 1.00000012, clamp(dot(clip.xy, clip.xy), 0.0, 1.0)));
}`,glsl:`uniform highp sampler2D sdfLeastNear;
uniform highp sampler2D sdfLeastFar;
float sdfNearestCaster(vec2 uv, float reach) {
  bool near = reach * ${Fr}.0 <= 1.5;
  float size = near ? ${Fr}.0 : ${Qc}.0;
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
  for (int i = 0; i < ${qr}; i++) {
    float a = float(i) * 2.3999632 + turn;
    vec2 at = uv + sqrt((float(i) + 0.5) / ${qr}.0) * radius * vec2(cos(a), sin(a));
    lit += texture(shadowSampler, vec3(at, z));
  }
  float shade = mix(darkness, 1.0, lit / ${qr}.0);
  return mix(shade, 1.0, smoothstep(1.0 - falloff, 1.00000012, clamp(dot(clip.xy, clip.xy), 0.0, 1.0)));
}`},Cc=new WeakMap;function Zv(e){const t=Cc.get(e);if(t)return t.levels;const n=fm.CreateRTexture(new Float32Array([2]),1,1,e,!1,!1,jn.TEXTURE_NEAREST_SAMPLINGMODE,jn.TEXTURETYPE_FLOAT);return Cc.set(e,{levels:[n,n],none:n}),Cc.get(e).levels}function pT(e,t){const n=e.getEngine(),o=n.isWebGPU?bl.WGSL:bl.GLSL,a=new c0(n),s=new d0({engine:n,name:"sdfLeastDepth",fragmentShader:uT[n.isWebGPU?"wgsl":"glsl"],useShaderStore:!1,uniformNames:["size"],samplerNames:["sdfDepth"],shaderLanguage:o}),r=v=>n.createRenderTargetTexture(v,{type:jn.TEXTURETYPE_FLOAT,format:jn.TEXTUREFORMAT_R,samplingMode:jn.TEXTURE_NEAREST_SAMPLINGMODE,generateDepthBuffer:!1,generateMipMaps:!1}),i=r(Fr),l=r(Qc),c=[i,l].map(v=>new hm(v.texture));Zv(e);const d=Cc.get(e);let u=null,h=0;s.onApplyObservable.add(()=>{s.effect.setTexture("sdfDepth",u),s.effect.setFloat("size",h)});const f=t.getShadowMap(),p=()=>{s.effect.isReady()&&([[f,i,Fr],[c[0],l,Qc]].forEach(([v,g,x])=>{u=v,h=x,a.render(s,g)}),d.levels=c)},m=f.onAfterRenderObservable.add(p);return{dispose(){f.onAfterRenderObservable.remove(m),d.levels=[d.none,d.none],s.dispose(),a.dispose(),i.dispose(),l.dispose()}}}const qp=new WeakMap,Fs=e=>qp.get(e)??qp.set(e,new hm(e)).get(e),mT=[0,1,2,3,4,5,6,7].map(e=>`#if defined(SHADOW${e}) && !defined(SHADOWCSM${e}) && !defined(SHADOWCUBE${e})
#define vPositionFromLight${e} (lightMatrix${e} * vec4(sdfPositionW, 1.0))
#define vDepthMetric${e} sdfDepthMetric(lightMatrix${e} * vec4(sdfPositionW, 1.0), light${e}.depthValues)
#endif`).join(`
`),Jv=`fn sdfShade(light: i32) -> f32 {
  let mine = abs(uniforms.sdfLights - vec4f(f32(light))) < vec4f(0.5);
  let s = select(vec4f(1.0), sdfShares, mine);
  return s.x * s.y * s.z * s.w;
}`,e1=`float sdfShade(int light) {
  vec4 s = mix(vec4(1.0), sdfShares, vec4(lessThan(abs(sdfLights - vec4(float(light))), vec4(0.5))));
  return s.x * s.y * s.z * s.w;
}`,Zc={wgsl:{"!var diffuse(\\d+): vec4f=light((\\d+))\\.vLightDiffuse;":"var diffuse$1: vec4f=light$2.vLightDiffuse;sdfLightShare=sdfShade($3);","!\\baggShadow\\+=shadow;":"shadow*=sdfLightShare;aggShadow+=shadow*1.0;"},glsl:{"!vec4 diffuse(\\d+)=light((\\d+))\\.vLightDiffuse;":"vec4 diffuse$1=light$2.vLightDiffuse;sdfLightShare=sdfShade($3);","!\\baggShadow\\+=shadow;":"shadow*=sdfLightShare;aggShadow+=shadow*1.0;"}},vT={CUSTOM_FRAGMENT_DEFINITIONS:`varying sdfNdc: vec2f;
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
${Jv}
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
fragmentOutputs.fragDepth = clamp(sdfClip.z / sdfClip.w, 0.0, 1.0);`,CUSTOM_FRAGMENT_UPDATE_ALBEDO:"surfaceAlbedo = sdfAlbedo;",CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS:"metallicRoughness = vec2f(sdfMaterial.x, sdfMaterial.y);","!cotangent_frame\\(normalW,(input|fragmentInputs)\\.vPositionW,TBNUV, vec2f\\(1\\.,1\\.\\)\\);":"sdfFrame(normalW);","!\\b(input|fragmentInputs)\\.vPositionW\\b":"sdfPositionW",...Zc.wgsl,"!var anisotropy: f32=vAnisotropy\\.b;":"var anisotropy: f32=vAnisotropy.b*sdfRound;","!var thickness: f32=vThicknessParam\\.y;":"var thickness: f32=select(vThicknessParam.y, sdfThickness, sdfThickness > 0.0);","!\\b(input|fragmentInputs)\\.vNormalW\\b":"sdfNormalW","!\\b(input|fragmentInputs)\\.vPositionFromLight(\\d+)\\b":"(uniforms.lightMatrix$2 * vec4f(sdfPositionW, 1.0))","!\\b(input|fragmentInputs)\\.vDepthMetric((\\d+))\\b":"sdfDepthMetric(uniforms.lightMatrix$2 * vec4f(sdfPositionW, 1.0), light$3.depthValues)","!outParams\\.ambientOcclusionColor=ambientOcclusionColor;":"outParams.ambientOcclusionColor=ambientOcclusionColor*sdfMaterial.z;"},gT={CUSTOM_FRAGMENT_DEFINITIONS:`varying vec2 sdfNdcV;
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
${mT}
${e1}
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
gl_FragDepth = clamp(sdfClip.z / sdfClip.w * 0.5 + 0.5, 0.0, 1.0);`,CUSTOM_FRAGMENT_UPDATE_ALBEDO:"surfaceAlbedo = sdfAlbedo;",CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS:"metallicRoughness = vec2(sdfMaterial.x, sdfMaterial.y);","!cotangent_frame\\(normalW,\\s*vPositionW,\\s*TBNUV,\\s*vec2\\(1\\.,\\s*1\\.\\)\\);":"sdfFrame(normalW);",...Zc.glsl,"!float anisotropy=vAnisotropy\\.b;":"float anisotropy=vAnisotropy.b*sdfRound;","!float thickness=vThicknessParam\\.y;":"float thickness=sdfThickness > 0.0 ? sdfThickness : vThicknessParam.y;","!outParams\\.ambientOcclusionColor=ambientOcclusionColor;":"outParams.ambientOcclusionColor=ambientOcclusionColor*sdfMaterial.z;"},yT={wgsl:{CUSTOM_VERTEX_DEFINITIONS:"varying sdfNdc: vec2f;",CUSTOM_VERTEX_MAIN_END:`vertexOutputs.position = vec4f(vertexInputs.position.xy, 0.5, 1.0);
vertexOutputs.sdfNdc = vertexInputs.position.xy;`},glsl:{CUSTOM_VERTEX_DEFINITIONS:"varying vec2 sdfNdcV;",CUSTOM_VERTEX_MAIN_END:`gl_Position = vec4(position.xy, 0.5, 1.0);
sdfNdcV = position.xy;`}},Jc=(e,t,n=fT)=>({...e,CUSTOM_FRAGMENT_DEFINITIONS:`${e.CUSTOM_FRAGMENT_DEFINITIONS}
${hT[t]}`,...n}),t1=(e,t)=>Y0.forEach((n,o)=>e.setTexture(n,Zv(t)[o])),bT={"!\\bshadow\\s*=\\s*computeShadowWithPCSS(16|32|64)\\(\\s*(input|fragmentInputs)\\.vPositionFromLight(\\d+)\\s*,\\s*(input|fragmentInputs)\\.vDepthMetric((\\d+))":"shadow = sdfSoftShadow((uniforms.lightMatrix$3 * vec4f(sdfPositionW, 1.0)), sdfDepthMetric(uniforms.lightMatrix$5 * vec4f(sdfPositionW, 1.0), light$6.depthValues)"},Pp={wgsl:Jc(vT,"wgsl",bT),glsl:Jc(gT,"glsl")};class xT extends mm{constructor(t,n,o){super(t,"SdfSurface",300,{SDF_SURFACE:!1},!0,!0),this.surface=n,this.slot=o,t.forceIrradianceInFragment=!0}getClassName(){return"SdfSurfacePlugin"}isCompatible(){return!0}prepareDefines(t){t.SDF_SURFACE=!0}getUniforms(){return{ubo:[{name:"sdfInvView",size:16,type:"mat4"},{name:"sdfInvProjection",size:16,type:"mat4"},{name:"sdfScale",size:2,type:"vec2"},{name:"sdfView",size:2,type:"vec2"},{name:"sdfSlot",size:1,type:"float"},{name:"sdfOrtho",size:1,type:"float"},{name:"sdfEdged",size:1,type:"float"},{name:"sdfLights",size:4,type:"vec4"}],fragment:`uniform mat4 sdfInvView;
uniform mat4 sdfInvProjection;
uniform vec2 sdfScale;
uniform vec2 sdfView;
uniform float sdfSlot;
uniform float sdfOrtho;
uniform float sdfEdged;
uniform vec4 sdfLights;`}}getSamplers(t){t.push("sdfG0","sdfG1","sdfG2","sdfG3","sdfE0","sdfE1",...Y0)}bindForSubMesh(t,n,o,a){const s=n.activeCamera,{march:r,shares:i,edges:l,scale:c,view:d,lights:u}=this.surface(),[h,f]=c,[p,m]=d;t.updateMatrix("sdfInvView",en.Invert(s.getViewMatrix())),t.updateMatrix("sdfInvProjection",en.Invert(s.getProjectionMatrix())),t.updateFloat2("sdfScale",h,f),t.updateFloat2("sdfView",p,m),t.updateFloat("sdfSlot",this.slot),t.updateFloat("sdfOrtho",s.mode===1?1:0),t.updateFloat("sdfEdged",l?1:0);const v=a.getMesh().lightSources,[g,x,w,z]=[0,1,2,3].map(y=>u[y]?v.indexOf(u[y]):-1);t.updateFloat4("sdfLights",g,x,w,z),t.setTexture("sdfG0",Fs(r[0])),t.setTexture("sdfG1",Fs(r[1])),t.setTexture("sdfE0",Fs((l??r)[0])),t.setTexture("sdfE1",Fs((l??r)[1])),t.setTexture("sdfG2",Fs((i??r)[0])),t.setTexture("sdfG3",Fs((i??r)[1])),t1(t,n)}getCustomCode(t,n){const o=n===1;return t==="vertex"?yT[o?"wgsl":"glsl"]:o?Pp.wgsl:Pp.glsl}}let $p=null;const Ip={wgsl:{CUSTOM_FRAGMENT_DEFINITIONS:`var sdfMeshShares: texture_2d<f32>;
var<private> sdfShares: vec4f = vec4f(1.0);
var<private> sdfLightShare: f32 = 1.0;
${Jv}`,CUSTOM_FRAGMENT_MAIN_BEGIN:"if (uniforms.sdfOn > 0.5) { sdfShares = textureLoad(sdfMeshShares, vec2i(fragmentInputs.position.xy * uniforms.sdfScale), 0); }",...Zc.wgsl},glsl:{CUSTOM_FRAGMENT_DEFINITIONS:`uniform highp usampler2D sdfMeshShares;
vec4 sdfShares = vec4(1.0);
float sdfLightShare = 1.0;
${e1}`,CUSTOM_FRAGMENT_MAIN_BEGIN:"if (sdfOn > 0.5) sdfShares = uintBitsToFloat(texelFetch(sdfMeshShares, ivec2(gl_FragCoord.xy * sdfScale), 0));",...Zc.glsl}};class _T extends mm{constructor(t,n){super(t,"SdfShadow",300,{SDF_SHADOW:!1},!0,!0),this.surface=n}getClassName(){return"SdfShadowPlugin"}isCompatible(){return!0}prepareDefines(t){t.SDF_SHADOW=!0}getUniforms(){return{ubo:[{name:"sdfScale",size:2,type:"vec2"},{name:"sdfOn",size:1,type:"float"},{name:"sdfLights",size:4,type:"vec4"}],fragment:`uniform vec2 sdfScale;
uniform float sdfOn;
uniform vec4 sdfLights;`}}getSamplers(t){t.push("sdfMeshShares",...Y0)}bindForSubMesh(t,n,o,a){const{march:s,shares:r,meshes:i,scale:l,lights:c}=this.surface();t.updateFloat2("sdfScale",...l),t.updateFloat("sdfOn",i?1:0);const d=a.getMesh().lightSources;t.updateFloat4("sdfLights",...[0,1,2,3].map(u=>c[u]?d.indexOf(c[u]):-1)),t.setTexture("sdfMeshShares",Fs(i??(r??s)[0])),t1(t,n)}getCustomCode(t,n){return t!=="fragment"?null:($p??={wgsl:Jc(Ip.wgsl,"wgsl"),glsl:Jc(Ip.glsl,"glsl")},$p[n===1?"wgsl":"glsl"])}}const n1=({r:e,g:t,b:n})=>new ft(e,t,n).toLinearSpace();function Q0(e,t){for(const[n,o]of Object.entries(t))o&&typeof o=="object"&&"r"in o?e[n]=n1(o):o&&typeof o=="object"&&"x"in o?e[n]=new Ac(o.x,o.y):o&&typeof o=="object"?Q0(e[n],o):e[n]=o}function o1(e,t,n){const o=E0(n);Qv(e);const a=new pm(t,e),{r:s,g:r,b:i,a:l,metallic:c,roughness:d,...u}=o;return Object.assign(a,{albedoColor:n1({r:s,g:r,b:i}),alpha:l,metallic:c,roughness:d}),Q0(a,u),a}function wT({scene:e,raymarcher:t,settled:n=()=>!0}){const o=[];let a=0;const s=l=>{const c=new Rc(`sdfSurface${l}`,e),d=new Dg;d.positions=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],d.normals=[0,0,-1,0,0,-1,0,0,-1,0,0,-1],d.indices=[0,2,1,0,3,2],d.applyToMesh(c),Object.assign(c,{alwaysSelectAsActiveMesh:!0,isPickable:!1,doNotSerialize:!0,receiveShadows:!0,metadata:{sdfSurface:!0}}),Qv(e);const u=new pm(`sdfSurface${l}`,e);return Object.assign(u,{metallic:0,roughness:.5,backFaceCulling:!1}),new xT(u,t.surface,l),c.material=u,{mesh:c,material:u,key:null}},r=()=>{const{wanted:l,slots:c,march:d}=t.surface();if(a=c.length,l&&d.length)for(const u of e.meshes)u.receiveShadows&&u.material&&!u.metadata?.sdfSurface&&!u.material.pluginManager?.getPlugin("SdfShadow")&&new _T(u.material,t.surface);for(;o.length<c.length;)o.push(s(o.length));o.forEach((u,h)=>{u.mesh.setEnabled(l&&n()&&h<c.length);const f=h<c.length?JSON.stringify(c[h]):null;f&&f!==u.key&&(Q0(u.material,c[h]),u.key=f)})},i=e.onBeforeRenderObservable.add(r);return{materials:()=>o.map(l=>l.material),ready:()=>a>0&&o.slice(0,a).every(l=>l.mesh.isEnabled()&&l.material.isReady(l.mesh)),dispose(){e.onBeforeRenderObservable.remove(i);for(const l of o)l.mesh.dispose(!1,!0)}}}const ga=64,ST=[[[1,0,0],[0,0,-1],[0,-1,0]],[[-1,0,0],[0,0,1],[0,-1,0]],[[0,1,0],[1,0,0],[0,0,1]],[[0,-1,0],[1,0,0],[0,0,-1]],[[0,0,1],[1,0,0],[0,-1,0]],[[0,0,-1],[-1,0,0],[0,-1,0]]];function kT(e){return ST.map(([t,n,o])=>{const a=new Float32Array(ga*ga*4);for(let s=0;s<ga;s++)for(let r=0;r<ga;r++){const[i,l]=[(r+.5)/ga*2-1,(s+.5)/ga*2-1],c=[0,1,2].map(u=>t[u]+n[u]*i+o[u]*l),d=Math.hypot(...c);a.set([...Lm(e,c.map(u=>u/d),{disc:!1}),1],4*(s*ga+r))}return a})}function zT({scene:e,world:t}){const n=e.getEngine(),o=new Bg("sdfWorldSun",new ce(0,-1,0),e);o.radius=.125;let a=null,s=null,r=null;const i=()=>{const p=o.direction.normalizeToNew(),m=ce.Cross(Math.abs(p.y)>.999?ce.Forward():ce.Up(),p).normalize(),v=ce.Cross(p,m),g=[1/0,1/0,1/0],x=[-1/0,-1/0,-1/0];for(const T of a.getShadowMap().renderList)if(T.isEnabled())for(const A of T.getBoundingInfo().boundingBox.vectorsWorld){const P=A.subtract(o.position);[ce.Dot(P,m),ce.Dot(P,v),ce.Dot(P,p)].forEach((_,C)=>{g[C]=Math.min(g[C],_),x[C]=Math.max(x[C],_)})}if(g[2]===1/0)return;const w=Math.max(x[0]-g[0],x[1]-g[1],.01)*(1+2*o.shadowOrthoScale),z=Math.max(g[2]-.5,.1),y=x[2]+w;(o.shadowMinZ!==z||o.shadowMaxZ!==y)&&Object.assign(o,{shadowMinZ:z,shadowMaxZ:y}),a.contactHardeningLightSizeUVRatio=o.radius*(y-z)/w,a.bias=.01/(y-z)},l=()=>{const p=e.meshes.filter(m=>m.metadata?.sdfScene);p.length&&!a&&(a=new Fg(2048,o),Object.assign(a,{useContactHardeningShadow:!0,normalBias:.01}),s=pT(e,a),r=e.onBeforeRenderObservable.add(i)),!p.length&&a&&(e.onBeforeRenderObservable.remove(r),s.dispose(),a=void a.dispose()),a&&(a.getShadowMap().renderList=p)};let c=null,d=null,u=0;const h=p=>{const m=Sl(p);o.direction=new ce(...m.sunDirection).negate(),o.position=o.direction.scale(-200),o.diffuse=new ft(...m.sunColour),o.specular=o.diffuse,o.intensity=1,e.environmentIntensity=m.ambient,e.fogMode=m.fogDensity>0?nr.FOGMODE_EXP:nr.FOGMODE_NONE,e.fogDensity=m.fogDensity,e.fogColor=new ft(...m.fogColour);const v=kT(m),g=new Ng(e,v,ga,jn.TEXTUREFORMAT_RGBA,jn.TEXTURETYPE_FLOAT,!0,!1,jn.TEXTURE_TRILINEAR_SAMPLINGMODE);g.gammaSpace=!1;const[x,w,z,y,T,A]=v;g.sphericalPolynomial=Gg.ConvertCubeMapToSphericalPolynomial({size:ga,right:x,left:w,up:z,down:y,front:T,back:A,format:jn.TEXTUREFORMAT_RGBA,type:jn.TEXTURETYPE_FLOAT,gammaSpace:!1});const P=++u;new Vg(n).prefilter(g).then(()=>{if(P!==u)return g.dispose();d?.dispose(),d=g,e.environmentTexture=g})},f=e.onBeforeRenderObservable.add(()=>{l();const p=JSON.stringify(t());p!==c&&(c=p,h(t()))});return{sun:o,settled:()=>!!d&&e.environmentTexture===d,dispose(){e.onBeforeRenderObservable.remove(f),e.onBeforeRenderObservable.remove(r),s?.dispose(),a?.dispose(),o.dispose(),d?.dispose()}}}const TT={sphere:Wg,torus:jg,box:Lg,cylinder:qf,capsule:Ug};function MT({scene:e,meshes:t,settled:n=()=>!0}){let o=[],a=null;const s=e.onBeforeRenderObservable.add(()=>{for(const l of o)l.setEnabled(n());const r=t()??[],i=JSON.stringify(r);if(i!==a){a=i;for(const l of o)l.dispose(!1,!0);o=r.map((l,c)=>{const d=TT[l.kind](`mesh${c}`,l.options??{},e);return d.position.set(...l.position??[0,0,0]),d.rotation.set(...l.rotation??[0,0,0]),d.material=o1(e,`mesh${c}`,l.material),Object.assign(d,{isPickable:!1,receiveShadows:!0,metadata:{sdfScene:!0}}),d.setEnabled(n()),d})}});return{dispose(){e.onBeforeRenderObservable.remove(s);for(const r of o)r.dispose(!1,!0)}}}const Dp=3,Sf=5,CT=.08,RT=1.0005,kf=1.15,AT=.08;function OT({engine:e,floor:t,frameTime:n}){let o=null,a=t(),s=a,r=1,i=0,l=-1,c=performance.now();const d=[];let u=!0,h=0,f=null,p=0;const m=[];let v=1e3/60,g=null,x=requestAnimationFrame(function y(T){g!==null&&(m.push(T-g),m.length>120&&m.shift(),v=Math.max(4,[...m].sort((A,P)=>A-P)[Math.floor(m.length/10)])),g=T,x=requestAnimationFrame(y)});function w(y){const T=performance.now();d.push(T-c),d.length>Sf&&d.shift(),c=T,i=y===l?i+1:0,l=y,r=Math.min(1,r*RT);const A=[...d].sort((C,M)=>C-M)[d.length>>1],P=o?.()??A;if(i)return;const _=n(v);if(!(p>0&&--p)){if(f!==null&&(h=Math.max(0,f-P),f=null),u&&P>kf*_){u=!1,f=P,p=Sf;return}if(!u&&P+h<_/kf){u=!0,p=Sf;return}P>kf*_?(r=Math.max(t(),a*.97),a*=Math.sqrt(_/P)):a+=(r-a)*CT,a=Math.min(1,Math.max(t(),a)),(a<s||a-s>=AT||a===1)&&(s=a)}}const z=()=>i>=Dp?1:s;return{frame:w,measureBy(y){o=y},dispose:()=>cancelAnimationFrame(x),moving:()=>i<Dp,edges:()=>u,share:z,size(){const y=z();return{width:Math.max(1,Math.round(e.getRenderWidth(!0)*y)),height:Math.max(1,Math.round(e.getRenderHeight(!0)*y))}}}}const zf=new URLSearchParams(location.search),a1=e=>e.shading==="wireframe"&&e.wireframe?.sdf===!1?"solid":e.shading,Us={prune:zf.get("prune")!=="0",own:zf.get("own")!=="0",share:Number(zf.get("share"))||null},ET=16,qT=4,s1=()=>Math.min(devicePixelRatio,2);function ed(e,t,n=null){const o=new Set([t].flat().filter(Boolean)),a=n&&r1(e.root,n)||(n?Object.create(e.root,{children:{value:[]}}):e.root);if(!o.size)return a;const s=r=>{if(o.has(r.id))return r;const i=(r.children??[]).map(s).filter(Boolean);return i.length?Object.create(r,{op:{value:"opUnion"},children:{value:i}}):null};return s(a)??a}function r1(e,t){const n=e.children??[],o=n.filter(r=>!r.hidden?.[t]).map(r=>r1(r,t)).filter(Boolean);if(n.length&&!o.length)return null;const a=e.modifiers?.filter(r=>!r.hidden?.[t]);return o.length===n.length&&o.every((r,i)=>r===n[i])&&a?.length===e.modifiers?.length?e:Object.create(e,{children:{value:o},modifiers:{value:a}})}function Bp(e,t=[]){const n=[],o=a=>{n.push(a.id);for(const s of a.children??[])o(s)};for(const a of t){const s=a&&e.findNodeById(a);s&&o(s)}return n}function PT(e,t,n,o,a,s){const r=e.getEngine(),i=OT({engine:r,floor:()=>Math.min(1,1/a.display.resolution_multiplier/s1()),frameTime:C=>a.display.target_fps==="display"?C:1e3/a.display.target_fps});let l=Sl(o.world);o.onWorldChangedObservable?.add(C=>l=Sl(C));let c=()=>null,d=null,u="";const h=()=>{const C=`${s.selection}|${s.selected_shape_id}`;return(!d||C!==u)&&(d={ids:Bp(o,s.selection),active:Bp(o,[s.selected_shape_id])}),u=C,d},f=()=>a.display.optimise;let p=null;const m=()=>({width:r.getRenderWidth(!0),height:r.getRenderHeight(!0)}),v=Hc({size:Us.share?()=>({width:Math.ceil(r.getRenderWidth(!0)*Us.share),height:Math.ceil(r.getRenderHeight(!0)*Us.share)}):()=>f().dynamic?i.size():m(),edges:()=>f().edges&&(Us.share||i.edges()),temporal:()=>f().temporal,warm:()=>f().warm,volume:()=>f().volume,pbr:()=>f().pbr,pbrReady:()=>!!p?.ready(),scene:e,camera:t,light:n,own:()=>f().own,settings:()=>({...a.display.raymarch,ao_every:f().ao&&f().dynamic&&i.moving()?qT:1,resolution_multiplier:a.display.resolution_multiplier,outline:a.display.outline,rendered_selection:a.display.rendered_selection,transforming:!!s.transforming,grid:a.display.show_world_grid&&(a.display.shading!=="rendered"||a.display.rendered_grid),shading:a1(a.display),wireframe:a.display.wireframe,world:l,samples:f().refine?ET:0,debug:a.display.debug,selected:s.selected_shape_id,selection:h(),hidden:()=>c()})}),g=()=>a.display.shading==="rendered"?"render":"viewport",x=()=>a.display.shading==="wireframe"&&a.display.wireframe?.xray!==!1&&s.selection?.length>0;let w=null;const z=()=>{const C=Hc({size:()=>v.size(),scene:e,camera:t,light:n,own:()=>f().own,refines:!1,settings:()=>({...a.display.raymarch,occluded:!1,selected:0,samples:0,debug:"none",shading:"solid",grid:!1})});return C.setEnabled(!1),C};let y=null;const T=()=>{const C=x()&&s.selection.join();C&&C!==y&&(w??=z(),w.setTree(ed(o,s.selection,g()),{prune:f().prune})),y=C};e.onBeforeRenderObservable.add(()=>{T(),y&&w.march()}),c=()=>y?w.marched():null;const A=()=>{d=null,v.setTree(s.preview_tree??ed(o,s.local_view,g()),{prune:f().prune}),y=null};A(),e.onAfterRenderObservable.add(()=>i.frame(v.changes())),v.adaptive=i,o.onNeedsRedrawObservable.add(A),Te(Vr(s,"local_view"),A),Te(()=>[s.preview_tree,g()],A),Te(()=>f().prune,A),e.onAfterRenderObservable.add(()=>{s.selected_shape_id_buffer=v.hovered()}),Te(Vr(a.display,"mode"),C=>{v.setEnabled(C!==Zs.poly),a.extract.enabled=C!==Zs.raymarched},{immediate:!0}),e.onDisposeObservable.add(()=>{v.dispose(),i.dispose(),w?.dispose()});const P=zT({scene:e,world:()=>o.world}),_=()=>P.settled()&&v.compiled();return p=wT({scene:e,raymarcher:v,settled:_}),MT({scene:e,meshes:()=>o.meshes,settled:_}),v}const $T={GLSL:{vertex:`precision highp float;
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
}`}};function IT(e,t){const n=t.getEngine().isWebGPU,o=$T[n?"WGSL":"GLSL"],a=n?Pf.ShadersStoreWGSL:Pf.ShadersStore;a.editorGridVertexShader=o.vertex,a.editorGridFragmentShader=o.fragment;const s=new Hg(e,t,"editorGrid",{attributes:["position"],uniforms:["world","viewProjection","mainColor","lineColor","opacity"],needAlphaBlending:!0,shaderLanguage:n?bl.WGSL:bl.GLSL});return s.backFaceCulling=!1,s.setColor3("mainColor",new ft(.18,.18,.27)),s.setColor3("lineColor",new ft(.3,.3,.3)),s}function DT(e,{global_settings:t}){const n=e.activeCamera,o=2e4;e.fogMode=nr.FOGMODE_LINEAR,e.fogStart=20,e.fogEnd=o,n.maxZ=o;const a=.25,r=[{name:"grid_Y+",normal:new ce(0,1,0),rotation:ce.Zero()},{name:"grid_Y-",normal:new ce(0,-1,0),rotation:new ce(Math.PI,0,0)},{name:"grid_X+",normal:new ce(1,0,0),rotation:new ce(0,0,-Math.PI/2)},{name:"grid_X-",normal:new ce(-1,0,0),rotation:new ce(0,0,Math.PI/2)},{name:"grid_Z+",normal:new ce(0,0,1),rotation:new ce(Math.PI/2,0,0)},{name:"grid_Z-",normal:new ce(0,0,-1),rotation:new ce(-Math.PI/2,0,0)}].map(u=>{const h=yl.CreateGround(u.name,{width:o,height:o},e);h.rotation=u.rotation,h.position=ce.Zero();const f=IT(u.name+"Mat",e);return f.setFloat("opacity",a),h.material=f,{normal:u.normal,mesh:h,material:f}}),l=[{name:"axisX",points:[new ce(-2e4/2,0,0),new ce(o/2,0,0)],color:new ft(1,0,0),dir:new ce(1,0,0)},{name:"axisY",points:[new ce(0,-2e4/2,0),new ce(0,o/2,0)],color:new ft(0,1,0),dir:new ce(0,1,0)},{name:"axisZ",points:[new ce(0,0,-2e4/2),new ce(0,0,o/2)],color:new ft(0,0,1),dir:new ce(0,0,1)}].map(u=>{const h=yl.CreateLines(u.name,{useVertexAlpha:!0,points:u.points},e);return h.color=u.color,h.alpha=a,{dir:u.dir,mesh:h}});function c(u){r.forEach(({mesh:h})=>h.setEnabled(u)),l.forEach(({mesh:h})=>h.setEnabled(u))}const d=()=>t.display.show_world_grid&&t.display.mode===Zs.poly;Te(d,c,{immediate:!0}),e.onBeforeRenderObservable.add(()=>{if(!d())return;const u=n.getTarget().subtract(n.position).normalize(),h=.99,f=2;r.forEach(({normal:m,material:v})=>{const x=(Math.abs(ce.Dot(u,m))-h)/(1-h),w=Math.max(0,Math.min(1,x));v.setFloat("opacity",a*Math.pow(w,f))});const p=.4;l.forEach(({dir:m,mesh:v})=>{const w=(1-Math.abs(ce.Dot(u,m))-p)/(1-p),z=Math.max(0,Math.min(1,w));v.alpha=.5*Math.pow(z,f)})})}class BT extends Ml{constructor(t,n,o){super(t,n,o),this.children=vl(this.children),this.modifiers=vl(this.modifiers)}addChild(t){const n=super.addChild(t);return this.scene._adoptRecursive(n),n}}class FT extends J5{_setRoot(t){super._setRoot(t),this._adoptRecursive(this.root)}_adoptRecursive(t){Object.setPrototypeOf(t,BT.prototype),t.children=vl(t.children),t.modifiers=vl(t.modifiers);for(const n of t.children)this._adoptRecursive(n)}addNode(t,n){const o=super.addNode(t,n);return this._adoptRecursive(o),o}duplicateNode(t,n=!1){const o=super.duplicateNode(t,n);return this._adoptRecursive(o),o}}function NT(e,{limit:t=200,settle:n=300}={}){const o=()=>JSON.stringify(e.snapshot()),a=[o()],s=[];let r=null,i=!1;function l(){clearTimeout(r),r=null;const u=o();u!==a.at(-1)&&(a.push(u),a.length>t&&a.shift(),s.length=0)}function c(u){i=!0,e.restore(JSON.parse(u)),i=!1}function d(){i||(clearTimeout(r),r=setTimeout(l,n))}return{edited:d,undo(){return l(),a.length<2?!1:(s.push(a.pop()),c(a.at(-1)),!0)},redo(){return s.length?(a.push(s.pop()),c(a.at(-1)),!0):!1},dispose(){clearTimeout(r)}}}const i1=`
const DISPATCH_ROW = 256u;
fn dispatchedGroup(group: vec3u) -> u32 { return group.y * DISPATCH_ROW + group.x; }
`,GT=`
struct Grid {
  origin: vec3f,
  spacing: f32,
  points: u32,
  generation: u32,
  lipschitz: f32,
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

struct Counts {
  liveBricks: atomic<u32>,
  crossings: atomic<u32>,
  activeCells: atomic<u32>,
}

@group(0) @binding(0) var<uniform> grid: Grid;
@group(0) @binding(1) var<storage, read_write> counts: Counts;
@group(0) @binding(2) var<storage, read_write> scanArgs: DispatchArgs;
@group(0) @binding(3) var<storage, read_write> listArgs: ListArgs;
@group(0) @binding(4) var<storage, read_write> liveBricks: array<u32>;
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
@group(0) @binding(15) var<storage, read_write> cellEdgeMasks: array<atomic<u32>>;
@group(0) @binding(16) var<storage, read_write> cellEdgeCrossings: array<u32>;

const BRICK = 4;
const WORKGROUP = 64u;
const ZERO_STEPS = 4;
const AXES = array<vec3i, 3>(vec3i(1, 0, 0), vec3i(0, 1, 0), vec3i(0, 0, 1));

fn pointAt(g: vec3i) -> vec3f { return grid.origin + vec3f(g) * grid.spacing; }
fn inGrid(g: vec3i, limit: i32) -> bool { return all(g >= vec3i(0)) && all(g < vec3i(limit)); }
fn cellIndex(c: vec3i) -> u32 { let n = i32(grid.points); return u32(c.x + n * (c.y + n * c.z)); }
fn cellAt(i: u32) -> vec3i { let n = grid.points; return vec3i(vec3u(i % n, (i / n) % n, i / (n * n))); }
fn bricksPerAxis() -> u32 { return (grid.points + u32(BRICK) - 2u) / u32(BRICK); }
fn brickAt(i: u32) -> vec3i { let b = bricksPerAxis(); return vec3i(vec3u(i % b, (i / b) % b, i / (b * b))); }
fn groupsFor(count: u32) -> u32 { return (count + WORKGROUP - 1u) / WORKGROUP; }
${i1}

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

// A brick of 4x4x4 cells holds surface only if its centre is within its half-diagonal of it, times the field's
// Lipschitz bound: exact for a distance field.
@compute @workgroup_size(64)
fn findLiveBricks(@builtin(global_invocation_id) id: vec3u) {
  let b = bricksPerAxis();
  if (id.x >= b * b * b) { return; }
  let halfDiagonal = 0.5 * sqrt(3.0) * f32(BRICK) * grid.spacing;
  let centre = pointAt(brickAt(id.x) * BRICK) + vec3f(0.5 * f32(BRICK) * grid.spacing);
  if (abs(sdf(centre)) <= halfDiagonal * grid.lipschitz) {
    let slot = atomicAdd(&counts.liveBricks, 1u);
    liveBricks[slot] = id.x;
    atomicMax(&scanArgs.x, min(slot + 1u, DISPATCH_ROW));
    atomicMax(&scanArgs.y, slot / DISPATCH_ROW + 1u);
  }
}

var<workgroup> brickSamples: array<f32, 125>;
var<workgroup> liveBrickCount: u32;
fn brickSample(local: vec3i) -> f32 { return brickSamples[local.x + 5 * (local.y + 5 * local.z)]; }

// The first crossing to claim a cell in this run lists it; the generation mark spares clearing marks between runs.
fn claimCell(c: vec3i) {
  if (!inGrid(c, i32(grid.points) - 1)) { return; }
  let i = cellIndex(c);
  if (atomicMax(&cellGeneration[i], grid.generation) == grid.generation) { return; }
  let slot = atomicAdd(&counts.activeCells, 1u);
  activeCells[slot] = i;
  vertexOfCell[i] = slot;
  atomicMax(&listArgs.cells.x, min(groupsFor(slot + 1u), DISPATCH_ROW));
  atomicMax(&listArgs.cells.y, slot / (WORKGROUP * DISPATCH_ROW) + 1u);
}

@compute @workgroup_size(4, 4, 4)
fn scanBricks(
  @builtin(workgroup_id) brick: vec3u,
  @builtin(local_invocation_id) local: vec3u,
  @builtin(local_invocation_index) lane: u32,
) {
  if (lane == 0u) { liveBrickCount = atomicLoad(&counts.liveBricks); }
  let live = dispatchedGroup(brick);
  if (live >= workgroupUniformLoad(&liveBrickCount)) { return; }
  let origin = brickAt(liveBricks[live]) * BRICK;
  let n = i32(grid.points);
  for (var t = lane; t < 125u; t += 64u) {
    let g = origin + vec3i(vec3u(t % 5u, (t / 5u) % 5u, t / 25u));
    brickSamples[t] = select(1e30, sdf(pointAt(g)), inGrid(g, n));
  }
  workgroupBarrier();

  let here = vec3i(local);
  let g = origin + here;
  let d = brickSample(here);
  for (var axis = 0; axis < 3; axis++) {
    let next = brickSample(here + AXES[axis]);
    if (!inGrid(g + AXES[axis], n) || (d < 0.0) == (next < 0.0)) { continue; }
    let slot = atomicAdd(&counts.crossings, 1u);
    crossings[slot] = packCrossing(g, axis, d < 0.0);
    crossingSamples[slot] = vec2f(d, next);
    atomicMax(&listArgs.crossings.x, min(groupsFor(slot + 1u), DISPATCH_ROW));
    atomicMax(&listArgs.crossings.y, slot / (WORKGROUP * DISPATCH_ROW) + 1u);
    for (var k = 0; k < 4; k++) { claimCell(cellsAround(g, axis)[k]); }
  }
}

// The least-squares solution of the symmetric system a x = b, by Jacobi rotations; directions the planes barely
// constrain (singular values under a tenth of the largest, so eigenvalues under a hundredth) are left at zero, so the
// solution stays near the mean. Two directions kept are an edge, three a corner.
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

// The summed squared distances of x from the planes, with x taken from the planes' mean as a, b and c are.
fn quadricError(a: mat3x3f, b: vec3f, c: f32, x: vec3f) -> f32 { return dot(x, a * x) - 2.0 * dot(b, x) + c; }

// The quadric's minimum over the box from low to high: its free minimum if that lies inside, else the least error
// over the box's faces, edges and corners (Schaefer and Warren, "Dual Contouring: The Secret Sauce").
// Errors within a thousandth of the box's side squared count as equal, and the one nearer the mean is taken, as the
// free solution is the nearest of its equals.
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

// The zero of the field between a and b, whose samples differ in sign: bisected, then interpolated in the last step.
// It stays on the grid edge, where a step along the normal near a sharp edge would land on the field's rounded side.
fn zeroBetween(a: vec3f, b: vec3f, samples: vec2f) -> vec3f {
  var low = vec2f(0.0, samples.x);
  var high = vec2f(1.0, samples.y);
  for (var step = 0; step < ZERO_STEPS; step++) {
    let middle = 0.5 * (low.x + high.x);
    let d = sdf(mix(a, b, middle));
    if ((d < 0.0) == (low.y < 0.0)) { low = vec2f(middle, d); } else { high = vec2f(middle, d); }
  }
  return mix(a, b, low.x + (high.x - low.x) * low.y / (low.y - high.y));
}

// Each crossing's point is the field's zero on its edge, its normal the field's there, listed with its 4 cells.
@compute @workgroup_size(64)
fn placeCrossings(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.crossings)) { return; }
  let crossing = crossings[index];
  let g = crossingStart(crossing);
  let axis = crossingAxis(crossing);
  let p = zeroBetween(pointAt(g), pointAt(g + AXES[axis]), crossingSamples[index]);
  let normal = sdfNormal(p, 0.05 * grid.spacing);
  crossingPoints[index] = vec4f(p, 0.0);
  crossingNormals[index] = vec4f(normal, 0.0);
  let around = cellsAround(g, axis);
  for (var k = 0; k < 4; k++) {
    if (!inGrid(around[k], i32(grid.points) - 1)) { continue; }
    let cell = vertexOfCell[cellIndex(around[k])];
    let edge = cellEdge(axis, g - around[k]);
    cellEdgeCrossings[12u * cell + edge] = index;
    atomicOr(&cellEdgeMasks[cell], 1u << edge);
  }
}

// A cell's vertex minimises the squared distance to the tangent planes at its edges' crossings, within the cell.
@compute @workgroup_size(64)
fn placeVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.activeCells)) { return; }
  let cell = cellAt(activeCells[index]);
  // masks are left clear for the next run
  let edges = atomicExchange(&cellEdgeMasks[index], 0u);
  var points: array<vec3f, 12>;
  var planeNormals: array<vec3f, 12>;
  var count = 0;
  var mean = vec3f(0.0);
  var normalSum = vec3f(0.0);
  for (var edge = 0u; edge < 12u; edge++) {
    if ((edges & (1u << edge)) == 0u) { continue; }
    let crossing = cellEdgeCrossings[12u * index + edge];
    let p = crossingPoints[crossing].xyz;
    let normal = crossingNormals[crossing].xyz;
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
  let solved = solveSymmetric(ata, atb);
  let free = solved.x;
  var vertex = mean + minimumInBox(ata, atb, btb, low, high, free);
  // A ridge or corner thinner than a cell can stand out of it unsampled: the planes' free minimum is taken there,
  // within the neighbouring cells, when the field finds it nearer the surface than the cell's own minimum by more
  // than a thousandth of a cell.
  let reach = vec3f(grid.spacing);
  let outside = any(free < low) || any(free > high);
  let nearer = abs(sdf(mean + free)) < abs(sdf(vertex)) - 1e-3 * grid.spacing;
  if (outside && all(free >= low - reach) && all(free <= high + reach) && nearer) {
    vertex = mean + free;
  }
  positions[index] = vec4f(vertex, 1.0);
  // w marks a sharp edge or corner, where one normal cannot shade both sides
  normals[index] = vec4f(normalize(normalSum), select(0.0, 1.0, solved.kept >= 2u));
}

// Each crossing joins the vertices of its 4 cells in a quad facing out, split along the diagonal whose midpoint
// lies nearer the surface.
@compute @workgroup_size(64)
fn joinQuads(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.crossings)) { return; }
  let crossing = crossings[index];
  let g = crossingStart(crossing);
  let axis = crossingAxis(crossing);
  var cells = cellsAround(g, axis);
  if (!crossingLowInside(crossing)) { cells = array<vec3i, 4>(cells[0], cells[3], cells[2], cells[1]); }

  var corner: array<u32, 4>;
  for (var k = 0; k < 4; k++) {
    if (!inGrid(cells[k], i32(grid.points) - 1)) {
      for (var j = 0u; j < 6u; j++) { indices[6u * index + j] = 0u; }
      return;
    }
    corner[k] = vertexOfCell[cellIndex(cells[k])];
  }
  let gap02 = abs(sdf(0.5 * (positions[corner[0]].xyz + positions[corner[2]].xyz)));
  let gap13 = abs(sdf(0.5 * (positions[corner[1]].xyz + positions[corner[3]].xyz)));
  var triangles = array<u32, 6>(corner[0], corner[1], corner[2], corner[0], corner[2], corner[3]);
  if (gap13 < gap02) {
    triangles = array<u32, 6>(corner[0], corner[1], corner[3], corner[1], corner[2], corner[3]);
  }
  for (var j = 0u; j < 6u; j++) { indices[6u * index + j] = triangles[j]; }
}
`,VT=["grid","counts","scanArgs","listArgs","liveBricks","cellGeneration","vertexOfCell","activeCells","crossings","positions","normals","indices","crossingSamples","crossingPoints","crossingNormals","cellEdgeMasks","cellEdgeCrossings"],a0={findLiveBricks:["grid","counts","scanArgs","liveBricks"],scanBricks:["grid","counts","listArgs","liveBricks","cellGeneration","vertexOfCell","activeCells","crossings","crossingSamples"],placeCrossings:["grid","counts","vertexOfCell","crossings","crossingSamples","crossingPoints","crossingNormals","cellEdgeMasks","cellEdgeCrossings"],placeVertices:["grid","counts","activeCells","positions","normals","cellEdgeMasks","cellEdgeCrossings","crossingPoints","crossingNormals"],joinQuads:["grid","counts","vertexOfCell","crossings","positions","indices"]},Fp=Object.keys(a0),Tf={scanBricks:["scanArgs",0],placeCrossings:["listArgs",0],placeVertices:["listArgs",12],joinQuads:["listArgs",0]},Np=512,pc=140,Gp=392;async function UT(e,{field:t,lipschitz:n=1}){const o=e.createShaderModule({code:`${t}
${GT}`}),a=Object.fromEntries(await Promise.all(Object.keys(a0).map(async h=>[h,await e.createComputePipelineAsync({layout:"auto",compute:{module:o,entryPoint:h}})]))),s={},r=(h,f,p=pc)=>s[h]?.size>=f?s[h]:(s[h]?.destroy(),s[h]=e.createBuffer({size:Math.max(16,f),usage:p}));let i=0;function l(h,{origin:f,spacing:p,points:m,fieldEntries:v=[],timestamps:g}){if(m>Np)throw new Error(`a grid of at most ${Np} points a side`);const x=m**3,w=Math.floor((m+2)/4)**3,z=Math.min(e.limits.maxBufferSize,e.limits.maxStorageBufferBindingSize);if(4*x>z)throw new Error(`a grid of ${m} points a side needs buffers of ${4*x} bytes, over this device's ${z}`);const y=Math.min(x,8*3*m*m,Math.floor(z/48)),T=s.cellGeneration;r("cellGeneration",4*x),i=s.cellGeneration===T?i+1:1;const A=new ArrayBuffer(32);return new Float32Array(A,0,4).set([...f,p]),new Uint32Array(A,16,2).set([m,i]),new Float32Array(A,24,1).set([n]),e.queue.writeBuffer(r("grid",32,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),0,A),e.queue.writeBuffer(r("counts",16),0,new Uint32Array(4)),e.queue.writeBuffer(r("scanArgs",12,Gp),0,new Uint32Array([0,0,1])),e.queue.writeBuffer(r("listArgs",24,Gp),0,new Uint32Array([0,0,1,0,0,1])),r("liveBricks",4*w),r("vertexOfCell",4*x),r("activeCells",4*y),r("crossings",4*y),r("positions",16*y,pc|GPUBufferUsage.VERTEX),r("normals",16*y,pc|GPUBufferUsage.VERTEX),r("indices",24*y,pc|GPUBufferUsage.INDEX),r("crossingSamples",8*y),r("crossingPoints",16*y),r("crossingNormals",16*y),r("cellEdgeMasks",4*y),r("cellEdgeCrossings",48*y),Object.entries(a0).forEach(([P,_],C)=>{const M=g&&{querySet:g,beginningOfPassWriteIndex:2*C,endOfPassWriteIndex:2*C+1},b=h.beginComputePass({timestampWrites:M}),O=a[P];b.setPipeline(O),b.setBindGroup(0,e.createBindGroup({layout:O.getBindGroupLayout(0),entries:_.map(k=>({binding:VT.indexOf(k),resource:{buffer:s[k]}}))})),v.length&&b.setBindGroup(1,e.createBindGroup({layout:O.getBindGroupLayout(1),entries:v})),Tf[P]?b.dispatchWorkgroupsIndirect(s[Tf[P][0]],Tf[P][1]):b.dispatchWorkgroups(Math.ceil(w/64)),b.end()}),{listed:y}}async function c(h){const f=e.createCommandEncoder(),{listed:p}=l(f,h);e.queue.submit([f.finish()]);const{vertices:m,triangles:v}=await d(p),g=v/2,[x,w,z,y]=await Promise.all([u("positions",16*m,Float32Array),u("normals",16*m,Float32Array),u("indices",24*g,Uint32Array),u("activeCells",4*m,Uint32Array)]);return{positions:x,normals:w,indices:z,cells:y,vertices:m,triangles:2*g}}async function d(h){const[,f,p]=await u("counts",12,Uint32Array);if(f>h||p>h)throw new Error("the surface is too detailed for this grid's lists");return{vertices:p,triangles:2*f}}async function u(h,f,p){const m=Math.max(16,Math.ceil(f/4)*4),v=e.createBuffer({size:m,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),g=e.createCommandEncoder();g.copyBufferToBuffer(s[h],0,v,0,m),e.queue.submit([g.finish()]),await v.mapAsync(GPUMapMode.READ);const x=new p(v.getMappedRange().slice(0,f));return v.destroy(),x}return{encode:l,counted:d,mesh:c,buffers:s,dispose(){for(const h of Object.values(s))h.destroy()}}}const LT=2e3,jT=[0,0,0,5],l1="@group(1) @binding(0) var sdfProgram: texture_2d<f32>;",WT=e=>e.length<=LT?B0(oi,zl,e):D0(oi,zl,e.ops),HT=e=>`${l1}
${e}
fn sdfAt(p: vec3f, fine: f32) -> f32 { return sdfDistance(p); }
${Xf}
fn sdf(p: vec3f) -> f32 { return sdfDistance(p); }
fn sdfNormal(p: vec3f, h: f32) -> vec3f {
  let a = vec3f(1.0, -1.0, -1.0); let b = vec3f(-1.0, -1.0, 1.0); let c = vec3f(-1.0, 1.0, -1.0); let d = vec3f(1.0, 1.0, 1.0);
  return normalize(a * sdfDistance(p + a * h) + b * sdfDistance(p + b * h) + c * sdfDistance(p + c * h) + d * sdfDistance(p + d * h));
}
`,XT=e=>`${l1}
${e}
@group(0) @binding(0) var<storage, read> positions: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> colours: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> ids: array<f32>;
// [live bricks, crossings, active cells], as dual contouring counted them
@group(0) @binding(3) var<storage, read> counts: array<u32, 3>;

${i1}
@compute @workgroup_size(64)
fn paintVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let vertex = dispatchedGroup(group) * 64u + lane;
  if (vertex >= counts[2]) { return; }
  let surface = sdfSurface(positions[vertex].xyz);
  colours[vertex] = surface.colour;
  ids[vertex] = surface.id;
}
`;function KT(e,{lipschitz:t=1}={}){let n=null,o=null;const a={};async function s(f){const p=WT(f);if(n?.code===p)return n;n?.contouring.dispose();const[m,v]=await Promise.all([UT(e,{field:HT(p),lipschitz:t}),e.createComputePipelineAsync({layout:"auto",compute:{module:e.createShaderModule({code:XT(p)}),entryPoint:"paintVertices"}})]);return n={code:p,contouring:m,paint:v}}function r(f){const{width:p,height:m,data:v}=Ym(f);return(!o||o.height<m)&&(o?.destroy(),o=e.createTexture({size:[p,m],format:"rgba32float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})),e.queue.writeTexture({texture:o},v,{bytesPerRow:16*p},[p,m]),o}function i(f,p){return a[f]?.size>=p?a[f]:(a[f]?.destroy(),a[f]=e.createBuffer({size:p,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_SRC}))}const l=[...Fp,"paintVertices"],c=e.features.has("timestamp-query")&&{queries:e.createQuerySet({type:"timestamp",count:2*l.length}),resolved:e.createBuffer({size:16*l.length,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC})};async function d(){const f=await Ds(e,c.resolved,BigUint64Array,4*l.length);return Object.fromEntries(l.map((p,m)=>[p,Number(f[2*m+1]-f[2*m])/1e6]))}async function u(f,{points:p=128,region:m=f.bound??jT,timed:v=!1}={}){const g=v&&c?c.queries:void 0,{contouring:x,paint:w}=await s(f),z=[{binding:0,resource:r(f).createView()}],[y,T,A,P]=m,_=2*P/(p-5),C=[y-P-2*_,T-P-2*_,A-P-2*_],M=e.createCommandEncoder(),{listed:b}=x.encode(M,{origin:C,spacing:_,points:p,fieldEntries:z,timestamps:g}),{buffers:O}=x,k=i("colours",16*b),$=i("ids",4*b),I=Fp.length,X=M.beginComputePass(g?{timestampWrites:{querySet:g,beginningOfPassWriteIndex:2*I,endOfPassWriteIndex:2*I+1}}:{});X.setPipeline(w),X.setBindGroup(0,e.createBindGroup({layout:w.getBindGroupLayout(0),entries:[O.positions,k,$,O.counts].map((j,W)=>({binding:W,resource:{buffer:j}}))})),X.setBindGroup(1,e.createBindGroup({layout:w.getBindGroupLayout(1),entries:z})),X.dispatchWorkgroupsIndirect(O.listArgs,12),X.end(),g&&M.resolveQuerySet(g,0,2*l.length,c.resolved,0),e.queue.submit([M.finish()]);const[{vertices:N,triangles:q},V]=await Promise.all([x.counted(b),g?d():null]);return{passes:V,vertices:N,triangles:q,origin:C,spacing:_,buffers:{positions:O.positions,normals:O.normals,colours:k,ids:$,indices:O.indices}}}async function h(f,p){const m=await u(f,p),{vertices:v,triangles:g,buffers:x}=m,[w,z,y,T,A,P]=await Promise.all([Ds(e,x.positions,Float32Array,4*v),Ds(e,x.normals,Float32Array,4*v),Ds(e,x.colours,Float32Array,4*v),Ds(e,x.ids,Float32Array,v),Ds(e,x.indices,Uint32Array,3*g),Ds(e,n.contouring.buffers.activeCells,Uint32Array,v)]);return{...m,positions:w,normals:z,colours:y,ids:T,indices:A,cells:P}}return{update:u,mesh:h,dispose(){n?.contouring.dispose(),o?.destroy();for(const f of Object.values(a))f.destroy()}}}async function Ds(e,t,n,o){const a=Math.max(16,4*o),s=e.createBuffer({size:a,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=e.createCommandEncoder();r.copyBufferToBuffer(t,0,s,0,a),e.queue.submit([r.finish()]),await s.mapAsync(GPUMapMode.READ);const i=new n(s.getMappedRange().slice(0,4*o));return s.destroy(),i}const Vp={size:3,stride:4},YT={positions:[yc.PositionKind,Vp],normals:[yc.NormalKind,Vp],colours:[yc.ColorKind,{size:4,stride:4}]};function QT(e,t){const n=new Uint32Array(6*t);for(let o=0;o<t;o++){const[a,s,r]=e.subarray(3*o,3*o+3);n.set([a,s,s,r,r,a],6*o)}return n}function ZT(e){const t=e.createShaderModule({code:`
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
}`}),n=e.createComputePipeline({layout:"auto",compute:{module:t,entryPoint:"main"}}),o=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let a=null,s=null;return{of(r,i){const l=Math.max(16,24*i);(!a||a.size<l)&&(a?.destroy(),a=e.createBuffer({size:Math.ceil(l*1.25/4)*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX}),s=new vm(a,a.size)),e.queue.writeBuffer(o,0,new Uint32Array([i]));const c=e.createCommandEncoder(),d=c.beginComputePass();d.setPipeline(n),d.setBindGroup(0,e.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}},{binding:1,resource:{buffer:a}},{binding:2,resource:{buffer:o}}]}));const u=Math.ceil(i/64);return d.dispatchWorkgroups(Math.min(u,65535),Math.ceil(u/65535)),d.end(),e.queue.submit([c.finish()]),s},dispose(){a?.destroy(),o.destroy()}}}function JT(){const e=new Worker(new URL("/sdf-editor/assets/program-mesh.worker-Cbe9a1QF.js",import.meta.url),{type:"module"});return{update:(t,n)=>new Promise(o=>{e.onmessage=({data:a})=>o(a),e.postMessage({program:t,options:n})}),dispose:()=>e.terminate()}}function eM({scene:e,points:t=()=>128,timed:n=()=>!1,shading:o=()=>({wireframe:!1,xray:!0})}){const a=e.getEngine(),s=a._device,r=s?KT(s):JT(),i=new Rc("sdf-surface",e),l=new $o("sdf-surface",e);l.backFaceCulling=!1,l.metadata={ownWireframe:!0},i.material=l;const c=new Rc("sdf-surface-wires",e);c.material=new $o("sdf-surface-wires",e),c.material.fillMode=Xg.LineListDrawMode,c.material.metadata={ownWireframe:!0},c.material.disableLighting=!0,c.material.emissiveColor=new ft(.85,.85,.9),c.material.zOffset=-1,c.isPickable=!1;const d=1;e.setRenderingAutoClearDepthStencil(d,!1),c.renderingGroupId=d;const u=s?ZT(s):null;let h=0;const f=e.onBeforeRenderObservable.add(()=>{const{wireframe:T,xray:A}=o(),P=p&&h>0;c.setEnabled(P&&T),i.setEnabled(p&&!(T&&A)),l.disableColorWrite=T});let p=!0;const m=new Map;let v=null,g=!1,x=null;function w(T){return s?(m.has(T)||m.set(T,new vm(T,T.size)),m.get(T)):T}function z({vertices:T,triangles:A,origin:P,spacing:_,buffers:C=null,...M}){const b=C??M;for(const $ of m.keys())Object.values(b).includes($)||m.delete($);for(const[$,[I,{size:X,stride:N}]]of Object.entries(YT)){const q=w(b[$]);if(i.getVertexBuffer(I)?.getBuffer?.()===q)continue;const V=new yc(a,q,I,{updatable:!1,size:X,stride:N,takeBufferOwnership:!1});for(const j of[i,c])j.setVerticesBuffer(V,!1)}h=6*A,s?(i.setIndexBuffer(w(b.indices),T,3*A,!0),c.setIndexBuffer(u.of(b.indices,A),T,h,!0)):(i.setIndices(b.indices,T),c.setIndices(QT(b.indices,A),T));const O=new ce(...P),k=_*t();for(const $ of[i,c])$.setBoundingInfo(new Kg(O,O.add(new ce(k,k,k))))}async function y(){for(g=!0;v;){const T=performance.now(),A=ui(v);v=null;const P=await r.update(A,{points:t(),timed:n()});z(P),x={vertices:P.vertices,triangles:P.triangles,points:t(),ms:performance.now()-T,passes:P.passes??null,on:s?"GPU":"CPU worker"}}g=!1}return{mesh:i,stats:()=>x,setEnabled(T){p=T},setTree(T){v=T,g||y()},dispose(){e.onBeforeRenderObservable.remove(f),u?.dispose(),c.dispose(),i.dispose(),r.dispose()}}}const mc=e=>e>0?e/1e6:void 0;function tM(e){if(e.isWebGPU){const n=e._adapterInfo??{};return{api:"WebGPU",vendor:n.vendor,device:n.description||n.device||n.architecture,"max buffer":e._adapterSupportedLimits?.maxStorageBufferBindingSize,"GPU timing":e._device.features.has("timestamp-query")?"timestamp queries":"unavailable"}}const t=e.getGlInfo();return{api:`WebGL ${e.webGLVersion}`,vendor:t.vendor,device:t.renderer,"GPU timing":e.getCaps().timerQuery?"timer queries":"unavailable"}}function nM({scene:e,raymarcher:t,surface:n,settings:o}){const a=e.getEngine();a.enableGPUTimingMeasurements=!0;const s=new d2(a);s.captureGPUFrameTime=!0;const r=new u2(e);r.captureFrameTime=!0,r.captureRenderTime=!0;let i={at:performance.now(),count:t.stats().marches,rate:0};function l(d){const u=performance.now();return u-i.at>1e3&&(i={at:u,count:d,rate:(d-i.count)*1e3/(u-i.at)}),i.rate}function c(){const d=o(),u={};if(d.marching){const f=t.stats();u.march={shader:f.shader,"program texels":f.texels,size:`${f.size.width} × ${f.size.height}`,"edge pass":f.edged?"on":"off","temporal upscaling":f.resolved?"on":"off","marches a second":l(f.marches).toFixed(1),"GPU ms":mc(f.gpu.march)},u["scene depth"]={"GPU ms":mc(f.gpu.depth)}}const h=d.meshing&&n()?.stats();return h&&(u.mesh={on:h.on,grid:`${h.points}³`,vertices:h.vertices,triangles:h.triangles,"edit to shown ms":h.ms,...Object.fromEntries(Object.entries(h.passes??{}).map(([f,p])=>[`${f} GPU ms`,p]))}),u["main pass"]={"GPU ms":mc(a.gpuTimeInFrameForMainPass?.counter.lastSecAverage)},u}return{sections:()=>({device:tM(a),engine:{Babylon:Yg.Version,canvas:`${a.getRenderingCanvas().width} × ${a.getRenderingCanvas().height}`,"hardware scaling":a.getHardwareScalingLevel()},frame:{fps:a.getFps(),"CPU frame ms":r.frameTimeCounter.lastSecAverage,"CPU render ms":r.renderTimeCounter.lastSecAverage,"GPU frame ms":mc(s.gpuFrameTimeCounter.lastSecAverage)},steps:c()}),dispose(){s.dispose(),r.dispose(),a.enableGPUTimingMeasurements=!1}}}const oM={class:"stats"},aM={class:"section"},sM={key:0,class:"step"},rM={class:"name"},iM={class:"value"},lM={__name:"StatsOverlay",props:{stats:{type:Object,required:!0}},setup(e){const t=e,n=se(t.stats.sections()),o=setInterval(()=>n.value=t.stats.sections(),250);At(()=>clearInterval(o));const a=(r,i)=>r==="steps"?i:{"":i},s=r=>r==null?"n/a":typeof r=="number"?Number.isInteger(r)?r.toLocaleString():r.toFixed(2):r;return(r,i)=>(F(),te("div",oM,[(F(!0),te(Ve,null,ot(n.value,(l,c)=>(F(),te(Ve,{key:c},[B("div",aM,ye(c),1),(F(!0),te(Ve,null,ot(a(c,l),(d,u)=>(F(),te(Ve,{key:u},[u?(F(),te("div",sM,ye(u),1)):Ie("",!0),(F(!0),te(Ve,null,ot(d,(h,f)=>(F(),te("div",{key:f,class:"row"},[B("span",rM,ye(f),1),B("span",iM,ye(s(h)),1)]))),128))],64))),128))],64))),128))]))}},cM=zt(lM,[["__scopeId","data-v-e81726cc"]]),dM=["data-pie-item"],sl=110,uM=20,fM=250,hM={__name:"ShadingPie",props:{request:{type:Number,default:0}},setup(e){const t=e,n=Rt("global_settings"),o=D(()=>n.value.display),a={W:Math.PI,E:0,S:Math.PI/2,N:-Math.PI/2,NW:-3*Math.PI/4,NE:-Math.PI/4,SW:3*Math.PI/4,SE:Math.PI/4},s=()=>o.value.wireframe.xray!==!1,r=_=>o.value.wireframe[_]!==!1,i=[{label:"Wireframe",at:"W",icon:z0,on:()=>o.value.shading==="wireframe",run:()=>o.value.shading="wireframe"},{label:"Solid",at:"E",icon:T0,on:()=>(o.value.shading??"solid")==="solid",run:()=>o.value.shading="solid"},{label:"Rendered",at:"N",icon:C0,on:()=>o.value.shading==="rendered",run:()=>o.value.shading="rendered"},{label:"Toggle X-Ray",at:"NW",icon:ob,on:s,run:()=>o.value.wireframe.xray=!s()},{label:"SDF Wires",at:"SW",icon:Im,on:()=>r("sdf"),run:()=>o.value.wireframe.sdf=!r("sdf")},{label:"Mesh Wires",at:"SE",icon:ky,on:()=>r("meshes"),run:()=>o.value.wireframe.meshes=!r("meshes")}],l=se(!1),c=se({x:0,y:0}),d={x:0,y:0},u=se(0),h=se(null);let f=0,p=!1;const m=_=>({transform:`translate(-50%, -50%) translate(${Math.cos(a[_])*sl}px, ${Math.sin(a[_])*sl}px)`}),v=(_,C)=>Math.abs(Math.atan2(Math.sin(_-C),Math.cos(_-C)));function g(){const _=d.x-c.value.x,C=d.y-c.value.y;if(u.value=Math.atan2(C,_),Math.hypot(_,C)<uM)return h.value=null;let M=null;i.forEach((b,O)=>{(M===null||v(u.value,a[b.at])<v(u.value,a[i[M].at]))&&(M=O)}),h.value=M}function x(){l.value=!1,h.value=null}function w(_){_!==null&&i[_].run(),x()}function z(_){d.x=_.clientX,d.y=_.clientY,l.value&&g()}function y(_){!l.value||_.key.toLowerCase()!=="z"||!p||(p=!1,performance.now()-f>=fM&&h.value!==null&&w(h.value))}function T(_){l.value&&((_.key==="Escape"||_.key.toLowerCase()==="z"&&!_.repeat)&&x(),_.stopPropagation(),_.preventDefault())}function A(_){if(!l.value)return;_.stopPropagation(),_.preventDefault();const C=_.target.closest?.("[data-pie-item]");w(_.button!==0?null:C?i.findIndex(M=>M.label===C.dataset.pieItem):h.value)}Te(()=>t.request,()=>{if(l.value)return x();const _=document.querySelector("#canvas")?.getBoundingClientRect(),M=_&&d.x>=_.left&&d.x<=_.right&&d.y>=_.top&&d.y<=_.bottom?d:{x:_.left+_.width/2,y:_.top+_.height/2},b=sl+70;c.value={x:Math.min(Math.max(M.x,_.left+b),_.right-b),y:Math.min(Math.max(M.y,_.top+sl/2+30),_.bottom-sl/2-30)},f=performance.now(),p=!0,l.value=!0,g()});const P=[["pointermove",z],["keyup",y],["keydown",T],["pointerdown",A],["contextmenu",_=>l.value&&_.preventDefault()]];for(const[_,C]of P)window.addEventListener(_,C,!0);return At(()=>{for(const[_,C]of P)window.removeEventListener(_,C,!0)}),(_,C)=>l.value?(F(),te("div",{key:0,class:"pie",style:sn({left:`${c.value.x}px`,top:`${c.value.y}px`}),"data-shading-pie":""},[B("div",{class:xt(["hub",{aimed:h.value!==null}]),style:sn({transform:`rotate(${u.value}rad)`})},C[0]||(C[0]=[B("div",{class:"pointer"},null,-1)]),6),(F(),te(Ve,null,ot(i,(M,b)=>B("button",{key:M.label,class:xt(["item",{on:M.on(),hot:h.value===b}]),style:sn(m(M.at)),"data-pie-item":M.label},[(F(),xe(Bo(M.icon),{size:16})),B("span",null,ye(M.label),1)],14,dM)),64))],4)):Ie("",!0)}},pM=zt(hM,[["__scopeId","data-v-a4e900a9"]]);function s0(e,t){const n=new Set(Ir(e,t).map(a=>a.id)),o=[];return t.traverse(a=>n.has(a.id)&&o.push(a)),o}const mM=(e,t)=>({material:{},modifiers:[],...e._makeConfigFromLib(t),children:[]});function vM(e,t,n){const o=new Set(t.map(r=>r.id)),a=t[0].parent.id,s=r=>{if(!r.children?.length)return r;const i=r.children.filter(c=>!o.has(c.id)).map(s);return r.id===a&&i.splice(r.children.slice(0,r.children.findIndex(c=>c.id===t[0].id)).filter(c=>!o.has(c.id)).length,0,{...mM(e,n),children:t}),i.length===r.children.length&&i.every((c,d)=>c===r.children[d])?r:Object.create(r,{children:{value:i}})};return s(e.root)}function gM(e,t,n){const o=t[0].parent,a=o.children.findIndex(r=>r.id===t[0].id),s=e.addNode(o,n);e.moveNode(s.id,o.id,a);for(const r of t)e.moveNode(r.id,s.id,s.children.length);return s}function yM(e,t,n){const o=new Set(t.map(s=>s.id)),a=s=>{const r=(s.children??[]).map(a),i=o.has(s.id)?{modifiers:{value:[...s.modifiers,e._makeConfigFromLib(n)]}}:{};return r.every((c,d)=>c===s.children[d])&&!o.has(s.id)?s:Object.create(s,{children:{value:r},...i})};return a(e.root)}const bM={class:"head"},xM={class:"title"},_M={class:"groups"},wM={key:0,class:"section"},SM={class:"tiles"},kM=["title","data-add-op","onClick","onPointerenter"],zM={key:0,class:"none"},TM=560,MM=480,CM={__name:"AddMenu",props:{request:{type:Number,default:0},grouping:{type:Number,default:0},modifying:{type:Number,default:0}},setup(e){const t=e,n=Rt("sdf_scene"),o=Rt("state"),a=(N,q)=>q.title&&!q.title.includes(":")?q.title:N.replace(/^(sd|op|ud)/,"").replace(/([a-z])([A-Z0-9])/g,"$1 $2"),s=(N,q)=>Object.entries(eo.$categories[N]).filter(([V])=>Je[V]?.kind===q).map(([V,j])=>({value:V,title:a(V,j)})).map((V,j,W)=>W.filter(Q=>Q.title===V.title).length>1?{...V,title:a(V.value,{})}:V),r=s("DISTANCE_FUNCTIONS","shape"),i=Object.entries(ad).map(([N,q])=>({value:N,title:q.title,babylon:!0})),l=k0(),c=s("BOOLEAN_OPS","combine"),d=/^op(Translate|9?0?Rotate|Scale$|Transform|Affine)/,u=["POSITIONING_OPS","DISPLACEMENT_OPS","PRIMITIVE_OPS"].flatMap(N=>[...s(N,"warp"),...s(N,"modify")]).filter(N=>!d.test(N.value)),h=se(!1),f=se(null),p=se("add"),m=se(""),v=se(null),g=se({x:0,y:0}),x={x:0,y:0},w=()=>n.value?.findNodeById(o.value.selected_shape_id)??null,z=()=>{const N=w()??n.value?.root;return Je[N?.op]?.kind==="combine"?N:N?.parent??n.value?.root},y=D(()=>{const N=m.value?.toLowerCase()??"";return{add:[...r,...i],group:c,modify:u}[p.value].filter(q=>!N||q.title.toLowerCase().includes(N)||q.value.toLowerCase().includes(N))}),T=N=>N.length===1?N[0].name||"the node":`${N.length} nodes`,A=D(()=>({add:()=>`Add to ${z()?.name||"the scene"}`,group:()=>`Group ${T(f.value)} in`,modify:()=>`Add a modifier to ${T(f.value)}`})[p.value]()),P=D(()=>[{title:p.value==="add"?"SDF":"",ops:y.value.filter(N=>!N.babylon)},{title:"Babylon",ops:y.value.filter(N=>N.babylon)}].filter(N=>N.ops.length)),_=D(()=>m.value?y.value[0]:null),C=D(()=>({left:`${Math.max(8,Math.min(g.value.x-40,innerWidth-TM-8))}px`,top:`${Math.max(8,Math.min(g.value.y-40,innerHeight-MM-8))}px`}));function M(N){const q=f.value,V=p.value;if(O(),V==="modify")return q.forEach(Q=>Q.addModifier(N.value));const j=z(),W=Q=>{const ne=V==="group"?gM(n.value,q,N.value):n.value.addNode(j.id,N.value);ne&&Q&&Object.assign(ne.args,Q),ne&&ii(o.value,ne.id)};if(N.value==="bjsGltf")return l.dialog({title:"glTF model",message:"The .glb or .gltf file's URL",prompt:{model:"",type:"url"},cancel:!0,dark:!0}).onOk(Q=>Q&&W({url:Q}));W()}function b(N){const q={group:vM,modify:yM}[p.value];o.value.preview_tree=N&&q?Co(q(n.value,f.value,N.value)):null}function O(){b(null),h.value=!1,f.value=null,p.value="add",m.value=""}function k(N){N.key==="Escape"?O():N.key==="Enter"&&_.value&&M(_.value)}const $=N=>(x.x=N.clientX,x.y=N.clientY),I=N=>h.value&&!N.target.closest?.("[data-add-menu]")&&O();function X(N,q="add"){g.value={...x},f.value=N,p.value=q,h.value=!0,yn(()=>v.value?.focus())}return Te(()=>t.request,()=>X(null)),Te(()=>t.grouping,()=>{const N=s0(o.value,n.value);N.length&&X(N,"group")}),Te(()=>t.modifying,()=>{const N=s0(o.value,n.value);N.length&&X(N,"modify")}),window.addEventListener("pointermove",$,!0),window.addEventListener("pointerdown",I,!0),At(()=>{window.removeEventListener("pointermove",$,!0),window.removeEventListener("pointerdown",I,!0)}),(N,q)=>(F(),xe(ml,{to:"body"},[h.value?(F(),te("div",{key:0,class:"add-menu",style:sn(C.value),"data-add-menu":"",onPointerdown:q[2]||(q[2]=gn(()=>{},["stop"])),onKeydown:gn(k,["stop"])},[B("div",bM,[B("span",xM,ye(A.value),1),S(or,{ref_key:"search",ref:v,modelValue:m.value,"onUpdate:modelValue":q[0]||(q[0]=V=>m.value=V),dense:"",dark:"",borderless:"",placeholder:"Search",class:"search"},{prepend:E(()=>[S(Hn,{name:"mdi-magnify",size:"xs"})]),_:1},8,["modelValue"])]),B("div",_M,[(F(!0),te(Ve,null,ot(P.value,V=>(F(),te(Ve,{key:V.title},[V.title?(F(),te("div",wM,ye(V.title),1)):Ie("",!0),B("div",SM,[(F(!0),te(Ve,null,ot(V.ops,j=>(F(),te("button",{key:j.value,class:xt(["tile",{first:j===_.value}]),title:j.title,"data-add-op":j.value,onClick:W=>M(j),onPointerenter:W=>b(j),onPointerleave:q[1]||(q[1]=W=>b(null))},[B("img",ei({ref_for:!0},H(Kc)(j.value),{alt:"",loading:"lazy",draggable:"false"}),null,16),B("span",null,ye(j.title),1)],42,kM))),128))])],64))),128)),y.value.length?Ie("",!0):(F(),te("div",zM,"No results"))])],36)):Ie("",!0)]))}},RM=zt(CM,[["__scopeId","data-v-eed2bec6"]]),Kt=to(null),Up=(e,t)=>({x0:Math.min(e.x,t.x),y0:Math.min(e.y,t.y),x1:Math.max(e.x,t.x),y1:Math.max(e.y,t.y)}),Mf=(e,t,n)=>n==="subtract"?e.filter(o=>!t.has(o)):[...new Set([...n==="add"?e:[],...t])];function AM(e,t,n){let o=!1;for(let a=0,s=e.length-1;a<e.length;s=a++){const[r,i]=e[a],[l,c]=e[s];i>n!=c>n&&t<(l-r)*(n-i)/(c-i)+r&&(o=!o)}return o}function OM({canvas:e,state:t,picture:n}){let o={x:0,y:0},a=null;const s=p=>({x:p.clientX,y:p.clientY});function r(p,{x0:m,y0:v,x1:g,y1:x},w){const z=new Set;if(!p)return z;const y=e.getBoundingClientRect(),T=p.width/y.width,A=p.height/y.height,P=Math.max(0,Math.floor((m-y.left)*T)),_=Math.min(p.width,Math.ceil((g-y.left)*T)),C=Math.max(0,Math.floor((v-y.top)*A)),M=Math.min(p.height,Math.ceil((x-y.top)*A));for(let b=C;b<M;b++)for(let O=P;O<_;O++){const k=p.ids[b*p.width+O];k&&!z.has(k)&&w(y.left+(O+.5)/T,y.top+(b+.5)/A)&&z.add(k)}return z}const i=p=>{const m=e.getBoundingClientRect(),v=o.x>=m.left&&o.x<m.right&&o.y>=m.top&&o.y<m.bottom;Kt.value=v||p.kind==="box"||p.kind==="lasso"?{...p,area:[m.top,innerWidth-m.right,innerHeight-m.bottom,m.left]}:null},l=p=>{t.selection=p,p.includes(t.selected_shape_id)||(t.selected_shape_id=p.at(-1)??0)};function c(p){const m=w=>z=>{z.preventDefault(),z.stopPropagation(),z.clientX!==void 0&&(o=s(z)),w?.(z)},v={pointermove:m(p.move),pointerdown:m(w=>w.button===2&&!p.right?x(!0):p.down?.(w)),pointerup:m(p.up),wheel:m(p.wheel),contextmenu:m(),click:m(),keydown:w=>{w.key==="Escape"?m(()=>x(!0))(w):w.key==="Enter"&&m(()=>x(!1))(w)}},g={capture:!0,passive:!1};for(const[w,z]of Object.entries(v))window.addEventListener(w,z,g);const x=w=>{for(const[z,y]of Object.entries(v))z==="click"?setTimeout(()=>window.removeEventListener(z,y,g)):window.removeEventListener(z,y,g);Kt.value=null,a=null,p.end?.(w)};return a=x,x}function d(){if(a)return;const p=t.selection.slice();let m=null,v="add",g=null,x=null;const w=()=>i(m?{kind:"box",...Up(m,o),subtract:v==="subtract"}:{kind:"cross",...o}),z=()=>m&&l(Mf(p,r(g,Up(m,o),()=>!0),v));c({async down(y){m||(v=y.button===1||y.shiftKey?"subtract":"add",m=o,w(),g=await(x=n()))},move:()=>(w(),z()),async up(){m&&(g=await x,z(),a(!1))},end:y=>y&&l(p)}),w()}function u(){if(a)return;let p=25,m=null,v=null;n().then(w=>v=w);const g=()=>i({kind:"circle",...o,radius:p,subtract:m==="subtract"}),x=()=>{if(g(),!m||!v)return;const{x:w,y:z}=o;l(Mf(t.selection,r(v,{x0:w-p,y0:z-p,x1:w+p,y1:z+p},(y,T)=>Math.hypot(y-w,T-z)<=p),m))};c({down:w=>(m=w.button===1||w.shiftKey?"subtract":"add",x()),move:x,up:()=>m=null,wheel:w=>(p=Math.max(4,p-Math.sign(w.deltaY)*(2+p/10)),g())}),g()}async function h(p){if(a||p.button!==2||!(p.ctrlKey||p.metaKey)||p.target!==e)return;p.preventDefault(),p.stopPropagation(),o=s(p);const m=t.selection.slice(),v=p.shiftKey?"subtract":"add",g=[[o.x,o.y]],x=n();window.addEventListener("contextmenu",z=>z.preventDefault(),{capture:!0,once:!0});const w=()=>i({kind:"lasso",points:g.slice(),subtract:v==="subtract"});c({move:()=>(g.push([o.x,o.y]),w()),async up(){if(a(!1),g.length<3)return;const z=g.map(A=>A[0]),y=g.map(A=>A[1]),T={x0:Math.min(...z),y0:Math.min(...y),x1:Math.max(...z),y1:Math.max(...y)};l(Mf(m,r(await x,T,(A,P)=>AM(g,A,P)),v))},right:!0}),w()}const f=p=>o=s(p);return window.addEventListener("pointerdown",h,{capture:!0}),window.addEventListener("pointermove",f,{passive:!0}),{box:d,circle:u,stop(){a?.(!0),window.removeEventListener("pointerdown",h,{capture:!0}),window.removeEventListener("pointermove",f)}}}const EM=["x","y","width","height"],qM=["cx","cy","r"],PM=["points"],$M={key:3,fill:"none"},IM=["y1","y2"],DM=["x1","x2"],BM={__name:"SelectGesture",setup(e){return(t,n)=>H(Kt)?(F(),te("svg",{key:0,class:xt(["select-gesture",{subtract:H(Kt).subtract}]),style:sn({clipPath:`inset(${H(Kt).area.map(o=>`${o}px`).join(" ")})`})},[H(Kt).kind==="box"?(F(),te("rect",{key:0,x:H(Kt).x0+.5,y:H(Kt).y0+.5,width:H(Kt).x1-H(Kt).x0,height:H(Kt).y1-H(Kt).y0},null,8,EM)):H(Kt).kind==="circle"?(F(),te("circle",{key:1,cx:H(Kt).x,cy:H(Kt).y,r:H(Kt).radius},null,8,qM)):H(Kt).kind==="lasso"?(F(),te("polygon",{key:2,points:H(Kt).points.map(o=>o.join(",")).join(" ")},null,8,PM)):H(Kt).kind==="cross"?(F(),te("g",$M,[B("line",{x1:"0",y1:H(Kt).y+.5,x2:"100%",y2:H(Kt).y+.5},null,8,IM),B("line",{x1:H(Kt).x+.5,y1:"0",x2:H(Kt).x+.5,y2:"100%"},null,8,DM)])):Ie("",!0)],6)):Ie("",!0)}},FM=zt(BM,[["__scopeId","data-v-22f90a53"]]),NM=["onClick"],GM={__name:"SelectGroupedMenu",props:{request:{type:Number,default:0}},setup(e){const t=e,n=Rt("state"),o=Rt("sdf_scene"),a=se(!1),s=se({x:0,y:0});let r={x:0,y:0};const i=u=>r={x:u.clientX,y:u.clientY},l=()=>a.value=!1,c=u=>a.value&&u.key==="Escape"&&l();addEventListener("pointermove",i,{passive:!0}),addEventListener("pointerdown",l),addEventListener("keydown",c),At(()=>{removeEventListener("pointermove",i),removeEventListener("pointerdown",l),removeEventListener("keydown",c)}),Te(()=>t.request,()=>{s.value={x:Math.min(r.x-20,innerWidth-200),y:Math.min(r.y-14,innerHeight-190)},a.value=!0});function d(u){ub(n.value,o.value,u),l()}return(u,h)=>a.value?(F(),te("div",{key:0,class:"grouped",style:sn({left:`${s.value.x}px`,top:`${s.value.y}px`}),"data-select-grouped":"",onPointerdown:h[0]||(h[0]=gn(()=>{},["stop"]))},[h[1]||(h[1]=B("div",{class:"title"},"Select Grouped",-1)),(F(!0),te(Ve,null,ot(H(Vm),(f,p)=>(F(),te("button",{key:p,type:"button",onClick:m=>d(p)},ye(f.label),9,NM))),128))],36)):Ie("",!0)}},VM=zt(GM,[["__scopeId","data-v-500dd0f0"]]),Cf=new ft(1,.667,.251),Lp=new ft(.945,.345,0),UM=new ft(0,0,0);function LM({scene:e,sdf:t,hiddenIn:n,selected:o,active:a,outline:s,wires:r}){const i=new Map;let l=[];function c(p,m){const g=e.getMeshByName("node_"+p.id)?.computeWorldMatrix(!0).multiply(Yv(e,p)),x=g?.m.join();if(!g||x===m.world)return;m.root.freezeWorldMatrix(g),m.world=x;const w=m.root.getChildMeshes(!0).find(z=>z.metadata?.ground);if(w){const z=g.getTranslation(),y=en.Invert(g),T=ce.TransformCoordinates(new ce(z.x,Math.min(0,z.y),z.z),y);w.dispose();const A=yl.CreateDashedLines(m.root.name+"_ground",{points:[ce.Zero(),T],dashNb:24},e);Object.assign(A,{parent:m.root,isPickable:!1,color:w.color,alpha:.5}).metadata={ground:!0}}}function d(){const p=new Set,m=new Set(o());l=[];const v=(g,x,w)=>{x||=!!g.hidden?.[n()],m.has(g.id)&&(w=g.id===a()||w===Cf?Cf:Lp);const z=ad[g.op];if(z){p.add(g.id);const y=JSON.stringify([g.args,g.material]);let T=i.get(g.id);if(T&&T.key!==y&&z.update&&(z.update(T.object,g.args),T.key=y),!T||T.key!==y){T?.root.dispose();const A=new Ya("bjs_"+g.id,e);if(A.metadata={sdfNode:g.id},T={key:y,root:A,object:z.create(e,g.args,A),world:null},i.set(g.id,T),g.material?.r!==void 0)for(const P of A.getChildMeshes())P.material=o1(e,A.name,g.material)}c(g,T),T.root.setEnabled(!x);for(const A of T.root.getChildMeshes()){if(A instanceof $f){A.color=w||UM;continue}Object.assign(A,{renderOutline:!!w&&A.isVisible&&!r(),outlineColor:w||Lp,isPickable:!0}),w&&A.isVisible&&l.push(A)}}for(const y of g.children??[])v(y,x,w)};v(t.root,!1,null);for(const[g,x]of i)p.has(g)||(x.root.dispose(),i.delete(g))}const u=e.onBeforeRenderObservable.add(()=>{const p=e.activeCamera;if(!p)return;const m=2*Math.tan(p.fov/2)/e.getEngine().getRenderHeight();for(const v of i.values())for(const g of v.root.getChildTransformNodes(!0)){if(!g.metadata?.screen)continue;const x=v.root.getWorldMatrix().getRow(0).toVector3().length()||1;g.scaling.setAll(g.metadata.screen*m*ce.Distance(p.globalPosition,v.root.getAbsolutePosition())/x)}for(const v of l){v.renderOutline=!r();const g=v.skeleton?1:v.getWorldMatrix().getRow(0).toVector3().length()||1;v.outlineWidth=s()*m*ce.Distance(p.globalPosition,v.getBoundingInfo().boundingSphere.centerWorld)/g/2}});function h(p){if(!p)return p;const{width:m,height:v,ids:g}=p,x=e.getTransformMatrix(),w={x:0,y:0,width:m,height:v},z=new ce;for(const y of i.values()){if(!y.root.isEnabled())continue;const T=y.root.metadata.sdfNode;for(const A of y.root.getChildMeshes()){const P=A.getVerticesData("position"),_=A.getIndices();if(!P||!_||A instanceof $f)continue;const C=A.computeWorldMatrix(!0),M=[];for(let b=0;b<P.length;b+=3)ce.ProjectToRef(z.set(P[b],P[b+1],P[b+2]),C,x,w,z),M.push(z.x,z.y,z.z);for(let b=0;b<_.length;b+=3)jM(M,_[b],_[b+1],_[b+2],m,v,g,T)}}return p}const f=t.onNeedsRedrawObservable.add(d);return d(),{nodeAt:p=>{for(let m=p;m;m=m.parent)if(m.metadata?.sdfNode)return m.metadata.sdfNode;return 0},paint:h,sync:d,dispose(){t.onNeedsRedrawObservable.remove(f),e.onBeforeRenderObservable.remove(u);for(const p of i.values())p.root.dispose()}}}function jM(e,t,n,o,a,s,r,i){const[l,c,d,u,h,f,p,m,v]=[t,n,o].flatMap(T=>[e[3*T],e[3*T+1],e[3*T+2]]);if([d,f,v].some(T=>T<0||T>1))return;const g=(u-l)*(m-c)-(h-c)*(p-l);if(!g)return;const x=Math.max(0,Math.floor(Math.min(l,u,p))),w=Math.min(a-1,Math.ceil(Math.max(l,u,p))),z=Math.max(0,Math.floor(Math.min(c,h,m))),y=Math.min(s-1,Math.ceil(Math.max(c,h,m)));for(let T=z;T<=y;T++)for(let A=x;A<=w;A++){const P=A+.5,_=T+.5,C=((u-P)*(m-_)-(h-_)*(p-P))/g,M=((p-P)*(c-_)-(m-_)*(l-P))/g;C>=0&&M>=0&&C+M<=1&&(r[T*a+A]=i)}}const WM={class:"diagnostics"},HM={class:"row items-center no-wrap q-mb-xs"},XM={class:"name"},KM={class:"value"},YM={__name:"DiagnosticsOverlay",props:{diagnose:{type:Function,required:!0},testVariants:{type:Function,default:null}},emits:["close"],setup(e,{emit:t}){const n=e,o=t,a=se({}),s=se(!1),r=se(n.diagnose()),i=setInterval(()=>r.value={...n.diagnose(),...a.value},1e3);async function l(){s.value=!0;try{a.value=Object.fromEntries((await n.testVariants()).map(([d,u])=>[`variant ${d}`,u])),r.value={...n.diagnose(),...a.value}}finally{s.value=!1}}At(()=>clearInterval(i));const c=()=>S0(Object.entries(r.value).map(([d,u])=>`${d}: ${u}`).join(`
`));return(d,u)=>(F(),te("div",WM,[B("div",HM,[u[1]||(u[1]=B("span",{class:"title"},"Diagnostics",-1)),S(wl),e.testVariants?(F(),xe(Ne,{key:0,dense:"",flat:"","no-caps":"",size:"sm",label:"Test shader variants",loading:s.value,onClick:l},null,8,["loading"])):Ie("",!0),S(Ne,{dense:"",flat:"","no-caps":"",size:"sm",label:"Copy",onClick:c}),S(Ne,{dense:"",flat:"",round:"",size:"sm",icon:"mdi-close",onClick:u[0]||(u[0]=h=>o("close"))})]),(F(!0),te(Ve,null,ot(r.value,(h,f)=>(F(),te("div",{key:f,class:"entry"},[B("span",XM,ye(f),1),B("span",KM,ye(h),1)]))),128))]))}},QM=zt(YM,[["__scopeId","data-v-3c739160"]]),ZM=["HIGH_FLOAT","MEDIUM_FLOAT","HIGH_INT","MEDIUM_INT"];function JM(e){const t=e.getExtension("WEBGL_debug_renderer_info"),n=o=>ZM.map(a=>{const s=e.getShaderPrecisionFormat(e[o],e[a]);return`${a.toLowerCase()} ${s.rangeMin}/${s.rangeMax}/${s.precision}`}).join(", ");return{renderer:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),vendor:t?e.getParameter(t.UNMASKED_VENDOR_WEBGL):e.getParameter(e.VENDOR),version:e.getParameter(e.VERSION),glsl:e.getParameter(e.SHADING_LANGUAGE_VERSION),"max texture":e.getParameter(e.MAX_TEXTURE_SIZE),"fragment precision (min/max/bits)":n("FRAGMENT_SHADER"),"vertex precision (min/max/bits)":n("VERTEX_SHADER"),extensions:e.getSupportedExtensions().join(" ")}}function eC(e){const t=e._adapterInfo??{},n=e._device?.limits??{};return{renderer:[t.vendor,t.architecture,t.device,t.description].filter(Boolean).join(" "),"max texture":n.maxTextureDimension2D,"max storage buffer":n.maxStorageBufferBindingSize,features:[...e._device?.features??[]].join(" ")}}function tC({engine:e,raymarcher:t,paths:n}){const o=e.getCaps()??{},a=t?.stats();return{device:e.isWebGPU?"WebGPU":`WebGL ${e.webGLVersion}`,...e.isWebGPU?eC(e):JM(e._gl),"float render targets":o.textureFloatRender,"half float render targets":o.textureHalfFloatRender,"march target":e.isWebGPU?"rgba32float":"RGBA32UI (float bits)","meshes hide the SDF":t?.occluding?.()??"n/a","canvas (CSS px)":`${e.getRenderingCanvas().clientWidth} x ${e.getRenderingCanvas().clientHeight}, device pixel ratio ${devicePixelRatio}`,"render size":`${e.getRenderWidth()} x ${e.getRenderHeight()}, hardware scaling ${e.getHardwareScalingLevel()}`,"march size":a?`${a.size.width} x ${a.size.height}`:"n/a",shader:a?.shader??"n/a","own shader check":a?.check??"n/a","shader error":a?.error??"none","program texels":a?.texels??"n/a",cells:a?.cells??"n/a",...Object.fromEntries(Object.entries(n).map(([s,r])=>[s,String(r)])),"user agent":navigator.userAgent}}const nC=30,oC=3;function aC(e){const t=e.isWebGPU?null:e._gl;let n=null,o=null,a=0,s=0;const r=[],i=[],l=d=>[...d].sort((u,h)=>u-h)[d.length>>1]??null;function c(d){i.push(performance.now()-n.at),i.length>5&&i.shift(),n=null,d!==null&&(r.push(performance.now()-d),r.length>nC&&r.shift())}return{input(d){o??=d},submitted(){if(n)return;const d=o;if(o=null,t){const u=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),n={sync:u,inputAt:d,at:performance.now()}}else{const u={inputAt:d,at:performance.now()};n=u,e._device.queue.onSubmittedWorkDone().then(()=>n===u&&c(d))}},busy(){return n?!(!!n.sync&&t.getSyncParameter(n.sync,t.SYNC_STATUS)===t.SIGNALED)&&s<oC?(s++,a++,!0):(s=0,n.sync&&t.deleteSync(n.sync),c(n.inputAt),!1):!1},waited:()=>a,latency:()=>l(r),gpuTime:()=>l(i)}}const jp=8,sC=500,rC=300,Wp={ms:300,px:30},Rf=.008,Hp=.9,iC=1e-4,lC=Math.PI/12,cC=3*Math.PI/180,dC=.25,uC=.03,Af=.25,Of=.02,rl=(e,t,n)=>{const o=Math.round(e/t)*t;return Math.abs(e-o)<n?o:e};function fC({canvas:e,scene:t,camera:n,pick:o,state:a,holder:s,redraw:r,frame:i,tool:l=()=>"move",onHandle:c=()=>!1}){e.style.touchAction="none";const d=new Map;let u=null,h=null,f=null;const p=q=>{const V=e.getBoundingClientRect();return{x:q.clientX-V.left,y:q.clientY-V.top}},m=()=>{const q=[...d.values()];return{x:q.reduce((V,j)=>V+j.x,0)/q.length,y:q.reduce((V,j)=>V+j.y,0)/q.length}},v=()=>{const[q,V]=[...d.values()];return{length:Math.hypot(V.x-q.x,V.y-q.y),angle:Math.atan2(V.y-q.y,V.x-q.x)}},g=()=>2*n.radius*Math.tan(n.fov/2)/e.clientHeight;function x(q,V){const j=n.getDirection(ce.Right()),W=n.getDirection(ce.Up());n.target.addInPlace(j.scale(-q*g())).addInPlace(W.scale(V*g()))}function w(q,V){n.alpha-=q*Rf,n.beta=Math.min(Math.PI-.01,Math.max(.01,n.beta-V*Rf))}function z(q,V,j){const W=n.getDirection(ce.Right()).scale((V-e.clientWidth/2)*g());W.addInPlace(n.getDirection(ce.Up()).scale(-(j-e.clientHeight/2)*g())),n.target.addInPlace(W.scale(1-1/q)),n.radius=Math.max(n.lowerRadiusLimit??.01,n.radius/q)}function y(){const q=s.handle();if(!q)return null;s.hold();const V=new ce,j=new Qt,W=new ce;q.getWorldMatrix().decompose(V,j,W);const Q=ce.Project(W,en.Identity(),t.getTransformMatrix(),n.viewport.toGlobal(e.clientWidth,e.clientHeight));return{mesh:q,scale:V,rotation:j,position:W,screen:Q}}function T(q,{dx:V=0,dy:j=0,angle:W=0,factor:Q=1}){const{mesh:ne}=q,ie=q.position.subtract(n.position).length()/n.radius,ee=n.getDirection(ce.Right()).scale(V*g()*ie).add(n.getDirection(ce.Up()).scale(-j*g()*ie)),we=q.position.add(ee);(V||j)&&we.set(rl(we.x,Af,Of),rl(we.y,Af,Of),rl(we.z,Af,Of));const me=Qt.RotationAxis(n.getDirection(ce.Forward()),-rl(W,lC,cC));ne.rotationQuaternion??=Qt.FromEulerVector(ne.rotation),ne.rotationQuaternion.copyFrom(me.multiply(q.rotation)),ne.scaling.copyFrom(q.scale.scale(rl(Q,dC,uC))),ne.position.copyFrom(we),r()}function A(q){if(q.pointerType!=="touch"||q.target!==e||!d.size&&c(p(q).x,p(q).y))return;q.preventDefault(),q.stopPropagation();try{e.setPointerCapture?.(q.pointerId)}catch{}f=null;const V=p(q);if(d.set(q.pointerId,{...V,start:V,time:q.timeStamp}),d.size===1){const j=o(V.x,V.y),W={kind:"pending",hit:j,hitId:void 0,moved:!1,last:V,velocity:[0,0],pressing:setTimeout(()=>P(V,j),sC)};j.then(Q=>W.hitId=Q??0),u=W}else if(d.size===2){clearTimeout(u?.pressing);const j=u?.hit??Promise.resolve(0),W={kind:"two",start:v(),centre:m(),last:{...v(),...m()},velocity:[0,0],time:q.timeStamp,travel:0,hit:j};u=W,j.then(Q=>{if(u!==W)return;const ne=!!Q&&a.selection.includes(Q);W.kind=ne?"transform":"camera",W.held=ne?y():null,Object.assign(W,{start:v(),centre:m(),last:{...v(),...m()}})})}}async function P(q,V){if(!u||u.moved)return;const j=await V;u={kind:"done"},R0(a,j),navigator.vibrate?.(10)}const _=(q,V)=>e.dispatchEvent(new CustomEvent("node-menu",{bubbles:!0,detail:{id:q,x:V.x,y:V.y}}));function C(q){if(q.pointerType!=="touch"||!d.has(q.pointerId))return;q.preventDefault(),q.stopPropagation();const V=d.get(q.pointerId);Object.assign(V,p(q)),u&&(d.size===1?M(V):d.size===2&&b())}function M(q){if(u.kind==="pending"){if(Math.hypot(q.x-q.start.x,q.y-q.start.y)<jp||u.hitId===void 0)return;clearTimeout(u.pressing),u.moved=!0,u.hitId&&a.selection.includes(u.hitId)?u={kind:"selection",held:y(),start:q.start,last:q}:u.kind="orbit"}const V=q.x-u.last.x,j=q.y-u.last.y;if(u.kind==="orbit")w(V,j),u.velocity=[V,j];else if(u.kind==="selection"&&u.held){const{held:W,start:Q}=u,ne={x:Q.x-W.screen.x,y:Q.y-W.screen.y},ie={x:q.x-W.screen.x,y:q.y-W.screen.y},ee=l();ee==="rotate"?T(W,{angle:Math.atan2(ie.y,ie.x)-Math.atan2(ne.y,ne.x)}):ee==="scale"?T(W,{factor:Math.hypot(ie.x,ie.y)/Math.max(1,Math.hypot(ne.x,ne.y))}):T(W,{dx:q.x-Q.x,dy:q.y-Q.y})}u.last={x:q.x,y:q.y}}function b(){const q={...v(),...m()};if(u.travel=Math.max(u.travel??0,Math.hypot(q.x-u.centre.x,q.y-u.centre.y),Math.abs(q.length-u.start.length)),u.kind==="transform"&&u.held)T(u.held,{dx:q.x-u.centre.x,dy:q.y-u.centre.y,angle:q.angle-u.start.angle,factor:q.length/Math.max(1,u.start.length)});else if(u.kind==="camera"){const V=q.x-u.last.x,j=q.y-u.last.y;x(V,j),z(q.length/Math.max(1,u.last.length),q.x,q.y),u.velocity=[V,j]}u.last=q}async function O(q){if(q.pointerType!=="touch"||!d.has(q.pointerId))return;q.preventDefault(),q.stopPropagation();const V=d.get(q.pointerId);if(d.delete(q.pointerId),!u)return;if(clearTimeout(u.pressing),d.size===1&&u.hit&&u.travel<jp&&q.timeStamp-u.time<rC){u.held&&s.release(),u.held=null;const ne=u.centre;u.hit.then(ie=>_(ie??0,ne)),u={kind:"done"};return}if(d.size===1){const[ne]=d.values();ne.start={x:ne.x,y:ne.y},u={kind:u.kind==="camera"?"orbit":"done",last:{...ne},velocity:[0,0]};return}if(d.size)return;const j=u;if(u=null,j.held&&s.release(),(j.kind==="orbit"||j.kind==="camera")&&(f={kind:j.kind,velocity:j.velocity}),j.kind!=="pending"||q.type==="pointercancel")return;const W=await j.hit,Q=h&&q.timeStamp-h.time<Wp.ms&&Math.hypot(V.x-h.x,V.y-h.y)<Wp.px;ii(a,W??0),Q?(i(W??0),h=null):h={time:q.timeStamp,x:V.x,y:V.y}}const k=t.onBeforeRenderObservable.add(()=>{if(!f)return;const[q,V]=f.velocity;f.kind==="orbit"?w(q,V):x(q,V),f.velocity=[q*Hp,V*Hp],Math.hypot(q,V)*Rf<iC&&(f=null)}),$=e.parentElement,I={pointerdown:A,pointermove:C,pointerup:O,pointercancel:O},X={capture:!0,passive:!1};for(const[q,V]of Object.entries(I))$.addEventListener(q,V,X);const N=q=>q.target===e&&q.preventDefault();return $.addEventListener("touchstart",N,X),{dispose(){for(const[q,V]of Object.entries(I))$.removeEventListener(q,V,X);$.removeEventListener("touchstart",N,X),t.onBeforeRenderObservable.remove(k)}}}const hC=1.8;function pC({scene:e,holder:t,tool:n,redraw:o}){const a=new c2(e);a.usePointerToAttachGizmos=!1;const s={move:"positionGizmo",rotate:"rotationGizmo",scale:"scaleGizmo"};function r(){a.positionGizmoEnabled=n()==="move",a.rotationGizmoEnabled=n()==="rotate",a.scaleGizmoEnabled=n()==="scale";const i=a.gizmos[s[n()]];i&&!i.__wired&&(i.__wired=!0,i.scaleRatio=hC,i.onDragObservable.add(o),i.onDragStartObservable.add(()=>t.hold()),i.onDragEndObservable.add(()=>t.release())),a.attachToMesh(t.handle())}return{update:r,hit(i,l){return!!a.utilityLayer.utilityLayerScene.pick(i,l,d=>d.isPickable&&d.isEnabled()).hit},dispose:()=>a.dispose()}}const mC=`varying vec2 vUV;
uniform sampler2D frame;
void main(void) {
  gl_FragColor = texture2D(frame, vUV);
}`;function vC(e,t){const n=e.getEngine();let o=null;const a=()=>{const c=n.getRenderWidth(),d=n.getRenderHeight();o?.getSize().width===c&&o.getSize().height===d||(o?.dispose(),o=new Qg("present",{width:c,height:d},e,{generateMipMaps:!1,samplingMode:jn.TEXTURE_NEAREST_SAMPLINGMODE}),t.outputRenderTarget=o)};a();const s=new c0(n),r=new d0({engine:n,name:"present",fragmentShader:mC,samplerNames:["frame"]});r.onApplyObservable.add(()=>r.effect.setTexture("frame",o));const i=e.onBeforeRenderObservable.add(a),l=e.onAfterRenderObservable.add(()=>{r.effect.isReady()&&(n.restoreDefaultFramebuffer(),s.render(r))});return{dispose(){e.onBeforeRenderObservable.remove(i),e.onAfterRenderObservable.remove(l),t.outputRenderTarget=null,o?.dispose(),r.dispose(),s.dispose()}}}const Xp=64;function gC(e,{wait:t=500}={}){return new Promise(n=>{const o=e.getRenderingCanvas(),a=i=>{clearTimeout(s),e.onEndFrameObservable.remove(r),n(i)},s=setTimeout(()=>a(null),t),r=e.onEndFrameObservable.add(()=>{if(!o?.width)return a(null);const i=document.createElement("canvas");i.width=Xp,i.height=Math.max(1,Math.round(Xp*o.height/o.width)),i.getContext("2d").drawImage(o,0,0,i.width,i.height),a(i.toDataURL("image/webp",.5))})})}const Kp="sdf-editor/nodes",Yp=e=>e.target?.closest?.("input, textarea, [contenteditable]")||getSelection()?.toString();function yC(e,t){return Je[t?.op]?.kind==="combine"?[t,t.children.length]:t?.parent?[t.parent,t.parent.children.findIndex(n=>n.id===t.id)+1]:[e.root,e.root.children.length]}function bC(e,t){const n=a=>{const s=Yp(a)?[]:s0(e,t());s.length&&(a.clipboardData.setData("text/plain",JSON.stringify({kind:Kp,nodes:s.map(r=>r.serialize(!0))})),a.preventDefault())},o=a=>{if(Yp(a))return;let s=null;try{s=JSON.parse(a.clipboardData.getData("text/plain"))}catch{return}if(s?.kind!==Kp||!Array.isArray(s.nodes)||!s.nodes.length)return;a.preventDefault();const r=t();let[i,l]=yC(r,r.findNodeById(e.selected_shape_id));const c=s.nodes.map(d=>{const u=i.addChild(d);return r.moveNode(u.id,i.id,l++),u});e.selection=c.map(d=>d.id),e.selected_shape_id=c.at(-1).id};return document.addEventListener("copy",n),document.addEventListener("paste",o),()=>{document.removeEventListener("copy",n),document.removeEventListener("paste",o)}}const xC=e=>Math.min(1,Math.max(0,e));function _C(e){const t=Math.min(1,4*e);return[4*e-2,2-Math.abs(4*e-2),2-4*e].map(n=>xC(n)*t)}const wC=(e,t)=>Math.pow(1+t,e)-1,SC={class:"legend"},kC={class:"title"},zC={class:"ticks"},TC={__name:"DebugLegend",props:{view:{type:String,required:!0},scale:{type:Number,required:!0}},setup(e){const t=[0,.25,.5,.75,1],n={steps:"March steps",nodes:"Nodes evaluated"},o=D(()=>{const s=Array.from({length:17},(i,l)=>l/16),r=i=>`rgb(${_C(i).map(l=>Math.round(255*l)).join(",")}) ${100*i}%`;return`linear-gradient(to right, ${s.map(r).join(", ")})`}),a=s=>s>=1e6?`${(s/1e6).toFixed(1)}M`:s>=1e3?`${(s/1e3).toFixed(1)}k`:Math.round(s);return(s,r)=>(F(),te("div",SC,[B("div",kC,ye(n[e.view])+" a pixel",1),B("div",{class:"bar",style:sn({background:o.value})},null,4),B("div",zC,[(F(),te(Ve,null,ot(t,i=>B("span",{key:i},ye(a(H(wC)(i,e.scale))),1)),64))]),r[0]||(r[0]=B("div",{class:"note"},"log scale",-1))]))}},MC=zt(TC,[["__scopeId","data-v-1202ecdd"]]),CC={key:3,class:"view-notice"},RC={key:4,class:"transform-header","data-transform-header":""},AC=90,OC={__name:"EditorPage",setup(e){const t=se(null),n=se(null),o=to(null),a=to(null),s=se(null),r=se(null),i=["webgpu","webgl","cpu"],l=new URLSearchParams(location.search).get("engine"),c=Gs({device:i.includes(l)?l:navigator.gpu?"webgpu":"webgl",display:{mode:Zs.raymarched,raymarch:{epsilon:.005,adaptive_epsilon:!0,max_steps:70,max_dist:300,relax:1,ao_samples:16},resolution_multiplier:3,target_fps:lt.prefs.get("target-fps")??60,low_latency:lt.prefs.get("low-latency")??!0,outline:4,shading:lt.prefs.get("shading")??"solid",wireframe:{contour:.25,crease:30,xray:!0,outlines:!0,sdf:!0,meshes:!0},show_world_grid:!0,rendered_grid:!1,rendered_selection:!0,disable_animations:!1,render_only_on_change:!1,stats:!1,debug:"none",optimise:{prune:Us.prune,own:Us.own,dynamic:!0,temporal:!0,edges:!0,warm:!0,ao:!0,volume:!0,pbr:!0,refine:!0,...lt.prefs.get("optimise")}},extract:{enabled:!1,points:128}}),d=to(null);Te(()=>c.display.target_fps,me=>lt.prefs.set("target-fps",me)),Te(()=>c.display.low_latency,me=>lt.prefs.set("low-latency",me)),Te(()=>c.display.shading,me=>lt.prefs.set("shading",me)),Te(()=>({...c.display.optimise}),me=>lt.prefs.set("optimise",me));const u=se(new URLSearchParams(location.search).has("diag"));let h=null,f=0,p=0;const m=Gs({tool:"move",frame:()=>{},undo:()=>{},redo:()=>{},sheet:null}),v=()=>window.__editor?.raymarcher?.testVariants()??Promise.resolve([]),g=()=>({...tC({engine:o.value,raymarcher:window.__editor?.raymarcher,paths:Us}),"input to frame done (ms, median)":h?.latency()?.toFixed(1)??"no input yet","textures made":f,"canvas resizes":p,"frames waiting on the GPU":h?.waited()??0}),x=to(null),w=se(0),z=Gs({selected_shape_id:0,selected_shape_id_buffer:0,selection:[],local_view:0,pie:0,add:0,trigger_redraw:1});Te(Vr(z,"selected_shape_id"),me=>cb(z,me)),Te(Vr(z,"selected_shape_id"),()=>{document.activeElement?.closest("[data-outliner]")||t.value?.focus()});let y=0,T=0;function A(){const me=t.value?.getBoundingClientRect(),J=m.sheet?.getBoundingClientRect().top;y=J!==void 0&&me?.height?Math.min(.8,Math.max(0,(me.bottom-J)/me.height)):0}Te(()=>m.sheet,A);function P(me){T!==y&&(z.trigger_redraw=Math.max(z.trigger_redraw,1),T+=(y-T)*(1-Math.exp(-me/AC)),Math.abs(y-T)<1e-4&&(T=y))}function _(me){const J=me.getProjectionMatrix.bind(me);me.getProjectionMatrix=re=>{const Be=J(re),Ue=Be.m,[Qe,We]=me.mode===Ro.PERSPECTIVE_CAMERA?[2,T*Ue[11]]:[3,T];return Ue[Qe*4+1]!==We&&Be.setRowFromFloats(Qe,Ue[Qe*4],We,Ue[Qe*4+2],Ue[Qe*4+3]),Be}}const C=new WeakSet;function M(){A();const me=o.value,J=me?.getRenderingCanvas();if(!J||!C.has(me))return;const re=1/me.getHardwareScalingLevel();Math.round(J.clientWidth*re)===J.width&&Math.round(J.clientHeight*re)===J.height||(p++,me.resize())}const b=se(""),O=me=>{b.value=me,setTimeout(()=>b.value===me&&(b.value=""),5e3)};function k(me){const J=()=>{me.isDisposed||me!==o.value||(O("The graphics device was lost: starting the view again"),W())};me.isWebGPU?me._device.lost.then(re=>re.reason!=="destroyed"&&J()):me.getRenderingCanvas().addEventListener("webglcontextlost",J,{once:!0})}async function $(me,J){me?.dispose(),J?.dispose()}async function I(){if(j&&(q={alpha:j.alpha,beta:j.beta,radius:j.radius,target:j.target.clone()}),await $(a.value,o.value),w.value++,await yn(),c.device!=="webgpu"||!navigator.gpu)o.value=new Jg(t.value,!0,{alpha:!1,premultipliedAlpha:!1,desynchronized:c.display.low_latency,doNotHandleContextLost:!0});else if(o.value=new e2(t.value,{antialias:!0,setMaximumLimits:!0,enableAllFeatures:!0,premultipliedAlpha:!1,doNotHandleContextLost:!0}),await(we=o.value.initAsync()),ee)return;C.add(o.value),k(o.value),a.value=new nr(o.value)}function X(me,J){const re=new u0("camera1",fn.ToRadians(-55),fn.ToRadians(65),2,ce.Zero(),me);return _(re),re.attachControl(J,!0),re.useNaturalPinchZoom=!0,re.lowerRadiusLimit=.1,re.onViewMatrixChangedObservable.add(()=>{z.trigger_redraw=3}),re.onProjectionMatrixChangedObservable.add(()=>{z.trigger_redraw=3}),re}let N=Promise.resolve(),q=null,V=null,j=null;function W(){N=N.then(Q,Q)}async function Q(){const me=kr.value&&structuredClone(kr.value.doc);if(!me||(await I(),ee))return;const J=Sg();a.value.onDisposeObservable.add(()=>J.stop()),J.run(()=>ne(me))}function ne(me){const J=a.value;o.value.setHardwareScalingLevel(1/s1()),a.value.clearColor=new t2(57/255,57/255,57/255,0),t.value.style.background=a.value.clearColor.toHexString().slice(0,7);let re=X(a.value,t.value);DT(a.value,{global_settings:c});const Be=new FT(me);function Ue(Se){Se.children=vl(Se.children);for(const Xe of Se.children)Ue(Xe)}Ue(Be.root);const Qe=Gs(Be);s.value=Qe;const We=NT(Qe),Ae=()=>Qe.snapshot();let L=JSON.stringify(Ae()),le=null;const pe=()=>{clearTimeout(le),le=null;const Se=Ae(),Xe=JSON.stringify(Se);Xe!==L&&(L=Xe,lt.change(Se))},be=()=>{We.edited(),clearTimeout(le),le=setTimeout(pe,300)},He=Te(()=>JSON.stringify(Qe.snapshot()),be);J.onDisposeObservable.add(He),Be.onNeedsRedrawObservable.add(be);const Re=bC(z,()=>Qe);J.onDisposeObservable.add(Re);const he=n2({snapshot:Ae,addModel:(Se,Xe)=>{const et=ke.addNode(ke.root.id,"bjsGltf");Object.assign(et.args,{url:Se}),et.name=Xe,ii(z,et.id)},flush:pe,thumbnail:()=>gC(J.getEngine())});J.onDisposeObservable.add(()=>{clearTimeout(le),he()});const ue=Se=>{const Xe=Se.target.closest?.("input, textarea, [contenteditable]");if(Se.key==="Home"&&!Xe)return ht(0);if(Se.key==="/"&&!Xe&&!Se.ctrlKey)return Nt();if(!(Se.ctrlKey||Se.metaKey))return;const et=Se.key.toLowerCase();if(et==="s"){Se.preventDefault(),Se.shiftKey?Pt.saveAs=!0:h0().catch(()=>{});return}const gt=et==="y"||et==="z"&&Se.shiftKey;et!=="z"&&!gt||Xe&&!Se.target.closest(".property-field")||(Xe&&Se.target.blur(),Se.preventDefault(),gt?We.redo():We.undo())};window.addEventListener("keydown",ue),J.onDisposeObservable.add(()=>{window.removeEventListener("keydown",ue),We.dispose()});const{adapter:Ee,sdf:ke}=nT(Be,a.value);r.value=Co(Ee),ke.registerAdapter(Ee);const Ce=PT(a.value,re,new ce(0,1,0),ke,c,z),qe=db(a.value,z,ke),at=OM({canvas:o.value.getRenderingCanvas(),state:z,picture:async()=>dt.paint(await Ce.idPicture())});a.value.onDisposeObservable.add(at.stop);const mt=()=>c.display.shading==="wireframe"&&c.display.wireframe.meshes!==!1,dt=LM({scene:a.value,sdf:ke,hiddenIn:()=>c.display.shading==="rendered"?"render":"viewport",selected:()=>z.selection,active:()=>z.selected_shape_id,outline:()=>c.display.outline,wires:()=>mt()});a.value.onDisposeObservable.add(dt.dispose);let st=!1;const fe=a.value.onBeforeRenderObservable.add(()=>{const Se=mt();if(!(!Se&&!st)){for(const Xe of a.value.meshes){const et=Xe.material;et&&!(Xe instanceof $f)&&!et.metadata?.ownWireframe&&(et.wireframe=Se)}st=Se}});a.value.onDisposeObservable.add(()=>a.value.onBeforeRenderObservable.remove(fe));const Oe=Te(()=>[z.selection,z.selected_shape_id,c.display.shading],dt.sync);a.value.onDisposeObservable.add(Oe);const De=async(Se,Xe)=>{const et=await Ce.hitAt(Se,Xe),gt=a.value.pick(Se,Xe,xn=>xn.isEnabled()&&!!dt.nodeAt(xn));if(!gt?.hit)return et?.id;const bn=ce.Dot(gt.pickedPoint.subtract(re.globalPosition),re.getDirection(ce.Forward()));return et?.id&&et.depth<bn?et.id:dt.nodeAt(gt.pickedMesh)};sT(a.value,re,c,z,ke,De,qe,at);let Ze=null;const ct=()=>Ze?.setTree(ed(ke,null,c.display.shading==="rendered"?"render":"viewport"));Te(Vr(c.extract,"enabled"),Se=>{Se&&!Ze&&(Ze=eM({scene:J,points:()=>c.extract.points,timed:()=>c.display.stats,shading:()=>({wireframe:a1(c.display)==="wireframe",xray:c.display.wireframe.xray!==!1})})),Ze?.setEnabled(Se),Se&&ct()},{immediate:!0}),J.onDisposeObservable.add(()=>Ze?.dispose()),Be.onNeedsRedrawObservable.add(()=>{z.trigger_redraw=1,c.extract.enabled&&ct()}),re.beta=1.3,re.alpha=fn.ToRadians(135),re.radius=11,Te(()=>c.extract.points,()=>c.extract.enabled&&ct()),c.device==="cpu"&&(c.display.mode=Zs.poly),J.onAfterRenderObservable.add(()=>{const Se=c.display.debug==="none"?null:Ce.debugView(),Xe=Se?.view==="none"?null:Se;(Xe?.view!==x.value?.view||Xe?.scale!==x.value?.scale)&&(x.value=Xe)}),J.onDisposeObservable.add(()=>x.value=null),Te(()=>c.display.stats,Se=>{d.value?.dispose(),d.value=Se?Co(nM({scene:J,raymarcher:Ce,surface:()=>Ze,settings:()=>({marching:c.display.mode!==Zs.poly,meshing:c.extract.enabled})})):null},{immediate:!0}),J.onDisposeObservable.add(()=>{d.value?.dispose(),d.value=null});let Tt=null;const Nt=()=>{if(z.local_view||!z.selected_shape_id){z.local_view=0,Tt&&(re.setTarget(Tt.target),Object.assign(re,{alpha:Tt.alpha,beta:Tt.beta,radius:Tt.radius})),Tt=null;return}Tt={alpha:re.alpha,beta:re.beta,radius:re.radius,target:re.target.clone()},z.local_view=z.selected_shape_id,gp(re,ed(ke,z.local_view),t.value.clientWidth/t.value.clientHeight,y)},ht=Se=>{const Xe=Se&&J.getMeshByName("node_"+Se);if(!Xe)return gp(re,ke.root,t.value.clientWidth/t.value.clientHeight,y);const et=Xe.getBoundingInfo().boundingSphere;re.setTarget(et.centerWorld.clone()),re.radius=et.radiusWorld*3},U=fC({canvas:t.value,scene:J,camera:re,pick:(Se,Xe)=>Ce.pickAt(Se,Xe),state:z,holder:qe,redraw:()=>ke.onNeedsRedrawObservable.notifyObservers(!0),frame:ht,tool:()=>m.tool,onHandle:(Se,Xe)=>G.hit(Se,Xe)}),G=pC({scene:J,holder:qe,tool:()=>m.tool,redraw:()=>ke.onNeedsRedrawObservable.notifyObservers(!0)});matchMedia("(pointer: coarse)").matches&&Te(()=>[z.selected_shape_id,z.selection,m.tool],G.update,{immediate:!0});const K=Se=>{re.setTarget(ce.FromArray(Se.target)),Object.assign(re,{alpha:Se.alpha,beta:Se.beta,radius:Se.radius})};Object.assign(m,{frame:ht,defaultView:{has:()=>!!ke.root.view,set(){ke.root.view={alpha:re.alpha,beta:re.beta,radius:re.radius,target:re.target.asArray()},ke.root.onChange()},go:()=>ke.root.view&&K(ke.root.view),clear(){ke.root.view=null,ke.root.onChange()}},undo:()=>We.undo(),redo:()=>We.redo()}),kr.value.opened&&kr.value!==V?ke.root.view?K(ke.root.view):ht(0):q&&(re.setTarget(q.target),Object.assign(re,{alpha:q.alpha,beta:q.beta,radius:q.radius})),V=kr.value,j=re,J.onDisposeObservable.add(()=>{U.dispose(),G.dispose()});const Pe=o.value,pt=Pe._createHardwareTexture.bind(Pe);if(Pe._createHardwareTexture=(...Se)=>(f++,pt(...Se)),h=aC(Pe),Pe.isWebGPU&&Pe.getCaps().timerQuery&&(Pe.enableGPUTimingMeasurements=!0),Ce.adaptive.measureBy(()=>Ce.gpuTime()??h.gpuTime()),!Pe.isWebGPU&&c.display.low_latency){const Se=vC(J,re);J.onDisposeObservable.add(()=>Se.dispose())}const Zt=Se=>h.input(Se.timeStamp);for(const Se of["pointermove","pointerdown","wheel"])window.addEventListener(Se,Zt,!0);J.onDisposeObservable.add(()=>{for(const Se of["pointermove","pointerdown","wheel"])window.removeEventListener(Se,Zt,!0)}),window.__editor={scene:a.value,camera:re,global_settings:c,raymarcher:Ce,surface:()=>Ze,sdf:()=>s.value,frame:ht,pacing:h,state:z};const rt=h;Pe.runRenderLoop(()=>{rt.busy()||(P(Pe.getDeltaTime()),re.update(),(!c.display.render_only_on_change||z.trigger_redraw>=0)&&(J.render(!1,!0),rt.submitted()),z.trigger_redraw--)})}const ie=new ResizeObserver(()=>M());Fn(()=>{window.addEventListener("resize",M),Te(t,me=>{ie.disconnect(),me&&ie.observe(me)},{immediate:!0}),requestAnimationFrame(()=>requestAnimationFrame(()=>Zg().catch(me=>o2(`Storage did not start: ${me.message}`,me)))),Te(kr,W),Te(()=>[c.device,c.display.low_latency],W)});let ee=!1,we=null;return At(()=>{ee=!0,window.removeEventListener("resize",M),ie.disconnect(),o.value?.stopRenderLoop();const[me,J]=[a.value,o.value];Promise.resolve(we).then(()=>$(me,J),()=>{}),a.value=null,o.value=null}),Wa("global_settings",D(()=>c)),Wa("sdf_scene",D(()=>s.value)),Wa("engine",D(()=>o.value)),Wa("adapter",D(()=>r.value)),Wa("state",D(()=>z)),Wa("viewport",m),(me,J)=>(F(),xe(a2,{class:"relative"},{default:E(()=>[S(Z1,{class:"fill"},{default:E(()=>[S(K5,{ref_key:"vue_overlay",ref:n,id:"vue_overlay"},{default:E(()=>[(F(),te("canvas",{id:"canvas",ref_key:"canvas",ref:t,key:w.value,class:"fit viewport-canvas"})),d.value?(F(),xe(cM,{key:0,stats:d.value},null,8,["stats"])):Ie("",!0),u.value&&o.value?(F(),xe(QM,{key:1,diagnose:g,"test-variants":v,onClose:J[0]||(J[0]=re=>u.value=!1)})):Ie("",!0),x.value?(F(),xe(MC,vt(ei({key:2},x.value)),null,16)):Ie("",!0),S(pM,{request:z.pie??0},null,8,["request"]),S(RM,{request:z.add??0,grouping:z.group??0,modifying:z.modify??0},null,8,["request","grouping","modifying"]),S(FM),S(VM,{request:z.selectGrouped??0},null,8,["request"]),b.value?(F(),te("div",CC,ye(b.value),1)):Ie("",!0),z.transform_header?(F(),te("div",RC,ye(z.transform_header),1)):Ie("",!0)]),_:1},512)]),_:1})]),_:1}))}},EC=zt(OC,[["__scopeId","data-v-8e369ef6"]]),DC=Object.freeze(Object.defineProperty({__proto__:null,default:EC},Symbol.toStringTag,{value:"Module"}));export{Lr as A,ba as B,d2 as E,c2 as G,fl as P,r2 as R,u2 as S,i2 as a,l2 as b,s2 as c,DC as d};
