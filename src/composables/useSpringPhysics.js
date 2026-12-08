import { ref, onScopeDispose } from 'vue';
export function useSpringPhysics({initial=0,target=initial,stiffness=170,damping=14,mass=1,precision=.001}={}){
  const value=ref(initial),velocity=ref(0);let goal=target,raf=0,restCallback=()=>{};
  const step=()=>{const dt=1/60,acceleration=(-stiffness*(value.value-goal)-damping*velocity.value)/Math.max(.001,mass);velocity.value+=acceleration*dt;value.value+=velocity.value*dt;if(Math.abs(goal-value.value)<precision&&Math.abs(velocity.value)<precision){value.value=goal;velocity.value=0;raf=0;restCallback();return;}raf=requestAnimationFrame(step);};
  const wake=()=>{if(!raf)raf=requestAnimationFrame(step);};
  const setTarget=next=>{goal=next;wake();};
  const impulse=amount=>{velocity.value+=amount;wake();};
  const onRest=callback=>{restCallback=typeof callback==='function'?callback:()=>{};};
  onScopeDispose(()=>{if(raf)cancelAnimationFrame(raf);});
  if(initial!==target)wake();
  return {value,velocity,setTarget,impulse,onRest};
}