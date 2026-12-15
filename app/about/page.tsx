import Image from "next/image";

export default function AboutPage() {
    // public/images/profile.png =? images/profile.png (public 폴더명은 생략가능)

    // eager : 바로 로딩
    // lazy : 스크롤 다운했을 때 이미지 근처를 랜더링할 때 로딩
    return (
        <>
            <p>블로그 소개</p>
            <Image
                src="/images/profile.png"
                alt="개발자 프로필 사진"
                width={200}
                height={160}
                loading="eager"
            ></Image>
        </>
    );
}
