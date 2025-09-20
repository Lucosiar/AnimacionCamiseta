import React, { useRef, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Model(props) {
  const { nodes, materials } = useGLTF("/models/cami.glb");
  const group = useRef();

  useEffect(() => {
    if (group.current) {
      const box = new THREE.Box3().setFromObject(group.current);
      const size = new THREE.Vector3();
      box.getSize(size);
      const center = new THREE.Vector3();
      box.getCenter(center);

      // Centrar el modelo en la escena
      group.current.position.sub(center);

      // Normalizar escala (altura ≈ 2 unidades)
      const maxAxis = Math.max(size.x, size.y, size.z);
      const scaleFactor = 2 / maxAxis;
      group.current.scale.setScalar(scaleFactor);
    }
  }, []);

  return (
    <group ref={group} {...props} dispose={null}>
      <mesh geometry={nodes.Shirt_adid_1.geometry} material={materials._crayfishdiffuse} />
      <mesh geometry={nodes.Shirt_adid_1_1.geometry} material={materials["07___Default"]} />
      <mesh geometry={nodes.Shirt_adid_1_2.geometry} material={materials["13___Default"]} />
      <mesh geometry={nodes.Shirt_adid_1_3.geometry} material={materials["03___Default"]} />
      <mesh geometry={nodes.Shirt_adid_1_4.geometry} material={materials["02___Default"]} />
      <mesh geometry={nodes.Shirt_adid_1_5.geometry} material={materials["08___Default"]} />
    </group>
  );
}

useGLTF.preload("/models/cami.glb");
