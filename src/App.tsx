import { useEffect, useMemo, useState } from "react";
import styles from "./App.module.css";
import { ReadMore, type Config } from "./components/read-more";

function App() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const config: Config = useMemo(() => {
    const prefixWidth = windowWidth < 768 ? 0 : 40;

    return {
      firstLine: {
        prefixWidth: prefixWidth,
        gap: 4,
      },
      lastLine: {
        buttonWidth: 90,
        gap: 4,
        ellipsisWidth: 15,
      },
      fontOptions: {
        fontSize: 18,
        fontWeight: 400,
        fontFamily: "Arial",
      },
    };
  }, [windowWidth]);

  const prefix = useMemo(() => {
    return windowWidth < 768 ? <></> : <b className={styles.prefix}>Bio: </b>;
  }, [windowWidth]);

  return (
    <div className={styles.container}>
      <div className={styles.bio}>
        <ReadMore
          maxWidth={windowWidth < 768 ? 180 : 300}
          maxLines={windowWidth < 768 ? 2 : 6}
          lineHeight={20}
          config={config}
          prefix={prefix}
        >
          Very Very Long Text That Will Wrap To The Next Line Lorem ipsum dolor
          sit amet consectetur adipisicing elit. Quisquam, quos. In case I don't
          see you, good afternoon, good evening, and good night.
        </ReadMore>
      </div>
    </div>
  );
}

export default App;
