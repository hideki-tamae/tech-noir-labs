/* 共同出場者の紹介文。意味のまとまりで折り返し、語の途中では割らない。 */
export default function AlexaCredit({ end }: { end: string }) {
  return (
    <>
      <span className="ph">Amazon.comの</span>
      <span className="ph">英国・米国向け</span>
      <span className="ph">Alexa関連業務を</span>
      <span className="ph">担当した経験を持つ</span>
      <span className="ph">現役エンジニア、</span>
      <span className="ph">Thomasと{end}</span>
    </>
  );
}
