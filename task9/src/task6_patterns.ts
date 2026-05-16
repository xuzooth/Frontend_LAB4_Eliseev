interface Logger {
    log(message: string): void;
}

class ConsoleLogger {
    print(msg: string): void {
        console.log("[Console] " + msg);
    }
}

class LoggerAdapter implements Logger {
    private adaptee: ConsoleLogger;

    constructor(adaptee: ConsoleLogger) {
        this.adaptee = adaptee;
    }

    log(message: string): void {
        this.adaptee.print(message);
    }
}

interface SortStrategy {
    sort(data: number[]): number[];
}

class BubbleSort implements SortStrategy {
    sort(data: number[]): number[] {
        const arr = [...data];
        for (let i = 0; i < arr.length; i++) {
            for (let j = 0; j < arr.length - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                }
            }
        }
        return arr;
    }
}

class QuickSort implements SortStrategy {
    sort(data: number[]): number[] {
        if (data.length <= 1) return data;
        const pivot = data[Math.floor(data.length / 2)];
        const left = data.filter(x => x < pivot);
        const mid = data.filter(x => x === pivot);
        const right = data.filter(x => x > pivot);
        return [...this.sort(left), ...mid, ...this.sort(right)];
    }
}

class Sorter {
    private strategy: SortStrategy;

    constructor(strategy: SortStrategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: SortStrategy): void {
        this.strategy = strategy;
    }

    sort(data: number[]): number[] {
        return this.strategy.sort(data);
    }
}

interface Observer {
    update(event: string): void;
}

class EventEmitter {
    private observers: Observer[] = [];

    subscribe(observer: Observer): void {
        this.observers.push(observer);
    }

    unsubscribe(observer: Observer): void {
        this.observers = this.observers.filter(o => o !== observer);
    }

    notify(event: string): void {
        this.observers.forEach(o => o.update(event));
    }
}

class UserActivityObserver implements Observer {
    private name: string;

    constructor(name: string) {
        this.name = name;
    }

    update(event: string): void {
        console.log(`[${this.name}] получил событие: ${event}`);
    }
}

const logger = new LoggerAdapter(new ConsoleLogger());
logger.log("Adapter pattern работает");

const sorter = new Sorter(new BubbleSort());
console.log("BubbleSort:", sorter.sort([5, 3, 8, 1, 9]));
sorter.setStrategy(new QuickSort());
console.log("QuickSort:", sorter.sort([5, 3, 8, 1, 9]));

const emitter = new EventEmitter();
const obs1 = new UserActivityObserver("Модуль А");
const obs2 = new UserActivityObserver("Модуль Б");
emitter.subscribe(obs1);
emitter.subscribe(obs2);
emitter.notify("пользователь вошёл");
emitter.unsubscribe(obs2);
emitter.notify("пользователь обновил профиль");
