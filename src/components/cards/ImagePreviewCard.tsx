import { Image } from "antd";
import { ImagePreviewCardProps } from '../../types/cards';
import styles from "./style.module.css";
import fallbackImage from "../../assets/wireframe/fallbackImage.png";


const ImagePreviewCard = ({ url, title }: ImagePreviewCardProps) => {
    return (
        <div className={styles.imgTitleDescCardWrapper}>
            <Image src={url} alt="Photo" fallback={fallbackImage} />
            {title && <div className={styles.imgTitleDescCardContent}>
                <h4>{title}</h4>
            </div>}
        </div>
    )
}

export default ImagePreviewCard;