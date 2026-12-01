const animate = ({
  duration,
  draw,
  timing = (progress) => progress,
  onComplete = () => {},
}) => {
  let startTime;
  let animationFrame;

  const frame = (timestamp) => {
    if (startTime === undefined) {
      startTime = timestamp;
    }

    const progress =
      duration <= 0 ? 1 : Math.min((timestamp - startTime) / duration, 1);
    draw(timing(progress));

    if (progress < 1) {
      animationFrame = requestAnimationFrame(frame);
      return;
    }

    animationFrame = undefined;
    onComplete();
  };

  animationFrame = requestAnimationFrame(frame);

  return () => {
    if (animationFrame !== undefined) {
      cancelAnimationFrame(animationFrame);
      animationFrame = undefined;
    }
  };
};

export default animate;