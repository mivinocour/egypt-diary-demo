export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
};

export type PostSummary = Omit<Post, 'content'>;

export const posts: Post[] = [
  {
    slug: 'arrival-in-cairo',
    title: 'Arrival in Cairo',
    date: '2023-10-15',
    excerpt: 'Touching down in the land of Pharaohs. The heat, the chaos, and the majesty of the Pyramids.',
    content: `
      <p>I have finally arrived in Cairo! As the plane descended, the sprawling city appeared like a mosaic of sand and concrete, cut through by the eternal blue ribbon of the Nile.</p>

      <p>The heat hit me the moment I stepped out of the airport—a dry, enveloping warmth that smells of dust and spices. The traffic is chaotic, a symphony of horns and shouting drivers, but there is an undeniable energy here that is infectious.</p>

      <p>My first stop was, of course, the Giza Plateau. Seeing the Pyramids for the first time is a surreal experience. They are larger than you can imagine, ancient sentinels watching over the modern city encroaching on their sands. The Great Pyramid of Khufu stands tall, a testament to human ingenuity and ambition.</p>

      <p>I spent the afternoon wandering around the Sphinx, its enigmatic gaze fixed on the horizon. As the sun began to set, casting long shadows across the desert, the limestone blocks turned a deep, golden hue. It was a moment of pure magic.</p>

      <p>Tonight, I'm staying in a small hotel with a view of the pyramids. I can see the silhouette of the structures against the twilight sky. I can't wait to explore more tomorrow.</p>
    `,
  },
];

export function getPosts(): Post[] {
  return posts;
}

export function getPostSummaries(): PostSummary[] {
  return posts.map(({ content, ...summary }) => summary);
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
