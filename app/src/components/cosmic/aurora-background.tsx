// Adapted from Aceternity UI Aurora Background by Manu Arora.
import type {ReactNode,ComponentProps} from 'react'
export function AuroraBackground({children,className='',showRadialGradient=true,...props}:ComponentProps<'div'>&{children:ReactNode;showRadialGradient?:boolean}) {
return <div className={'aurora-background '+className} {...props}><div className="aurora-clip" aria-hidden="true"><div className={'aurora-layer'+(showRadialGradient?' aurora-mask':'')}/></div>{children}</div>
}