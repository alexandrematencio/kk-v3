export type MenuSlug = 'commencer' | 'soupes' | 'currys' | 'wok' | 'salades' | 'final'

export const useMenu = () => {
  return useAsyncData('menu', async () => {
    const [commencer, soupes, currys, wok, salades, final] = await Promise.all([
      queryCollection('commencer').order('title', 'ASC').all(),
      queryCollection('soupes').order('title', 'ASC').all(),
      queryCollection('currys').order('title', 'ASC').all(),
      queryCollection('wok').order('title', 'ASC').all(),
      queryCollection('salades').order('title', 'ASC').all(),
      queryCollection('final').order('title', 'ASC').all()
    ])
    return { commencer, soupes, currys, wok, salades, final } as Record<MenuSlug, typeof commencer>
  })
}
