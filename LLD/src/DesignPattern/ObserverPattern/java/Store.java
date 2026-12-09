package ObserverPattern.java;

import ObserverPattern.java.Observable.IphoneObservableImpl;
import ObserverPattern.java.Observable.StocksObservable;
import ObserverPattern.java.Observer.EmailAlertObserverImpl;
import ObserverPattern.java.Observer.MobileAlertObserverImpl;
import ObserverPattern.java.Observer.NotificationAlertObserver;

public class Store {

    public static void main(String args[]) {

        StocksObservable iphoneStockObservable = new IphoneObservableImpl();

        NotificationAlertObserver observer1 =
                new EmailAlertObserverImpl("xyz1@gmail.com", iphoneStockObservable);

        NotificationAlertObserver observer2 =
                new EmailAlertObserverImpl("xyz2@gmail.com", iphoneStockObservable);

        NotificationAlertObserver observer3 =
                new MobileAlertObserverImpl("xyz_username", iphoneStockObservable);
        iphoneStockObservable.add(observer1);
        iphoneStockObservable.add(observer2);
        iphoneStockObservable.add(observer3);

        iphoneStockObservable.setStockCount(10);
    }
}
