import FilmTrailer from "./FilmTrailer";
import TalkVideo from "./TalkVideo";

/* 創業ストーリー。文章は本人の原文のまま。span は折り返してよい位置。 */
export default function Story() {
  return (
    <section id="story" className="bg-cream px-6 py-20 md:px-8 md:py-28" aria-labelledby="why-h">
      <article className="mx-auto max-w-[45rem]">
        <p className="text-xs font-semibold tracking-[0.3em] text-gold">STORY</p>
        <h2 id="why-h" className="mt-5 border-l-4 border-gold pl-5 text-[1.5rem] font-bold leading-[1.7] md:text-[2rem]">
          <span className="block">人の意思は揺らぐ。</span>
          <span className="ph">だから、</span>
          <span className="ph">100年先も続く</span>
          <span className="ph">ケアのインフラを</span>
          <span className="ph">つくる。</span>
        </h2>
        <section aria-labelledby="ch1-h" className="mt-16 md:mt-20">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">CHAPTER 01</p>
          <h3 id="ch1-h" className="mt-2 border-b border-line pb-3 text-xl font-bold md:text-2xl">原点</h3>
          <div className="mt-8 space-y-7 text-[1.0625rem] leading-[2] text-ink md:text-[1.125rem]">
          <p>
            <span className="ph">私は</span>
            <span className="ph">約20年に</span>
            <span className="ph">わたり、</span>
            <span className="ph">統合失調症を</span>
            <span className="ph">抱える母を</span>
            <span className="ph">家族として</span>
            <span className="ph">支えて</span>
            <span className="ph">きました。</span>
            <span className="ph">父は</span>
            <span className="ph">高校教師、</span>
            <span className="ph">祖父は</span>
            <span className="ph">農林水産省の</span>
            <span className="ph">所長を</span>
            <span className="ph">務めて</span>
            <span className="ph">いました。</span>
            <span className="ph">外から</span>
            <span className="ph">見れば、</span>
            <span className="ph">社会的には</span>
            <span className="ph">恵まれた</span>
            <span className="ph">家庭だったと</span>
            <span className="ph">思います。</span>
          </p>
          <p>
            <span className="ph">しかし、</span>
            <span className="ph">家庭の中には、</span>
            <span className="ph">周囲からは</span>
            <span className="ph">見えにくい</span>
            <span className="ph">深刻な困難が</span>
            <span className="ph">ありました。</span>
            <span className="ph">誰にも</span>
            <span className="ph">助けを</span>
            <span className="ph">求められず、</span>
            <span className="ph">必要な支援にも</span>
            <span className="ph">たどり着けない</span>
            <span className="ph">日々。</span>
            <span className="ph">その経験を</span>
            <span className="ph">通じて</span>
            <span className="ph">痛感したのは、</span>
            <span className="ph">家庭内の</span>
            <span className="ph">問題は、</span>
            <span className="ph">本人や</span>
            <span className="ph">家族の</span>
            <span className="ph">努力だけでは</span>
            <span className="ph">解決できないと</span>
            <span className="ph">いうことです。</span>
            <span className="ph">そこには、</span>
            <span className="ph">既存の</span>
            <span className="ph">支援制度だけでは</span>
            <span className="ph">対応しきれない、</span>
            <span className="ph">声が届かない</span>
            <span className="ph">複雑な</span>
            <span className="ph">社会課題が</span>
            <span className="ph">ありました。</span>
          </p>
          <FilmTrailer />
          </div>
        </section>
        <section aria-labelledby="ch2-h" className="mt-16 md:mt-20">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">CHAPTER 02</p>
          <h3 id="ch2-h" className="mt-2 border-b border-line pb-3 text-xl font-bold md:text-2xl">喪失と気づき</h3>
          <div className="mt-8 space-y-7 text-[1.0625rem] leading-[2] text-ink md:text-[1.125rem]">
          <p>
            <span className="ph">30歳のとき、</span>
            <span className="ph">母を</span>
            <span className="ph">自死で</span>
            <span className="ph">亡くす</span>
            <span className="ph">経験を</span>
            <span className="ph">しました。</span>
          </p>
          <p className="border-l-4 border-gold pl-5 font-semibold">
            <span className="ph">人生で</span>
            <span className="ph">いちばん</span>
            <span className="ph">大切な人を、</span>
            <span className="ph">助けることが</span>
            <span className="ph">できなかった。</span>
            <br />
            <span className="ph">その後悔と</span>
            <span className="ph">無念は、</span>
            <span className="ph">今も</span>
            <span className="ph">私の中に</span>
            <span className="ph">あります。</span>
          </p>
          <p>
            <span className="ph">自身は、</span>
            <span className="ph">ACEs（逆境的</span>
            <span className="ph">小児期体験）の</span>
            <span className="ph">10項目のうち、</span>
            <span className="ph">18歳までに</span>
            <span className="ph">7項目、</span>
            <span className="ph">30歳までに</span>
            <span className="ph">8項目を</span>
            <span className="ph">経験しています。</span>
            <span className="ph">個人の</span>
            <span className="ph">努力や</span>
            <span className="ph">善意だけに</span>
            <span className="ph">頼るのでは、</span>
            <span className="ph">解決できない</span>
            <span className="ph">問題がある。</span>
            <span className="ph">こうした</span>
            <span className="ph">原体験から、</span>
            <span className="ph">困難を</span>
            <span className="ph">抱える人や</span>
            <span className="ph">家族を支える</span>
            <span className="ph">社会の仕組み</span>
            <span className="ph">そのものを</span>
            <span className="ph">変えたいと</span>
            <span className="ph">考え、</span>
            <span className="ph">創業を</span>
            <span className="ph">決意しました。</span>
          </p>
          <TalkVideo />
          </div>
        </section>
        <section aria-labelledby="ch3-h" className="mt-16 md:mt-20">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">CHAPTER 03</p>
          <h3 id="ch3-h" className="mt-2 border-b border-line pb-3 text-xl font-bold md:text-2xl">現場での経験</h3>
          <div className="mt-8 space-y-7 text-[1.0625rem] leading-[2] text-ink md:text-[1.125rem]">
          <p>
            <span className="ph">13年の</span>
            <span className="ph">IT分野での</span>
            <span className="ph">経験に加え、</span>
            <span className="ph">医療機器、</span>
            <span className="ph">介護、</span>
            <span className="ph">障害福祉の</span>
            <span className="ph">現場にも</span>
            <span className="ph">通算10年以上</span>
            <span className="ph">携わって</span>
            <span className="ph">きました。</span>
            <span className="ph">これまでに</span>
            <span className="ph">関わった</span>
            <span className="ph">介護施設は</span>
            <span className="ph">100か所以上、</span>
            <span className="ph">病院は</span>
            <span className="ph">30か所以上。</span>
            <span className="ph">営業、</span>
            <span className="ph">対人ケア、</span>
            <span className="ph">相談・面談など、</span>
            <span className="ph">仕事を</span>
            <span className="ph">通じて</span>
            <span className="ph">人と直接</span>
            <span className="ph">関わってきた</span>
            <span className="ph">機会は</span>
            <span className="ph">累計10,000件を</span>
            <span className="ph">超えました。</span>
          </p>
          <p>
            <span className="ph">さまざまな</span>
            <span className="ph">現場で</span>
            <span className="ph">見てきたのは、</span>
            <span className="ph">家族も</span>
            <span className="ph">支援者も、</span>
            <span className="ph">どれだけ</span>
            <span className="ph">強い思いや</span>
            <span className="ph">責任感を</span>
            <span className="ph">持っていても、</span>
            <span className="ph">疲労や</span>
            <span className="ph">ストレス、</span>
            <span className="ph">環境の</span>
            <span className="ph">変化によって、</span>
            <span className="ph">判断や</span>
            <span className="ph">行動を</span>
            <span className="ph">続けることが</span>
            <span className="ph">難しくなると</span>
            <span className="ph">いう現実です。</span>
            <span className="ph">人の意思や</span>
            <span className="ph">善意だけに</span>
            <span className="ph">頼る</span>
            <span className="ph">仕組みには、</span>
            <span className="ph">どうしても</span>
            <span className="ph">限界が</span>
            <span className="ph">あります。</span>
          </p>
          </div>
        </section>
        <section aria-labelledby="ch4-h" className="mt-16 md:mt-20">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">CHAPTER 04</p>
          <h3 id="ch4-h" className="mt-2 border-b border-line pb-3 text-xl font-bold md:text-2xl">創業の決意</h3>
        <blockquote className="my-10 border-y border-gold py-10 text-center text-[1.375rem] font-bold leading-[1.9] md:my-12 md:py-12 md:text-[1.875rem]">
          <p>
            <span className="block">
              <span className="ph">「人の意思は</span>
              <span className="ph">揺らぐ。</span>
            </span>
            <span className="block">
              <span className="ph">しかし、コードは</span>
              <span className="ph">決して裏切らない。」</span>
            </span>
          </p>
        </blockquote>
          <div className="space-y-7 text-[1.0625rem] leading-[2] text-ink md:text-[1.125rem]">
          <p>
            <span className="ph">私たちは、</span>
            <span className="ph">人間の</span>
            <span className="ph">揺らぎを</span>
            <span className="ph">否定しません。</span>
            <span className="ph">人が</span>
            <span className="ph">疲れても、</span>
            <span className="ph">迷っても、</span>
            <span className="ph">支援や</span>
            <span className="ph">ケアが</span>
            <span className="ph">途切れない</span>
            <span className="ph">ようにする。</span>
            <span className="ph">そのために、</span>
            <span className="ph">AIや</span>
            <span className="ph">システムに</span>
            <span className="ph">任せることと、</span>
            <span className="ph">人が判断し、</span>
            <span className="ph">責任を持つ</span>
            <span className="ph">ことを</span>
            <span className="ph">明確に</span>
            <span className="ph">分けて</span>
            <span className="ph">設計します。</span>
          </p>
          <p>
            <span className="ph">人の意思や</span>
            <span className="ph">善意を</span>
            <span className="ph">前提に</span>
            <span className="ph">するのではなく、</span>
            <span className="ph">それらが</span>
            <span className="ph">揺らいでも</span>
            <span className="ph">機能し続ける</span>
            <span className="ph">仕組みを</span>
            <span className="ph">つくる。</span>
            <span className="ph">それが、</span>
            <span className="ph">私たちの</span>
            <span className="ph">目指す</span>
            <span className="ph">社会であり、</span>
            <span className="ph">創業の</span>
            <span className="ph">原点です。</span>
          </p>
          </div>
        </section>
      </article>
    </section>
  );
}
