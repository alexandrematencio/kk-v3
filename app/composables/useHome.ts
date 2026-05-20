export const useHome = () => {
  return useAsyncData('home', () =>
    queryCollection('home').path('/').first()
  )
}
