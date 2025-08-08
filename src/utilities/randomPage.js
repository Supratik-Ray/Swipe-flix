export function getRandomPage(max = 138) {
  return Math.floor(Math.random() * max) + 1;
}

export function getTwoDistinctRandomPages(max = 138) {
  const page1 = getRandomPage(max);
  let page2 = getRandomPage(max);
  while (page2 === page1) {
    page2 = getRandomPage(max);
  }
  return [page1, page2];
}
