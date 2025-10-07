import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
const app = express();

//
app.use(express.json()); // to get body data
app.use(express.text());
// middlware
const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log("execute logger first");
  console.log(req.url, req.method, req.hostname);
  next();
};
app.use(logger);

const userRouter = express.Router();
const courseRouter = express.Router();

app.use("/api/v1/users", userRouter);
app.use("/api/v1/courses", courseRouter);

userRouter.post("/create-user", (req: Request, res: Response) => {
  const user = req.body;
  console.log(user);
  res.json({
    success: true,
    message: "User is created succesfully",
    data: user,
  });
});

courseRouter.post("/create-course", (req: Request, res: Response) => {
  console.log(req.body);
  const course = req.body;
  res.json({
    success: true,
    message: "User is created succesfully",
    data: course,
  });
});

app.get(
  "/:userId/:subId",
  (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log(req.params);
      res.send("something");
    } catch (error) {
      next(error);
      // res.status(400).json({
      //   succes: false,
      //   mesage: "fail to get data",
      // });
    }
  }
);
app.get("/", logger, (req: Request, res: Response) => {
  console.log("hit application after middlware");
  console.log(req.query);
  res.send("Hello world");
});
app.post("/", (req: Request, res: Response) => {
  console.log(req.body);
  res.json({ message: "successfully send data" });
});

// all
app.all("*", (req: Request, res: Response) => {
  res.status(400).json({
    success: false,
    message: "Not found this route",
  });
});

//globall error handler
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  if (error) {
    res.status(400).json({
      succes: false,
      mesage: "fail to get data",
    });
  }
});

export default app;
