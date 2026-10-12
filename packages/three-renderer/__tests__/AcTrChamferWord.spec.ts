import { isUnbrokenCadIdentifier, fitUnbrokenCadIdentifier } from '../src/util/AcTrMTextWordLayout'
const sample = (text: string) => ({text,width:22.10669664568741,height:4,attachmentPoint:6,position:{x:100,y:20,z:0}})
it.each(['\\A1;{\\H0.75x;1.3±\\H1x;0.1×45}°', '1.3±0.1×45°', '{\\W0.7;1.3×45°}'])(
  'keeps one chamfer including degree suffix: %s', text => {
    const data=sample(text)
    expect(isUnbrokenCadIdentifier(data)).toBe(true)
    const result=fitUnbrokenCadIdentifier(data,26)
    expect(result.text).toBe(text)
    expect(result.height).toBe(4)
    expect(result.position).toEqual(data.position)
    expect(data.width).toBe(22.10669664568741)
  })
it.each(['1.3×45°\\Pnext','倒角1.3×45°','{\\fSimSun;1.3×45°}','{\\H0x;1.3×45°}',
  '{\\H-1x;1.3×45°}','{{1.3×45°}}','{1.3×45°','1.3\\S+0.1^ 0;×45°','1.3×45'])(
  'does not flatten other authored content: %s', text => expect(isUnbrokenCadIdentifier(sample(text))).toBe(false))
