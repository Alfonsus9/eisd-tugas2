import styles from "./Card.module.css";

export default function Card({ name, price }) {
    return (
        <article className={styles.card}>
            <h3 className={styles.title}>{name}</h3>
            <p className={styles.price}>${price}</p>
        </article>
    );
}