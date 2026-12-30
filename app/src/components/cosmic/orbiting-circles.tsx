// Adapted from Magic UI Orbiting Circles registry.
import React from 'react'
export function OrbitingCircles({children, radius=160, duration=20, reverse=false, iconSize=30, speed=1, path=true}: {children: React.ReactNode; radius?:number; duration?:number; reverse?:boolean; iconSize?:number; speed?:number; path?:boolean}) {
return <div className="orbit-system" aria-hidden="true">{path && <svg className="orbit-path"><circle cx="50%" cy="50%" r={radius} fill="none" /></svg>}{React.Children.map(children,(child,index)=><div className="orbit-item" style={{'--duration':duration/speed+'s','--radius':radius+'px','--angle':360/React.Children.count(children)*index+'deg','--icon-size':iconSize+'px',animationDirection:reverse?'reverse':'normal'} as React.CSSProperties}>{child}</div>)}</div>
}