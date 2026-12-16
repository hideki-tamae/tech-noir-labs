/* 共同出場者の紹介文。折り返しは「アメリカで」の後を優先し、語の途中では割らない。 */
export default function AlexaCredit({ end }: { end: string }) {
  return (
    <>
      <span className="ph">
        <span className="ph">Amazon.comの</span>
        <span className="ph">イギリスと</span>
        <span className="ph">アメリカで</span>
      </span>
      <span className="ph">
        <span className="ph">Alexaを担当した</span>
        <span className="ph">現役エンジニア、</span>
        <span className="ph">Thomasと{end}</span>
      </span>
    </>
  );
}
